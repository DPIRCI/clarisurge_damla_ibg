import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight} from 'lucide-react';
import {siteSettings} from '../data/siteSettings';
import {researchAreas} from '../data/researchAreas';
import {publications as initialPublications} from '../data/publications';
import {projects} from '../data/projects';
import {people as initialPeople} from '../data/people';
import {Person, Publication} from '../types/content';
import {ClariSurgeMark} from '../components/layout/BrandAssets';
import {CordisEuIcon, InstagramIcon, LinkedInIcon} from '../components/layout/SocialIcons';
import {LabGroupHero} from '../components/research/LabGroupHero';
import {PhotonicWaveBackdrop} from '../components/visuals/PhotonicWaveBackdrop';
import {NewsSidebar} from '../components/news/NewsSidebar';
import {PublicationRow} from '../components/publications/PublicationRow';
import {FeaturedDocumentarySection} from '../components/research/FeaturedDocumentarySection';
import {MemberAvatar} from '../components/people/MemberAvatar';
import {AuroraBlurBridge, ScrollReveal} from '../components/ui/PhotonicEffects';
import {
  localizePerson,
  localizeProject,
  localizeResearchArea,
  useLanguage,
} from '../context/LanguageContext';

export const HomePage: React.FC = () => {
  const [teamMembers, setTeamMembers] = useState<Person[]>(initialPeople);
  const [pubList, setPubList] = useState<Publication[]>(initialPublications);
  const {lang, t} = useLanguage();

  useEffect(() => {
    let cancelled = false;
    fetch('/api/team')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {members?: Person[]} | null) => {
        if (!cancelled && data?.members && data.members.length > 0) {
          setTeamMembers(data.members);
        }
      })
      .catch(() => {});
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

  const rawClarisurge = projects.find((p) => p.isClariSurge);
  const clarisurge = rawClarisurge ? localizeProject(rawClarisurge, lang) : undefined;
  const selectedPublications = (() => {
    const picked: Publication[] = [];
    const seenIds = new Set<string>();
    const addMatch = (pred: (p: Publication) => boolean) => {
      const m = pubList.find((p) => !seenIds.has(p.id) && pred(p));
      if (m) {
        picked.push(m);
        seenIds.add(m.id);
      }
    };
    addMatch((p) => p.title.toLowerCase().includes('hybrid fractional fourier transform') && p.type === 'Journal Article');
    addMatch((p) => p.doi === '10.1002/jbio.202300377');
    addMatch((p) => p.doi === '10.1117/12.3079178');
    addMatch((p) => p.doi === '10.1038/s41566-017-0088-x');
    addMatch((p) => p.type === 'Journal Article');
    for (const p of pubList) {
      if (picked.length >= 5) break;
      if (!seenIds.has(p.id) && p.type === 'Journal Article') {
        picked.push(p);
        seenIds.add(p.id);
      }
    }
    return picked;
  })();
  const rawPi = teamMembers.find((p) => p.group === 'Principal Investigator');
  const pi = rawPi ? localizePerson(rawPi, lang) : undefined;
  const activeTeamPreview = teamMembers
    .filter((p) => p.group === 'Faculty & Senior Researchers' || p.group === 'Graduate Researchers')
    .slice(0, 6)
    .map((m) => localizePerson(m, lang));

  return (
    <div>
      {/* Primary Hero + News & Announcements below the group photo */}
      <section className="relative surface-hero-band overflow-hidden">
        <PhotonicWaveBackdrop />

        <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 pt-10 lg:pt-14 pb-14">
          <div className="mx-auto max-w-[1200px] space-y-8">
            <ScrollReveal>
              <div className="space-y-5 text-center">
                <p className="font-mono text-xs tracking-wider uppercase text-[#5B35D5]">
                  {t(
                    'Tozburun Biophotonics & Optical Imaging Laboratory · İBG',
                    'Tozburun Biyofotonik ve Optik Görüntüleme Laboratuvarı · İBG'
                  )}
                </p>

                <h1 className="mx-auto max-w-3xl font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-tight leading-[1.06] pb-1 text-[#080F3D]">
                  {t('See', 'Gör')}{' '}
                  <span className="text-gradient-aurora">{t('and Treat', 've Tedavi Et')}</span>
                </h1>

                <p className="mx-auto max-w-2xl text-base sm:text-lg text-[#4B556B] leading-relaxed">
                  {t(
                    siteSettings.heroIntro,
                    'Biyofotonik ve Optik Görüntüleme Araştırma Grubu (Tozburun Lab), deneysel optik mühendisliğini hesaplamalı görüntü analiziyle birleştirerek optik koherens tomografi, dijital holografik mikroskopi, lazer-doku etkileşimleri ve endoskopik tıbbi teknolojiler üzerine araştırmalar yürütmektedir.'
                  )}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 pt-1">
                  <Link
                    to="/research"
                    className="btn-primary-luxury inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0"
                  >
                    <span>{t('Explore Research', 'Araştırmaları Keşfet')}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/people"
                    className="btn-secondary-luxury inline-flex items-center gap-2 px-6 py-2.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0"
                  >
                    <span>{t('Meet the Team', 'Ekiple Tanış')}</span>
                  </Link>
                </div>
              </div>
            </ScrollReveal>

              {/* Authentic Laboratory Graduate Research Group Hero */}
            <ScrollReveal delay={75}>
              <LabGroupHero />
            </ScrollReveal>

              {/* Keep announcements in the open space directly below the lab photo. */}
            <ScrollReveal delay={150}>
              <div>
                <NewsSidebar />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Soft Blur Section Transition */}
      <AuroraBlurBridge />

      {/* Individual ERC Project CLARISURGE */}
      <section className="section-pearl-band py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          <ScrollReveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Featured Individual Grant: CLARISURGE */}
              {clarisurge && (
                <div className="lg:col-span-12 surface-obsidian text-white rounded-2xl p-6 sm:p-10 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                      <ClariSurgeMark size="md" />
                      <div className="space-y-1.5">
                        <p className="font-mono text-xs text-[#A294F5]">
                          {t('Featured Lab Grant', 'Öne Çıkan Laboratuvar Projesi')} · {clarisurge.fundingLabel} · {clarisurge.grantId}
                        </p>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                          {clarisurge.title}
                        </h2>
                        <p className="text-xs font-mono text-[#FF907C] tabular-nums">
                          {clarisurge.grantAmount} · {clarisurge.duration}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-4xl">
                      {clarisurge.summary}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 border-t border-white/10">
                      <div>
                        <p className="font-mono text-[11px] text-slate-400">{t('Isolation', 'İzolasyon')}</p>
                        <p className="text-sm font-medium text-white mt-0.5">
                          {t('Negative-Pressure Cap', 'Negatif Basınçlı Başlık')}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] text-slate-400">{t('Ablation', 'Ablasyon')}</p>
                        <p className="text-sm font-medium text-[#FF907C] mt-0.5">
                          {t('Non-Thermal IRE', 'Termal Olmayan IRE')}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[11px] text-slate-400">{t('Guidance', 'Rehberlik')}</p>
                        <p className="text-sm font-medium text-[#A294F5] mt-0.5">
                          {t('Real-Time Optics', 'Gerçek Zamanlı Optik')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <Link
                      to="/projects/clarisurge"
                      className="btn-clarisurge-luxury inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap"
                    >
                      <span>{t('Explore CLARISURGE Project', 'CLARISURGE Projesini İncele')}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <a
                        href={siteSettings.cordisClariSurgeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={t('CORDIS EU Project 101171563', 'CORDIS AB Projesi 101171563')}
                        title={t('CORDIS Record (101171563)', 'CORDIS Kaydı (101171563)')}
                        className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <CordisEuIcon className="h-4 w-4" />
                      </a>
                      <a
                        href={siteSettings.linkedinClariSurgeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="CLARISURGE LinkedIn"
                        title="CLARISURGE LinkedIn"
                        className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#A294F5] hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                      </a>
                      <a
                        href={siteSettings.instagramClariSurgeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="CLARISURGE Instagram (@clarisurge)"
                        title="CLARISURGE Instagram (@clarisurge)"
                        className="h-9 w-9 inline-flex items-center justify-center rounded-md border border-white/15 bg-white/5 text-[#FF907C] hover:bg-white/10 hover:text-white transition-colors"
                      >
                        <InstagramIcon className="h-4 w-4" />
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      <AuroraBlurBridge />

      {/* Research Pillars Preview */}
      <section className="py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#5B35D5]">{t('Scientific Programs', 'Bilimsel Programlar')}</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                  {t('Core Research Focus', 'Temel Araştırma Odakları')}
                </h2>
              </div>
              <Link
                to="/research"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#080F3D] hover:text-[#5B35D5] transition-colors whitespace-nowrap"
              >
                <span>{t('All 5 research areas', 'Tüm 5 araştırma alanı')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="divider-spectrum" aria-hidden="true" />
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchAreas.slice(0, 3).map((rawArea, idx) => {
              const area = localizeResearchArea(rawArea, lang);
              const delay: 0 | 75 | 150 = idx === 0 ? 0 : idx === 1 ? 75 : 150;
              return (
                <ScrollReveal key={area.id} delay={delay} className="h-full">
                  <Link
                    to={`/research#${area.slug}`}
                    className="group h-full surface-glass-interactive rounded-2xl p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between text-xs font-mono text-[#4B556B]">
                        <span className="text-[#5B35D5] font-medium">{area.index}</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-[#080F3D] group-hover:text-[#5B35D5] transition-colors leading-snug">
                        {area.title}
                      </h3>
                      <p className="text-sm text-[#4B556B] leading-relaxed">{area.summary}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#080F3D] group-hover:text-[#C2410C] transition-colors">
                      <span>{t('View research track', 'Araştırma hattını incele')}</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                    </span>
                  </Link>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      <AuroraBlurBridge />

      {/* Selected Peer-Reviewed Publications */}
      <section className="section-pearl-band py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-6">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-2">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#C2410C]">{t('Peer-Reviewed Bibliography', 'Hakemli Kaynakça')}</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                  {t('Selected Publications', 'Seçili Yayınlar')}
                </h2>
              </div>
              <Link
                to="/publications"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#080F3D] hover:text-[#5B35D5] transition-colors whitespace-nowrap"
              >
                <span>
                  {t(`Search full bibliography (${pubList.length})`, `Tüm yayınları ara (${pubList.length})`)}
                </span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={75}>
            <div className="surface-glass rounded-2xl px-6 py-2">
              <div className="divide-y divide-[#E3E6F0]">
                {selectedPublications.map((pub) => (
                  <PublicationRow key={pub.id} publication={pub} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <AuroraBlurBridge />

      {/* Featured Documentary Spotlight (YTMEY64K1UQ) */}
      <section className="py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#5B35D5]">{t('Featured Documentary · TRT 1', 'Öne Çıkan Belgesel · TRT 1')}</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                  {t('Scientific Journey & Laboratory Profile', 'Bilimsel Yolculuk ve Laboratuvar Profili')}
                </h2>
              </div>
              <Link
                to="/news"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#080F3D] hover:text-[#5B35D5] transition-colors whitespace-nowrap"
              >
                <span>{t('All lectures, videos & events', 'Tüm dersler, videolar ve etkinlikler')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="divider-spectrum" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal delay={75}>
            <FeaturedDocumentarySection />
          </ScrollReveal>
        </div>
      </section>

      <AuroraBlurBridge />

      {/* Lab Community Preview */}
      <section className="section-pearl-band py-14 lg:py-18">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <ScrollReveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#C2410C]">{t('Team', 'Ekip')}</p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                  {t('Research Group', 'Araştırma Grubu')}
                </h2>
              </div>
              <Link
                to="/people"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#080F3D] hover:text-[#5B35D5] transition-colors whitespace-nowrap"
              >
                <span>{t('All profiles & researchers', 'Tüm profiller ve araştırmacılar')}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="divider-spectrum" aria-hidden="true" />
          </ScrollReveal>

          <ScrollReveal delay={75}>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {pi && (
                <div className="lg:col-span-5 surface-featured-light rounded-2xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4 items-start">
                    <MemberAvatar
                      name={pi.name}
                      imageUrl={pi.imageUrl}
                      size="md"
                      className="w-28 sm:w-32 shrink-0"
                    />
                    <div className="space-y-1.5">
                      <p className="font-mono text-xs text-[#5B35D5]">
                        {t('Principal Investigator', 'Baş Araştırmacı')}
                      </p>
                      <h3 className="font-display text-xl font-bold text-[#080F3D]">{pi.name}</h3>
                      <p className="text-xs font-medium text-[#16234F]">{pi.affiliation}</p>
                    </div>
                  </div>
                  <p className="text-sm text-[#4B556B] leading-relaxed">{pi.bio}</p>
                  <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
                    <a
                      href={siteSettings.orcidUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#5B35D5] hover:text-[#080F3D]"
                    >
                      ORCID: 0000-0002-4397-4011
                    </a>
                    <Link to="/people" className="text-[#080F3D] font-sans font-semibold hover:text-[#C2410C]">
                      {t('Full CV & Awards →', 'Özgeçmiş ve Ödüller →')}
                    </Link>
                  </div>
                </div>
              )}

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {activeTeamPreview.map((member) => (
                  <div
                    key={member.id}
                    className="surface-glass-interactive rounded-2xl p-4 sm:p-5 flex gap-4 items-start"
                  >
                    <MemberAvatar
                      name={member.name}
                      imageUrl={member.imageUrl}
                      size="sm"
                      className="w-20 sm:w-24 shrink-0"
                    />
                    <div className="space-y-1.5 min-w-0">
                      <p className="font-mono text-[11px] text-[#4B556B]">
                        {member.role.split(' · ')[0] ||
                          (member.group === 'Faculty & Senior Researchers'
                            ? t('Faculty & Senior Researcher', 'Öğretim Üyesi ve Kıdemli Araştırmacı')
                            : t('Graduate Researcher', 'Lisansüstü Araştırmacı'))}
                      </p>
                      <h3 className="font-display text-base font-semibold text-[#080F3D] leading-snug">
                        {member.name}
                      </h3>
                      <p className="text-xs text-[#5B35D5] font-medium line-clamp-2">{member.role}</p>
                      <p className="text-xs text-[#4B556B] leading-relaxed line-clamp-3">{member.bio}</p>
                      {member.orcid && member.orcidStatus === 'verified' && (
                        <a
                          href={`https://orcid.org/${member.orcid}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block font-mono text-[11px] text-[#0889A6] hover:text-[#080F3D]"
                        >
                          ORCID: {member.orcid}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
