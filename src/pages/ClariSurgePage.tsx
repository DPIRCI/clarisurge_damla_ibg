import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowLeft, ExternalLink} from 'lucide-react';
import {projects} from '../data/projects';
import {publications as initialPublications} from '../data/publications';
import {Publication} from '../types/content';
import {ClariSurgeMark} from '../components/layout/BrandAssets';
import {CordisEuIcon, InstagramIcon, LinkedInIcon, YouTubeIcon} from '../components/layout/SocialIcons';
import {OpticalSchematicSvg} from '../components/visuals/OpticalSchematicSvg';
import {PublicationRow} from '../components/publications/PublicationRow';
import {localizeProject, useLanguage} from '../context/LanguageContext';

export const ClariSurgePage: React.FC = () => {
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

  const baseClarisurge = projects.find((p) => p.isClariSurge)!;
  const clarisurge = localizeProject(baseClarisurge, lang);
  const relatedPubs = pubList
    .filter((p) => p.projectId === 'clarisurge' || clarisurge.relatedPublicationIds.includes(p.id))
    .sort((a, b) => b.year - a.year);

  const milestoneStatusLabel = (status: 'Completed' | 'Active' | 'Planned') => {
    if (lang !== 'tr') return status;
    if (status === 'Active') return 'Devam Ediyor';
    if (status === 'Completed') return 'Tamamlandı';
    return 'Planlanan';
  };

  return (
    <div>
      {/* Dedicated CLARISURGE Project Banner */}
      <section className="surface-obsidian text-white border-x-0 border-t-0 border-b border-[#2D2A52]">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-300 hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Back to All Lab Projects', 'Tüm Laboratuvar Projelerine Dön')}</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 flex justify-start">
              <ClariSurgeMark size="lg" />
            </div>

            <div className="lg:col-span-9 space-y-4">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#A294F5]">{clarisurge.fundingLabel}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#FF907C]">{clarisurge.grantId}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-slate-300">{clarisurge.hostInstitution}</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-white">
                {clarisurge.title}
              </h1>

              <p className="text-base sm:text-lg text-[#A294F5] leading-snug max-w-3xl">
                {clarisurge.subtitle}
              </p>

              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
                {clarisurge.summary}
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono">
                {clarisurge.externalLinks.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-white/15 bg-white/5 text-[#FF907C] hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {link.kind === 'instagram' && <InstagramIcon className="h-4 w-4" />}
                    {link.kind === 'linkedin' && <LinkedInIcon className="h-4 w-4" />}
                    {link.kind === 'cordis' && <CordisEuIcon className="h-4 w-4" />}
                    <span>{link.label}</span>
                    <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Verified Grant Specification Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div>
              <p className="font-mono text-[11px] text-slate-400">
                {t('CORDIS Reference', 'CORDIS Referans No')}
              </p>
              <p className="font-mono text-lg font-semibold text-white tabular-nums mt-1">101171563</p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-slate-400">
                {t('EU Funding', 'AB Hibe Desteği')}
              </p>
              <p className="font-mono text-lg font-semibold text-[#FF907C] tabular-nums mt-1">
                {clarisurge.grantAmount}
              </p>
            </div>
            <div>
              <p className="font-mono text-[11px] text-slate-400">
                {t('Duration', 'Proje Süresi')}
              </p>
              <p className="font-mono text-lg font-semibold text-white tabular-nums mt-1">
                {clarisurge.duration}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Scientific Detail Body */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-8">
            <section className="space-y-3">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
                {t('Clinical & Scientific Motivation', 'Klinik ve Bilimsel Gerekçe')}
              </h2>
              <p className="text-base text-[#16234F] leading-relaxed">{clarisurge.motivation}</p>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E3E6F0]">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
                {t('Core Project Objectives', 'Temel Proje Hedefleri')}
              </h2>
              <ul className="space-y-3 text-sm sm:text-base text-[#16234F]">
                {clarisurge.objectives.map((obj, idx) => (
                  <li key={obj} className="flex items-start gap-3">
                    <span className="font-mono text-xs text-[#C2410C] mt-1 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="leading-relaxed">{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="space-y-3 pt-6 border-t border-[#E3E6F0]">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
                {t('Engineering & Optical Methodology', 'Mühendislik ve Optik Metodoloji')}
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#4B556B]">
                {clarisurge.methodology.map((method) => (
                  <li key={method} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="font-mono text-[#5B35D5]">—</span>
                    <span>{method}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <OpticalSchematicSvg
              type="endoscopy"
              title={t(
                'Mountable Endoscopic Cap & Non-Thermal IRE Geometry',
                'Takılabilir Endoskopik Başlık ve Termal Olmayan IRE Geometrisi'
              )}
            />

            <div className="surface-featured-light rounded-2xl p-6 space-y-4">
              <h2 className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
                {t('Project Roadmap & Milestones', 'Proje Yol Haritası ve Aşamalar')}
              </h2>
              <div className="divide-y divide-[#E3E6F0]">
                {clarisurge.milestones.map((m) => (
                  <div key={m.phase} className="py-3.5 first:pt-0 last:pb-0 space-y-1">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                      <span className="text-[#5B35D5]">{m.phase}</span>
                      <span
                        className={
                          m.status === 'Active'
                            ? 'text-[#C2410C] font-medium'
                            : m.status === 'Completed'
                              ? 'text-[#5B35D5]'
                              : 'text-[#4B556B]'
                        }
                      >
                        {milestoneStatusLabel(m.status)}
                      </span>
                    </div>
                    <h3 className="font-display text-sm font-semibold text-[#080F3D]">{m.title}</h3>
                    <p className="text-xs text-[#4B556B] leading-relaxed">{m.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Video Feature */}
        <section className="surface-glass rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-6 aspect-video bg-[#080F3D]">
            <iframe
              src="https://www.youtube.com/embed/o35oZ4CJJmY?rel=0"
              title={t('CLARISURGE in local news — Tozburun Lab', 'Yerel basında CLARISURGE — Tozburun Lab')}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[#C2410C]">
                {t('Tozburun Lab Official Channel', 'Tozburun Lab Resmî Kanalı')}
              </p>
              <h2 className="font-display text-2xl font-bold text-[#080F3D]">
                {t('CLARISURGE ERC Consolidator Grant Coverage', 'CLARISURGE ERC Consolidator Grant Tanıtımı')}
              </h2>
              <p className="text-sm text-[#4B556B] leading-relaxed">
                {t(
                  'Video overview of the CLARISURGE Horizon Europe ERC Consolidator Grant project led by Prof. Dr. Serhat Tozburun at İzmir Biomedicine and Genome Center (İBG).',
                  'İzmir Biyotıp ve Genom Merkezi (İBG) bünyesinde Prof. Dr. Serhat Tozburun yürütücülüğünde sürdürülen Ufuk Avrupa ERC Consolidator Grant projesi CLARISURGE hakkında video sunumu.'
                )}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#E3E6F0] text-xs font-mono">
              <a
                href="https://www.youtube.com/watch?v=o35oZ4CJJmY"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#5B35D5] hover:text-[#080F3D]"
              >
                <YouTubeIcon className="h-4 w-4" />
                <span>{t('Watch on YouTube', 'YouTube’da İzle')}</span>
                <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
              </a>
              <Link
                to="/contact#application-requirements"
                className="text-[#080F3D] font-sans font-semibold hover:text-[#5B35D5]"
              >
                {t('Graduate & Postdoc Openings →', 'Lisansüstü ve Doktora Sonrası Başvurular →')}
              </Link>
            </div>
          </div>
        </section>

        {/* Related Publications */}
        <section className="surface-glass rounded-2xl p-6 sm:p-8 space-y-4">
          <div className="border-b border-[#E3E6F0] pb-4 flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#080F3D]">
              {t('Foundational & Related Publications', 'Temel ve İlgili Yayınlar')}
            </h2>
            <Link to="/publications" className="text-xs font-semibold text-[#5B35D5] hover:text-[#080F3D]">
              {t('Full Bibliography →', 'Tüm Yayınlar →')}
            </Link>
          </div>
          <div className="divide-y divide-[#E3E6F0]">
            {relatedPubs.map((pub) => (
              <PublicationRow key={pub.id} publication={pub} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
