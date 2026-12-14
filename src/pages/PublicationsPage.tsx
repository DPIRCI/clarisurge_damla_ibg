import React, {useEffect, useMemo, useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ExternalLink, Search, X} from 'lucide-react';
import {publications as initialPublications} from '../data/publications';
import {researchAreas} from '../data/researchAreas';
import {PublicationRow} from '../components/publications/PublicationRow';
import {Publication, PublicationType} from '../types/content';
import {siteSettings} from '../data/siteSettings';
import {
  localizePubType,
  localizeResearchArea,
  useLanguage,
} from '../context/LanguageContext';

const PUB_TYPES: Array<'All' | PublicationType> = [
  'All',
  'Journal Article',
  'Conference Paper',
  'Patent',
  'Thesis & Preprint',
];

export const PublicationsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [pubList, setPubList] = useState<Publication[]>(initialPublications);
  const {lang, t} = useLanguage();

  const [query, setQuery] = useState('');
  const [selectedType, setSelectedType] = useState<'All' | PublicationType>(() => {
    const tParam = searchParams.get('type');
    return PUB_TYPES.includes(tParam as 'All' | PublicationType) ? (tParam as 'All' | PublicationType) : 'All';
  });
  const [selectedYear, setSelectedYear] = useState<string>('All');
  const [selectedArea, setSelectedArea] = useState<string>(() => searchParams.get('area') || 'All');

  useEffect(() => {
    const areaParam = searchParams.get('area');
    if (areaParam && researchAreas.some((a) => a.id === areaParam)) {
      setSelectedArea(areaParam);
    }
    const typeParam = searchParams.get('type');
    if (typeParam && PUB_TYPES.includes(typeParam as 'All' | PublicationType)) {
      setSelectedType(typeParam as 'All' | PublicationType);
    }
  }, [searchParams]);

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

  const years = useMemo(() => {
    const unique = Array.from(new Set(pubList.map((p) => p.year).filter((y) => y > 0))).sort(
      (a, b) => b - a
    );
    return ['All', ...unique.map(String)];
  }, [pubList]);

  const areaLookup = useMemo(() => {
    const map = new Map<string, string>();
    for (const rawArea of researchAreas) {
      const area = localizeResearchArea(rawArea, lang);
      map.set(area.id, area.shortTitle);
    }
    return map;
  }, [lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return [...pubList]
      .sort((a, b) => {
        if (b.year !== a.year) return b.year - a.year;
        return (b.citations ?? 0) - (a.citations ?? 0);
      })
      .filter((pub) => {
        if (selectedType !== 'All' && pub.type !== selectedType) return false;
        if (selectedYear !== 'All' && String(pub.year) !== selectedYear) return false;
        if (selectedArea !== 'All' && pub.researchAreaId !== selectedArea) return false;
        if (!q) return true;
        return (
          pub.title.toLowerCase().includes(q) ||
          pub.authors.toLowerCase().includes(q) ||
          pub.venue.toLowerCase().includes(q) ||
          pub.doi.toLowerCase().includes(q)
        );
      });
  }, [pubList, query, selectedType, selectedYear, selectedArea]);

  const filteredArticles = useMemo(
    () => filtered.filter((pub) => pub.type !== 'Patent'),
    [filtered]
  );

  const filteredPatents = useMemo(
    () => filtered.filter((pub) => pub.type === 'Patent'),
    [filtered]
  );

  const clearFilters = () => {
    setQuery('');
    setSelectedType('All');
    setSelectedYear('All');
    setSelectedArea('All');
    setSearchParams({});
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-10">
      <header className="space-y-4 pb-2">
        <p className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
          {t(
            `Scientific Bibliography & Intellectual Property · ${pubList.length} Indexed Works`,
            `Bilimsel Kaynakça ve Fikri Mülkiyet · ${pubList.length} Dizinlenmiş Çalışma`
          )}
        </p>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient-brand pb-1">
          {t('Publications & Patents', 'Yayınlar ve Patentler')}
        </h1>
        <p className="text-base text-[#4B556B] leading-relaxed max-w-3xl">
          {t(
            'Complete bibliography synchronized from Prof. Dr. Serhat Tozburun’s Google Scholar profile and verified ORCID/Crossref records, spanning peer-reviewed journal articles, optics conference proceedings, theses, preprints, and patents.',
            'Prof. Dr. Serhat Tozburun’un Google Scholar profili ve doğrulanmış ORCID/Crossref kayıtlarıyla uyumlu; hakemli dergi makaleleri, optik konferans bildirileri, tezler, ön baskılar ve patentleri içeren eksiksiz kaynakça.'
          )}
        </p>
        <div className="divider-spectrum pt-0" aria-hidden="true" />
      </header>

      {/* Search & Filter Toolbar */}
      <section aria-label={t('Filter publications', 'Yayınları filtrele')} className="surface-featured-light rounded-2xl p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-6 relative">
            <label htmlFor="pub-search" className="sr-only">
              {t(
                'Search publications and patents by title, author, venue, or DOI/patent number',
                'Başlık, yazar, dergi veya DOI/patent numarasına göre yayın ve patent ara'
              )}
            </label>
            <Search
              className="h-4 w-4 text-[#4B556B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="pub-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                'Search title, author, journal, DOI, or patent number...',
                'Başlık, yazar, dergi, DOI veya patent numarası ara...'
              )}
              className="w-full h-10 pl-10 pr-4 text-sm bg-white/80 border border-[#E3E6F0] rounded-lg text-[#080F3D] placeholder:text-[#4B556B] focus:bg-white focus:border-[#5B35D5] focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label htmlFor="pub-year" className="sr-only">
              {t('Filter by publication year', 'Yayın yılına göre filtrele')}
            </label>
            <select
              id="pub-year"
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-white/80 border border-[#E3E6F0] rounded-lg text-[#080F3D] font-mono focus:border-[#5B35D5] focus:outline-none"
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y === 'All' ? t('All Years', 'Tüm Yıllar') : `${t('Year', 'Yıl')}: ${y}`}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-3">
            <label htmlFor="pub-area" className="sr-only">
              {t('Filter by research area', 'Araştırma alanına göre filtrele')}
            </label>
            <select
              id="pub-area"
              value={selectedArea}
              onChange={(e) => setSelectedArea(e.target.value)}
              className="w-full h-10 px-3 text-sm bg-white/80 border border-[#E3E6F0] rounded-lg text-[#080F3D] focus:border-[#5B35D5] focus:outline-none"
            >
              <option value="All">{t('All Research Areas', 'Tüm Araştırma Alanları')}</option>
              {researchAreas.map((rawArea) => {
                const area = localizeResearchArea(rawArea, lang);
                return (
                  <option key={area.id} value={area.id}>
                    {area.shortTitle}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-[#E3E6F0]">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-[#F6F5FC] border border-[#E3E6F0] rounded-lg">
            {PUB_TYPES.map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                  selectedType === type
                    ? 'bg-gradient-to-r from-[#080F3D] via-[#4A2EB6] to-[#6D4AE8] text-white shadow-sm'
                    : 'text-[#4B556B] hover:text-[#080F3D]'
                }`}
              >
                {localizePubType(type, lang)}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs font-mono text-[#4B556B] tabular-nums">
            <span>
              {t(
                `Showing ${filtered.length} of ${pubList.length} entries`,
                `${pubList.length} kayıttan ${filtered.length} tanesi gösteriliyor`
              )}
            </span>
            {(query || selectedType !== 'All' || selectedYear !== 'All' || selectedArea !== 'All') && (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex items-center gap-1 text-[#5B35D5] hover:text-[#080F3D] font-sans font-medium"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Reset filters', 'Filtreleri sıfırla')}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {filtered.length === 0 ? (
        <section className="surface-editorial rounded-2xl px-6 py-12 text-center space-y-2">
          <p className="text-base font-medium text-[#080F3D]">
            {t('No publications or patents match the current filters.', 'Seçili filtrelerle eşleşen yayın veya patent bulunamadı.')}
          </p>
          <p className="text-sm text-[#4B556B]">
            {t('Try clearing search terms or switching year and category filters.', 'Arama terimlerini temizlemeyi veya yıl ve kategori filtrelerini değiştirmeyi deneyin.')}
          </p>
        </section>
      ) : (
        <>
          {/* Peer-Reviewed Publications List */}
          {selectedType !== 'Patent' && filteredArticles.length > 0 && (
            <section aria-labelledby="articles-heading" className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 id="articles-heading" className="font-mono text-xs uppercase tracking-wider text-[#4B556B]">
                  {t(
                    `Articles, Conference Proceedings, Theses & Preprints (${filteredArticles.length})`,
                    `Makaleler, Konferans Bildirileri, Tezler ve Ön Baskılar (${filteredArticles.length})`
                  )}
                </h2>
              </div>
              <div className="surface-glass rounded-2xl px-6 py-2">
                <div className="divide-y divide-[#E3E6F0]">
                  {filteredArticles.map((pub) => (
                    <PublicationRow
                      key={pub.id}
                      publication={pub}
                      areaTitle={areaLookup.get(pub.researchAreaId)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* Patents Section */}
          {(selectedType === 'All' || selectedType === 'Patent') && filteredPatents.length > 0 && (
            <section id="patents" aria-labelledby="patents-heading" className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#C2410C]">
                    {t('Intellectual Property · USPTO / WIPO / EPO', 'Fikri Mülkiyet · USPTO / WIPO / EPO')}
                  </p>
                  <h2 id="patents-heading" className="font-display text-2xl sm:text-3xl font-bold text-[#080F3D]">
                    {t(`Patents (${filteredPatents.length})`, `Patentler (${filteredPatents.length})`)}
                  </h2>
                </div>
                <a
                  href={siteSettings.ibgProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[#5B35D5] hover:text-[#080F3D] transition-colors"
                >
                  <span>{t('İBG Institutional Patent Record', 'İBG Kurumsal Patent Kaydı')}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div className="surface-featured-light rounded-2xl px-6 py-2">
                <div className="divide-y divide-[#E3E6F0]">
                  {filteredPatents.map((pub) => (
                    <PublicationRow
                      key={pub.id}
                      publication={pub}
                      areaTitle={areaLookup.get(pub.researchAreaId)}
                    />
                  ))}
                </div>
              </div>
            </section>
          )}
        </>
      )}
    </div>
  );
};

