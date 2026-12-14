import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {researchAreas} from '../data/researchAreas';
import {publications as initialPublications} from '../data/publications';
import {ibgFundedProjects, projects} from '../data/projects';
import {Publication} from '../types/content';
import {OpticalSchematicSvg} from '../components/visuals/OpticalSchematicSvg';
import {
  localizeGrant,
  localizeProject,
  localizeResearchArea,
  useLanguage,
} from '../context/LanguageContext';

export const ResearchPage: React.FC = () => {
  const [pubList, setPubList] = useState<Publication[]>(initialPublications);
  const {lang, t} = useLanguage();

  useEffect(() => {
    let cancelled = false;
    fetch('/api/publications')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {items?: Publication[]} | null) => {
        if (!cancelled && data?.items && data.items.length > 0) {
          setPubList(data.items);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-14">
      {/* Page Header */}
      <header className="space-y-6 pb-2">
        <div className="space-y-4">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient-brand leading-tight pb-1">
            {t('Biophotonics & Clinical Translation', 'Biyofotonik ve Klinik Aktarım')}
          </h1>
          <p className="text-base sm:text-lg text-[#4B556B] leading-relaxed max-w-2xl">
            {t(
              'Tozburun Lab develops optical imaging instruments, swept-wavelength laser architectures, holographic reconstruction methods, and endoscopic therapeutic probes bridging physics and clinical medicine.',
              'Tozburun Lab, fizik ile klinik tıbbı bir araya getiren optik görüntüleme sistemleri, dalga boyu süpürmeli lazer mimarileri, holografik rekonstrüksiyon yöntemleri ve endoskopik tedavi probları geliştirmektedir.'
            )}
          </p>
        </div>
        <div className="divider-spectrum" aria-hidden="true" />
      </header>

      {/* Individual Research Areas */}
      <div className="space-y-12 divide-y divide-[#E3E6F0]">
        {researchAreas.map((rawArea) => {
          const area = localizeResearchArea(rawArea, lang);
          const areaPubs = pubList
            .filter((p) => p.researchAreaId === area.id || area.relatedPublicationIds.includes(p.id))
            .sort((a, b) => {
              if (b.year !== a.year) return b.year - a.year;
              return (b.citations ?? 0) - (a.citations ?? 0);
            });

          // Task #15: For Optical Coherence Tomography track, collect ALL OCT-mentioning core projects & İBG grants
          const isOctTrack = area.id === 'oct-swept-source';
          const octRegex = /optical coherence tomography|\boct\b/i;

          const relatedLinks: Array<{id: string; title: string; subtitle?: string; to: string}> = isOctTrack
            ? [
                ...projects
                  .filter((pr) => octRegex.test(`${pr.title} ${pr.subtitle} ${pr.summary}`))
                  .map((pr) => {
                    const lp = localizeProject(pr, lang);
                    return {
                      id: lp.id,
                      title: lp.title,
                      to: lp.isClariSurge ? '/projects/clarisurge' : `/projects#${lp.slug}`,
                    };
                  }),
                ...ibgFundedProjects
                  .filter((gr) => octRegex.test(`${gr.title} ${gr.funder}`))
                  .map((gr) => {
                    const lg = localizeGrant(gr, lang);
                    return {
                      id: lg.id,
                      title: lg.title,
                      subtitle: lg.shortFunder,
                      to: '/projects#ibg-grants-heading',
                    };
                  }),
              ]
            : projects
                .filter((pr) => area.relatedProjectIds.includes(pr.id))
                .map((pr) => {
                  const lp = localizeProject(pr, lang);
                  return {
                    id: lp.id,
                    title: lp.title,
                    to: lp.isClariSurge ? '/projects/clarisurge' : `/projects#${lp.slug}`,
                  };
                });

          return (
            <section
              key={area.id}
              id={area.slug}
              className="pt-12 first:pt-0 scroll-mt-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3 font-mono text-xs text-[#5B35D5]">
                  <span>{area.index}</span>
                  <span aria-hidden="true">/</span>
                  <span>{t('Research Track', 'Araştırma Hattı')}</span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                  {area.title}
                </h2>

                <p className="text-base text-[#16234F] leading-relaxed">{area.summary}</p>
                <p className="text-sm sm:text-base text-[#4B556B] leading-relaxed">
                  {area.technicalOverview}
                </p>

                <div className="pt-2 space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-[#4B556B]">
                    {t('Optical & Computational Principles', 'Optik ve Hesaplamalı İlkeler')}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-[#16234F]">
                    {area.opticalPrinciples.map((principle) => (
                      <li key={principle} className="flex items-start gap-2.5">
                        <span className="font-mono text-[#5B35D5] select-none">—</span>
                        <span>{principle}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-5">
                <OpticalSchematicSvg type={area.schematicType} title={area.shortTitle} />

                {false && relatedLinks.length > 0 && (
                  <div className="surface-glass rounded-2xl p-5 space-y-3">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-[#4B556B]">
                      {t('Related Funded Projects', 'İlgili Fonlu Projeler')}
                    </h3>
                    <ul className="space-y-2.5">
                      {relatedLinks.map((proj) => (
                        <li key={proj.id}>
                          <Link
                            to={proj.to}
                            className="inline-flex items-start gap-1.5 text-sm font-semibold text-[#080F3D] hover:text-[#5B35D5] transition-colors leading-snug"
                          >
                            <span>
                              {proj.subtitle ? `${proj.subtitle}: ` : ''}
                              {proj.title}
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0 mt-1" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {false && areaPubs.length > 0 && (
                  <div className="surface-glass rounded-2xl p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-[#4B556B]">
                        {t(`Track Publications (${areaPubs.length})`, `Alan Yayınları (${areaPubs.length})`)}
                      </h3>
                      <Link
                        to={`/publications?area=${area.id}`}
                        className="text-xs font-semibold text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                      >
                        {t('View all →', 'Tümünü gör →')}
                      </Link>
                    </div>
                    <ul className="divide-y divide-[#E3E6F0]">
                      {areaPubs.slice(0, 4).map((pub) => (
                        <li key={pub.id} className="py-2.5 first:pt-0 last:pb-0 space-y-1">
                          <a
                            href={pub.url || pub.scholarUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs sm:text-sm font-medium text-[#080F3D] hover:text-[#5B35D5] transition-colors inline-flex items-start gap-1.5"
                          >
                            <span>{pub.title}</span>
                            <ExternalLink className="h-3 w-3 shrink-0 mt-1" aria-hidden="true" />
                          </a>
                          <p className="font-mono text-[11px] text-[#4B556B]">
                            {pub.venue} · {pub.year > 0 ? pub.year : t('Record', 'Kayıt')}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
