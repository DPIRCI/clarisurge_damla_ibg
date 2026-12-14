import React, {useEffect, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ExternalLink} from 'lucide-react';
import {ibgFundedProjects as initialIbgGrants, projects as initialProjects} from '../data/projects';
import {publications as initialPublications} from '../data/publications';
import {InstitutionalGrant, Project, Publication, SyncSourceStatus} from '../types/content';
import {siteSettings} from '../data/siteSettings';
import {isProjectActiveInYear} from '../utils/dateSorting';
import {ClariSurgeMark} from '../components/layout/BrandAssets';
import {CordisEuIcon, InstagramIcon, LinkedInIcon} from '../components/layout/SocialIcons';
import {SiteLanguage, localizeGrant, localizeProject, useLanguage} from '../context/LanguageContext';
import {PublicationRow} from '../components/publications/PublicationRow';

type ProjectFilter = 'All' | 'Active in 2026' | 'Ongoing' | 'Finished';

function formatProjectDateRange(
  item: {
    startDate?: string;
    endDate?: string;
    startYear?: number;
    endYear?: number;
    duration?: string;
  },
  lang: SiteLanguage
): string | null {
  if (item.startDate && item.endDate) {
    return `${item.startDate.slice(0, 7)} – ${item.endDate.slice(0, 7)}`;
  }
  if (item.startYear && item.endYear) {
    return `${item.startYear} – ${item.endYear}`;
  }
  if (item.startYear) {
    return `${item.startYear} – ${lang === 'tr' ? 'Güncel' : 'Present'}`;
  }
  return item.duration ?? null;
}

export const ProjectsPage: React.FC = () => {
  const [filter, setFilter] = useState<ProjectFilter>('All');
  const [projectList, setProjectList] = useState<Project[]>(initialProjects);
  const [grantsList, setGrantsList] = useState<InstitutionalGrant[]>(initialIbgGrants);
  const [publicationList, setPublicationList] = useState<Publication[]>(initialPublications);
  const [selectedAuthor, setSelectedAuthor] = useState('all');
  const [cordisStatus, setCordisStatus] = useState<SyncSourceStatus | null>(null);
  const {lang, t} = useLanguage();

  useEffect(() => {
    let cancelled = false;
    fetch('/api/projects')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            projects?: Project[];
            ibgGrants?: InstitutionalGrant[];
            cordisStatus?: SyncSourceStatus;
          } | null
        ) => {
          if (cancelled || !data) return;
          if (data.projects && data.projects.length > 0) setProjectList(data.projects);
          if (data.ibgGrants && data.ibgGrants.length > 0) setGrantsList(data.ibgGrants);
          if (data.cordisStatus) setCordisStatus(data.cordisStatus);
        }
      )
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/publications')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {items?: Publication[]} | null) => {
        if (!cancelled && data?.items?.length) setPublicationList(data.items);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredProjects = useMemo(() => {
    let base = projectList;
    if (filter === 'Active in 2026') {
      base = projectList.filter((p) =>
        isProjectActiveInYear(
          {
            startDate: p.startDate,
            endDate: p.endDate,
            startYear: p.startYear,
            endYear: p.endYear,
            status: p.projectStatus,
          },
          2026
        )
      );
    } else if (filter === 'Ongoing') {
      base = projectList.filter((p) => (p.projectStatus ?? 'Ongoing') === 'Ongoing');
    } else if (filter === 'Finished') {
      base = projectList.filter((p) => p.projectStatus === 'Finished');
    }
    return base.map((p) => localizeProject(p, lang));
  }, [projectList, filter, lang]);

  const filteredGrants = useMemo(() => {
    let base = grantsList;
    if (filter === 'Active in 2026') {
      base = grantsList.filter((g) =>
        isProjectActiveInYear(
          {
            startDate: g.startDate,
            endDate: g.endDate,
            startYear: g.startYear,
            endYear: g.endYear,
            status: g.status,
          },
          2026
        )
      );
    } else if (filter === 'Ongoing') {
      base = grantsList.filter((g) => g.status === 'Ongoing');
    } else if (filter === 'Finished') {
      base = grantsList.filter((g) => g.status === 'Finished');
    }
    return base.map((g) => localizeGrant(g, lang));
  }, [grantsList, filter, lang]);

  const clarisurge = filteredProjects.find((p) => p.isClariSurge);
  const otherProjects = filteredProjects.filter((p) => !p.isClariSurge);
  const ongoingGrants = filteredGrants.filter((g) => g.status === 'Ongoing');
  const finishedGrants = filteredGrants.filter((g) => g.status === 'Finished');

  const scholarTeam = [
    {id: 'merve-turker-burhan', label: 'Merve Türker-Burhan', orcid: '0000-0001-7101-3835', matcher: /turker|türker|burhan/i},
    {id: 'muge-topcu', label: 'Müge Topcu', orcid: '0009-0007-9282-1082', matcher: /topcu|topçu/i},
    {id: 'ozge-sevin-keskin-gulmez', label: 'Özge Sevin Keskin Gülmez', orcid: '0000-0002-5065-2264', matcher: /keskin|gülmez|gulmez/i},
    {id: 'giray-nuri-mavis', label: 'Giray Nuri Maviş', orcid: '0009-0006-6115-892X', matcher: /mavis|maviş/i},
    {id: 'melisa-sabuncu', label: 'Melisa Sabuncu', orcid: '0009-0004-9693-0807', matcher: /sabuncu/i},
  ];
  const publicationsForAuthor = (authorId: string) => {
    const author = scholarTeam.find((item) => item.id === authorId);
    if (!author) return publicationList;
    return publicationList.filter((pub) => author.matcher.test(pub.authors));
  };
  const selectedAuthorPublications = publicationsForAuthor(selectedAuthor);

  const active2026Count = useMemo(
    () =>
      projectList.filter((p) =>
        isProjectActiveInYear(
          {
            startDate: p.startDate,
            endDate: p.endDate,
            startYear: p.startYear,
            endYear: p.endYear,
            status: p.projectStatus,
          },
          2026
        )
      ).length,
    [projectList]
  );

  const filterLabel = (tab: ProjectFilter) => {
    if (tab === 'Active in 2026') {
      return lang === 'tr' ? `2026’da Etkin (${active2026Count})` : `Active in 2026 (${active2026Count})`;
    }
    if (lang !== 'tr') return tab;
    if (tab === 'All') return 'Tümü';
    if (tab === 'Ongoing') return 'Devam Eden';
    return 'Tamamlanan';
  };

  const renderLinkIcon = (kind: 'cordis' | 'instagram' | 'linkedin' | 'web') => {
    if (kind === 'instagram') return <InstagramIcon className="h-4 w-4 text-[#FF907C]" />;
    if (kind === 'linkedin') return <LinkedInIcon className="h-4 w-4 text-[#A294F5]" />;
    if (kind === 'cordis') return <CordisEuIcon className="h-4 w-4 text-[#A294F5]" />;
    return <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />;
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-14">
      <header className="space-y-4 pb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
            {t('Funded Programs & Optical Systems', 'Desteklenen Programlar ve Optik Sistemler')}
          </p>
          {cordisStatus && (
            <p className="hidden">
              CORDIS 101171563:{' '}
              <span className="text-[#5B35D5] font-medium">
                {cordisStatus.lastSuccessAt
                  ? t('Synced Live', 'Canlı Senkronize')
                  : t('Verified Archive', 'Doğrulanmış Arşiv')}
              </span>
            </p>
          )}
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient-brand pb-1">
          {t('Projects', 'Projeler')}
        </h1>
        <p className="text-base sm:text-lg text-[#4B556B] leading-relaxed max-w-3xl">
          {t(
            'Tozburun Lab leads national and European research programs spanning endoscopic non-thermal tissue resurfacing, digital holographic reconstruction, and high-speed swept-source interferometry.',
            'Tozburun Lab; endoskopik termal olmayan doku yenileme, dijital holografik rekonstrüksiyon ve yüksek hızlı süpürmeli kaynak interferometrisi alanlarında ulusal ve Avrupa Birliği araştırma programlarına liderlik etmektedir.'
          )}
        </p>

        {/* Project Year & Status Filter Bar */}
        <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1 p-1 surface-editorial rounded-lg">
            {(['All', 'Active in 2026', 'Ongoing', 'Finished'] as ProjectFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  filter === tab
                    ? 'bg-gradient-to-r from-[#080F3D] via-[#4A2EB6] to-[#6D4AE8] text-white shadow-sm'
                    : 'text-[#4B556B] hover:text-[#080F3D]'
                }`}
              >
                {filterLabel(tab)}
              </button>
            ))}
          </div>
          <p className="font-mono text-xs text-[#4B556B] tabular-nums">
            {t(
              `Showing ${filteredProjects.length} core programs · ${filteredGrants.length} institutional grants`,
              `${filteredProjects.length} ana program · ${filteredGrants.length} kurumsal proje gösteriliyor`
            )}
          </p>
        </div>

        <div className="divider-spectrum mt-4" aria-hidden="true" />
      </header>

      {/* Featured Project: CLARISURGE */}
      {clarisurge && (
        <section aria-labelledby="clarisurge-featured-heading">
          <div className="surface-obsidian text-white rounded-xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <ClariSurgeMark size="xl" />
            </div>

            <div className="lg:col-span-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                <span className="text-[#A294F5]">{clarisurge.fundingLabel}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-[#FF907C]">{clarisurge.grantId}</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-slate-300 tabular-nums">{clarisurge.grantAmount}</span>
                {formatProjectDateRange(clarisurge, lang) && (
                  <>
                    <span aria-hidden="true" className="text-white/30">·</span>
                    <span className="text-slate-300 tabular-nums">
                      {formatProjectDateRange(clarisurge, lang)}
                    </span>
                  </>
                )}
              </div>

              <h2 id="clarisurge-featured-heading" className="font-display text-3xl sm:text-4xl font-bold text-white">
                {clarisurge.title}
              </h2>
              <p className="text-sm font-medium text-[#A294F5] leading-snug">
                {clarisurge.subtitle}
              </p>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
                {clarisurge.summary}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects/clarisurge"
                  className="btn-clarisurge-luxury inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md whitespace-nowrap"
                >
                  <span>{t('Open CLARISURGE Project Page', 'CLARISURGE Proje Sayfasını Aç')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                {clarisurge.externalLinks.map((ext) => (
                  <a
                    key={ext.url}
                    href={ext.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-white/15 bg-white/5 text-xs font-mono text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                  >
                    {renderLinkIcon(ext.kind)}
                    <span>{ext.label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <section aria-labelledby="team-publications-heading" className="hidden">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3E6F0] pb-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#0889A6]">
                {t('Google Scholar publication index', 'Google Scholar yayın dizini')}
              </p>
              <h2 id="team-publications-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                {t('Published works by the ORCID-listed team', 'ORCID listesinde bulunan ekibin yayınları')}
              </h2>
            </div>
            <Link to="/publications" className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5B35D5] hover:text-[#080F3D]">
              {t('Open full bibliography', 'Tüm bibliyografiyi aç')} <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
          <p className="text-sm text-[#52607A] leading-relaxed max-w-4xl">
            {t(
              'Records are matched to the supplied ORCID identities through the author names in the live bibliography synchronized from the lab Google Scholar record. ORCID is shown as the identity key; Google Scholar remains the publication source.',
              'Kayıtlar, laboratuvarın Google Scholar kaydından canlı senkronize edilen bibliyografideki yazar adlarıyla verdiğin ORCID kimlikleri eşleştirilerek gösterilir. ORCID kimlik anahtarıdır; yayın kaynağı Google Scholar’dır.'
            )}
          </p>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label={t('Filter publications by researcher', 'Yayınları araştırmacıya göre filtrele')}>
            <button type="button" onClick={() => setSelectedAuthor('all')} className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${selectedAuthor === 'all' ? 'bg-[#080F3D] text-white' : 'bg-[#EEF1F8] text-[#4B556B] hover:text-[#080F3D]'}`}>
              {t(`All (${publicationList.length})`, `Tümü (${publicationList.length})`)}
            </button>
            {scholarTeam.map((author) => {
              const count = publicationsForAuthor(author.id).length;
              return (
                <button key={author.id} type="button" onClick={() => setSelectedAuthor(author.id)} className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${selectedAuthor === author.id ? 'bg-[#5B35D5] text-white' : 'bg-[#EEF1F8] text-[#4B556B] hover:text-[#080F3D]'}`}>
                  {author.label} ({count})
                </button>
              );
            })}
          </div>
          {selectedAuthorPublications.length > 0 ? (
            <div className="surface-featured-light rounded-2xl divide-y divide-[#E3E6F0] overflow-hidden">
              {selectedAuthorPublications.map((publication) => <PublicationRow key={publication.id} publication={publication} />)}
            </div>
          ) : (
            <div className="surface-glass rounded-2xl p-6 text-sm text-[#52607A]">
              {t('No published record is currently indexed for this ORCID in the synchronized Google Scholar bibliography.', 'Senkronize Google Scholar bibliyografisinde bu ORCID için şu anda indekslenmiş yayın kaydı bulunmuyor.')}
            </div>
          )}
        </section>

      {/* Core Optical Research Programs */}
      {otherProjects.length > 0 && (
        <section aria-labelledby="core-projects-heading" className="hidden">
          <h2 id="core-projects-heading" className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
            {t('Core Optical & Computational Programs', 'Ana Optik ve Hesaplamalı Programlar')}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {otherProjects.map((proj) => {
              const rangeLabel = formatProjectDateRange(proj, lang);
              return (
                <article
                  key={proj.id}
                  id={proj.slug}
                  className="surface-editorial-interactive rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-6 scroll-mt-24"
                >
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                      <span className="text-[#0889A6]">
                        {proj.fundingLabel} · {proj.hostInstitution}
                      </span>
                      {rangeLabel && <span className="text-[#5B35D5] tabular-nums">{rangeLabel}</span>}
                    </div>
                    <h3 className="font-display text-2xl font-bold text-[#080F3D]">{proj.title}</h3>
                    <p className="text-sm font-medium text-[#16234F]">{proj.subtitle}</p>
                    <p className="text-sm text-[#52607A] leading-relaxed">{proj.summary}</p>

                    <div className="pt-2 space-y-2">
                      <h4 className="font-mono text-xs uppercase tracking-wider text-[#52607A]">
                        {t('Scientific Objectives', 'Bilimsel Hedefler')}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#16234F]">
                        {proj.objectives.map((obj) => (
                          <li key={obj} className="flex items-start gap-2">
                            <span className="font-mono text-[#0889A6]">—</span>
                            <span>{obj}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#DDE4EF] flex flex-wrap items-center justify-between gap-3">
                    {proj.externalLinks[0] && (
                      <a
                        href={proj.externalLinks[0].url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#0889A6] hover:text-[#080F3D]"
                      >
                        <span>{proj.externalLinks[0].label}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    <Link
                      to={`/publications?area=${proj.id === 'hybrid-frft-holography' ? 'digital-holography' : 'oct-swept-source'}`}
                      className="text-xs font-semibold text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                    >
                      {t('Related Publications →', 'İlgili Yayınlar →')}
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {/* İBG Funded R&D Portfolio (TÜBİTAK, European Union, TÜSEB) */}
      <section aria-labelledby="ibg-grants-heading" className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E3E6F0] pb-4">
            <div className="space-y-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C]">
                {t('Institutional Grant Archive · İBG Record', 'Kurumsal Hibe Arşivi · İBG Kaydı')}
              </p>
              <h2 id="ibg-grants-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                {t('TÜBİTAK, European Union & TÜSEB R&D Projects', 'TÜBİTAK, Avrupa Birliği ve TÜSEB Ar-Ge Projeleri')}
              </h2>
            </div>
            <a
              href={siteSettings.ibgProfileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5B35D5] hover:text-[#080F3D] transition-colors"
            >
              <span>{t('Verified on İBG Profile', 'İBG Profilinde Doğrulandı')}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="space-y-8">
            {ongoingGrants.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#C2410C]">
                  {t(`Ongoing (${ongoingGrants.length})`, `Devam Eden (${ongoingGrants.length})`)}
                </h3>
                <div className="surface-featured-light rounded-2xl divide-y divide-[#E3E6F0]">
                  {ongoingGrants.map((grant) => (
                    <article key={grant.id} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5 max-w-4xl">
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#5B35D5]">
                          <span>{grant.funder}</span>
                          {formatProjectDateRange(grant, lang) && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="tabular-nums text-[#4B556B]">
                                {formatProjectDateRange(grant, lang)}
                              </span>
                            </>
                          )}
                        </div>
                        <h4 className="font-display text-base sm:text-lg font-semibold text-[#080F3D] leading-snug">
                          {grant.title}
                        </h4>
                      </div>
                      <span className="font-mono text-xs text-[#C2410C] whitespace-nowrap shrink-0">
                        {t('Ongoing', 'Devam Ediyor')}
                      </span>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {finishedGrants.length > 0 && (
              <div className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-[#4B556B]">
                  {t(`Finished (${finishedGrants.length})`, `Tamamlanan (${finishedGrants.length})`)}
                </h3>
                <div className="surface-glass rounded-2xl divide-y divide-[#E3E6F0]">
                  {finishedGrants.map((grant) => (
                    <article key={grant.id} className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="space-y-1.5 max-w-4xl">
                        <p className="font-mono text-xs text-[#52607A]">{grant.funder}</p>
                        <h4 className="font-display text-base sm:text-lg font-semibold text-[#080F3D] leading-snug">
                          {grant.title}
                        </h4>
                      </div>
                      <span className="font-mono text-xs text-[#52607A] whitespace-nowrap shrink-0">
                        {t('Finished', 'Tamamlandı')}
                      </span>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
    </div>
  );
};
