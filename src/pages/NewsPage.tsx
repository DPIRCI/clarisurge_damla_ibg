import React, {useEffect, useMemo, useState} from 'react';
import {Link} from 'react-router-dom';
import {ExternalLink, RefreshCw} from 'lucide-react';
import {
  announcements as initialAnnouncements,
  demoFutureEventTemplates,
  labEvents as initialLabEvents,
  newsItems as initialNewsItems,
} from '../data/newsAndEvents';
import {Announcement, LabEvent, NewsItem, SyncSourceStatus, YouTubeVideo} from '../types/content';
import {siteSettings} from '../data/siteSettings';
import {
  formatEventDateTime,
  formatPublicationDate,
  partitionAndSortEvents,
  sortAnnouncementsDescending,
  sortNewsDescending,
} from '../utils/dateSorting';
import {YouTubeAcademicGallery} from '../components/research/YouTubeAcademicGallery';
import {CuratorSocialFeed} from '../components/news/CuratorSocialFeed';
import {InstagramIcon, LinkedInIcon} from '../components/layout/SocialIcons';
import {
  localizeAnnouncement,
  localizeAnnouncementCategory,
  localizeEvent,
  localizeNewsCategory,
  useLanguage,
} from '../context/LanguageContext';

type UpdateSourceTab =
  | 'All Updates'
  | 'YouTube Videos'
  | 'Upcoming Events';

const ALL_TABS: UpdateSourceTab[] = [
  'All Updates',
  'YouTube Videos',
  'Upcoming Events',
];

const PAGE_STEP = 6;

export const NewsPage: React.FC = () => {
  const [sourceTab, setSourceTab] = useState<UpdateSourceTab>('All Updates');
  const [visibleCount, setVisibleCount] = useState<number>(PAGE_STEP);
  const [previewDemoFutureEvent, setPreviewDemoFutureEvent] = useState(false);

  const [newsList, setNewsList] = useState<NewsItem[]>(initialNewsItems);
  const [eventsList, setEventsList] = useState<LabEvent[]>(initialLabEvents);
  const [announcementsList, setAnnouncementsList] = useState<Announcement[]>(initialAnnouncements);
  const [syncStatuses, setSyncStatuses] = useState<SyncSourceStatus[]>([]);
  const [youtubeVideos, setYoutubeVideos] = useState<YouTubeVideo[] | undefined>(undefined);
  const [featuredVideoId, setFeaturedVideoId] = useState<string>('YTMEY64K1UQ');
  const [lastFullSyncAt, setLastFullSyncAt] = useState<string | null>(null);
  const [syncing, setSyncing] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState<string | null>(null);
  const {lang, t} = useLanguage();

  const tabLabel = (tab: UpdateSourceTab) => {
    if (lang !== 'tr') return tab;
    const map: Record<string, string> = {
      'All Updates': 'Tüm Güncellemeler',
      'External Sources': 'Dış Kaynaklar',
      'LinkedIn Posts': 'LinkedIn Gönderileri',
      'Instagram Updates': 'Instagram Paylaşımları',
      'YouTube Videos': 'YouTube Videoları',
      'Upcoming Events': 'Yaklaşan Etkinlikler',
    };
    return map[tab];
  };

  const loadInitialRepository = async () => {
    try {
      const [newsRes, ytRes] = await Promise.all([fetch('/api/news'), fetch('/api/youtube')]);
      if (newsRes.ok) {
        const data = (await newsRes.json()) as {
          items?: NewsItem[];
          events?: LabEvent[];
          announcements?: Announcement[];
          syncStatuses?: SyncSourceStatus[];
          lastFullSyncAt?: string | null;
        };
        if (data.items && data.items.length > 0) setNewsList(data.items);
        if (data.events) setEventsList(data.events);
        if (data.announcements) setAnnouncementsList(data.announcements);
        if (data.syncStatuses) setSyncStatuses(data.syncStatuses);
        if (data.lastFullSyncAt !== undefined) setLastFullSyncAt(data.lastFullSyncAt);
      }
      if (ytRes.ok) {
        const ytData = (await ytRes.json()) as {
          featuredVideoId?: string;
          videos?: YouTubeVideo[];
        };
        if (ytData.videos && ytData.videos.length > 0) setYoutubeVideos(ytData.videos);
        if (ytData.featuredVideoId) setFeaturedVideoId(ytData.featuredVideoId);
      }
    } catch {
      // Preserve verified local repository baseline
    }
  };

  const handleRefreshRepository = async () => {
    try {
      setSyncing(true);
      setRefreshMessage(null);
      const res = await fetch('/api/refresh-public', {method: 'POST'});
      if (!res.ok) {
        setRefreshMessage(
          t(
            `Repository refresh request failed (HTTP ${res.status}).`,
            `Arşiv yenileme isteği başarısız oldu (HTTP ${res.status}).`
          )
        );
        return;
      }
      const data = (await res.json()) as {
        rateLimited?: boolean;
        retryAfterSeconds?: number;
        refreshedSources?: string[];
        lastFullSyncAt?: string | null;
        items?: NewsItem[];
        events?: LabEvent[];
        announcements?: Announcement[];
        syncStatuses?: SyncSourceStatus[];
        featuredVideoId?: string;
        videos?: YouTubeVideo[];
      };
      if (data.items && data.items.length > 0) setNewsList(data.items);
      if (data.events) setEventsList(data.events);
      if (data.announcements) setAnnouncementsList(data.announcements);
      if (data.syncStatuses) setSyncStatuses(data.syncStatuses);
      if (data.videos && data.videos.length > 0) setYoutubeVideos(data.videos);
      if (data.featuredVideoId) setFeaturedVideoId(data.featuredVideoId);
      if (data.lastFullSyncAt !== undefined) setLastFullSyncAt(data.lastFullSyncAt);

      if (data.rateLimited) {
        setRefreshMessage(
          t(
            `Cached repository returned cleanly; public refresh cooldown active (${data.retryAfterSeconds ?? 20}s remaining).`,
            `Önbellek arşivi getirildi; genel yenileme bekleme süresi aktif (${data.retryAfterSeconds ?? 20} sn kaldı).`
          )
        );
      } else {
        const sourcesText =
          data.refreshedSources && data.refreshedSources.length > 0
            ? data.refreshedSources.join(', ')
            : t('public metadata cache', 'genel meta veri önbelleği');
        setRefreshMessage(t(`Refreshed: ${sourcesText}.`, `Yenilendi: ${sourcesText}.`));
      }
    } catch {
      setRefreshMessage(
        t(
          'Network error while refreshing public repository sources.',
          'Genel arşiv kaynakları yenilenirken ağ hatası oluştu.'
        )
      );
    } finally {
      setSyncing(false);
    }
  };

  useEffect(() => {
    loadInitialRepository();
  }, []);

  const combinedEvents = useMemo(
    () =>
      (previewDemoFutureEvent ? [...eventsList, ...demoFutureEventTemplates] : eventsList).map((ev) =>
        localizeEvent(ev, lang)
      ),
    [eventsList, previewDemoFutureEvent, lang]
  );

  const {upcomingOrOngoing, past} = useMemo(
    () => partitionAndSortEvents(combinedEvents),
    [combinedEvents]
  );

  const activeAnnouncements = useMemo(
    () => sortAnnouncementsDescending(announcementsList).map((a) => localizeAnnouncement(a, lang)),
    [announcementsList, lang]
  );

  // The local repository feed is retained for source diagnostics, but Curator is
  // now the only social/news stream rendered on this page.
  const sortedNews = useMemo(() => sortNewsDescending(newsList), [newsList]);
  const filteredNews = sortedNews;
  const paginatedNews = filteredNews.slice(0, visibleCount);

  const linkedInStatus = syncStatuses.find((s) => s.source === 'linkedin-api');
  const instagramStatus = syncStatuses.find((s) => s.source === 'instagram-api');
  const youtubeStatus = syncStatuses.find((s) => s.source === 'youtube-oembed');

  const handleSelectTab = (tab: UpdateSourceTab) => {
    setSourceTab(tab);
    setVisibleCount(PAGE_STEP);
  };

  const showEventsSection = sourceTab === 'All Updates' || sourceTab === 'Upcoming Events';
  const showAnnouncementsSection = sourceTab === 'All Updates';
  const showUpdatesFeed = false;
  const showYouTubeSection = sourceTab === 'All Updates' || sourceTab === 'YouTube Videos';

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-12 py-12 lg:py-16 space-y-12">
      <header className="space-y-5 pb-2">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs uppercase tracking-wider text-[#5B35D5]">
            {t(
              'Chronological Hub · Events, Social Dispatches & Academic Media',
              'Kronolojik Merkez · Etkinlikler, Sosyal Duyurular ve Akademik Medya'
            )}
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={siteSettings.linkedinClariSurgeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-luxury inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono"
            >
              <LinkedInIcon className="h-3.5 w-3.5 text-[#5B35D5]" />
              <span>CLARISURGE LinkedIn</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
            <a
              href={siteSettings.instagramClariSurgeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary-luxury inline-flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-mono"
            >
              <InstagramIcon className="h-3.5 w-3.5 text-[#C2410C]" />
              <span>@clarisurge</span>
              <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
            </a>
            {/*
                  : t('Refresh Repository', 'Arşivi Yenile')}
            */}
          </div>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-gradient-brand pb-1">
          {t('News & Events', 'Haberler ve Etkinlikler')}
        </h1>
        <p className="text-base text-[#4B556B] leading-relaxed max-w-3xl">
          {t(
            'Laboratory updates, official CLARISURGE LinkedIn & Instagram synchronization feeds, chronological upcoming events, and verified YouTube lectures.',
            'Laboratuvar güncellemeleri, resmî CLARISURGE LinkedIn ve Instagram akışları, kronolojik yaklaşan etkinlikler ve doğrulanmış YouTube ders kayıtları.'
          )}
        </p>

        {/*
        {(linkedInStatus || instagramStatus || youtubeStatus) && (
          <div className="surface-editorial rounded-xl px-4 py-3 space-y-1.5 text-xs font-mono text-[#4B556B]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-4">
                {linkedInStatus && linkedInStatus.state !== 'not-connected' && (
                  <span>
                    LinkedIn API:{' '}
                    <strong className={linkedInStatus.state === 'connected' ? 'text-[#5B35D5]' : 'text-[#080F3D]'}>
                      {linkedInStatus.state === 'connected'
                        ? t(
                            `Connected (${linkedInStatus.itemCount} posts)`,
                            `Bağlı (${linkedInStatus.itemCount} gönderi)`
                          )
                        : linkedInStatus.state === 'error'
                          ? t(
                              `Error (${linkedInStatus.reasonCode || 'connection_test_failed'})`,
                              `Hata (${linkedInStatus.reasonCode || 'connection_test_failed'})`
                            )
                          : t(
                              `Not connected (${linkedInStatus.reasonCode || 'credentials_missing'}; archive active)`,
                              `Bağlı değil (${linkedInStatus.reasonCode || 'credentials_missing'}; arşiv aktif)`
                            )}
                    </strong>
                  </span>
                )}
                {instagramStatus && instagramStatus.state !== 'not-connected' && (
                  <span>
                    Instagram (@clarisurge):{' '}
                    <strong className={instagramStatus.state === 'connected' ? 'text-[#C2410C]' : 'text-[#080F3D]'}>
                      {instagramStatus.state === 'connected'
                        ? t(
                            `Connected (${instagramStatus.itemCount} posts)`,
                            `Bağlı (${instagramStatus.itemCount} gönderi)`
                          )
                        : instagramStatus.state === 'error'
                          ? t(
                              `Error (${instagramStatus.reasonCode || 'connection_test_failed'})`,
                              `Hata (${instagramStatus.reasonCode || 'connection_test_failed'})`
                            )
                          : t(
                              `Not connected (${instagramStatus.reasonCode || 'credentials_missing'})`,
                              `Bağlı değil (${instagramStatus.reasonCode || 'credentials_missing'})`
                            )}
                    </strong>
                  </span>
                )}
                {youtubeStatus && (
                  <span>
                    YouTube:{' '}
                    <strong className="text-[#5B35D5]">
                      {t(
                        `${youtubeStatus.itemCount} verified (${featuredVideoId} pinned)`,
                        `${youtubeStatus.itemCount} doğrulandı (${featuredVideoId} sabitli)`
                      )}
                    </strong>
                  </span>
                )}
              </div>
              <Link to="/admin" className="text-[#5B35D5] hover:text-[#080F3D] transition-colors">
                {t('Manage Sources & Imports →', 'Kaynakları ve İçe Aktarımları Yönet →')}
              </Link>
            </div>
            {(refreshMessage || lastFullSyncAt) && (
              <p className="text-[11px] text-[#4B556B] tabular-nums">
                {refreshMessage && <span className="text-[#080F3D] mr-2">{refreshMessage}</span>}
                {lastFullSyncAt &&
                  `${t('Last sync check:', 'Son senkronizasyon kontrolü:')} ${formatEventDateTime(lastFullSyncAt, 'Europe/Istanbul')}`}
              </p>
            )}
          </div>
        )} */}

        {/* Unified 6-Category Navigation Bar */}
        <nav
          aria-label={t('News and Events categories', 'Haber ve Etkinlik kategorileri')}
          className="flex flex-wrap items-center gap-1 p-1 surface-editorial rounded-lg w-fit"
        >
          {ALL_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleSelectTab(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all whitespace-nowrap shrink-0 ${
                sourceTab === tab
                  ? 'bg-gradient-to-r from-[#080F3D] via-[#4A2EB6] to-[#6D4AE8] text-white shadow-sm'
                  : 'text-[#4B556B] hover:text-[#080F3D]'
              }`}
            >
              {tabLabel(tab)}
            </button>
          ))}
        </nav>

        <div className="divider-spectrum" aria-hidden="true" />
      </header>

      {/* Priority 1: Upcoming & Ongoing Events */}
      {showEventsSection && (
        <section aria-labelledby="hub-upcoming-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3E6F0] pb-3">
            <div className="flex items-center gap-3">
              <h2 id="hub-upcoming-heading" className="font-display text-xl font-bold text-[#080F3D]">
                {t('Upcoming Events', 'Yaklaşan Etkinlikler')}
              </h2>
              <span className="font-mono text-xs text-[#C2410C] tabular-nums">
                {t(`${upcomingOrOngoing.length} scheduled`, `${upcomingOrOngoing.length} planlı`)}
              </span>
            </div>

            <label className="inline-flex items-center gap-2 text-xs text-[#4B556B] cursor-pointer select-none">
              <input
                type="checkbox"
                checked={previewDemoFutureEvent}
                onChange={(e) => setPreviewDemoFutureEvent(e.target.checked)}
                className="rounded border-[#E3E6F0] text-[#5B35D5]"
              />
              <span>
                {t('Preview labeled demonstration future event', 'Örnek gelecek etkinlik şablonunu önizle')}
              </span>
            </label>
          </div>

          {upcomingOrOngoing.length === 0 ? (
            <div className="surface-editorial rounded-xl p-6 text-sm text-[#4B556B]">
              {t(
                'No upcoming events announced. Verified past symposia appear in the Events Archive below.',
                'Yaklaşan bir etkinlik duyurulmamıştır. Geçmiş sempozyumlar aşağıdaki Etkinlik Arşivinde yer almaktadır.'
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingOrOngoing.map((ev) => (
                <article
                  key={ev.id}
                  className="surface-featured-light rounded-2xl p-6 space-y-3"
                >
                  {ev.imageUrl && (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E3E6F0] bg-[#FAF9FE]">
                      <img
                        src={ev.imageUrl}
                        alt={ev.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className={ev.classification === 'ONGOING' ? 'text-[#C2410C] font-semibold' : 'text-[#5B35D5] font-semibold'}>
                      {ev.classification === 'ONGOING'
                        ? t('ONGOING', 'DEVAM EDİYOR')
                        : ev.classification === 'UPCOMING'
                          ? t('UPCOMING', 'YAKLAŞAN')
                          : ev.classification}
                    </span>
                    <span aria-hidden="true" className="text-[#4B556B]">·</span>
                    <span className="text-[#4B556B] tabular-nums">
                      {formatEventDateTime(ev.startDateTime, ev.timezone)}
                    </span>
                    <span aria-hidden="true" className="text-[#4B556B]">·</span>
                    <span className="text-[#5B35D5]">{ev.category}</span>
                    {ev.isDemoRecord && (
                      <>
                        <span aria-hidden="true" className="text-[#4B556B]">·</span>
                        <span className="text-[#C2410C]">
                          {t('Demonstration Template', 'Örnek Şablon')}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[#080F3D]">{ev.title}</h3>
                  <p className="text-sm text-[#4B556B] leading-relaxed">{ev.description}</p>
                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[#16234F]">
                    <span>{ev.location}</span>
                    {ev.registrationUrl && (
                      <a
                        href={ev.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#5B35D5] hover:text-[#080F3D] inline-flex items-center gap-1"
                      >
                        <span>
                          {ev.registrationUrl.includes('linkedin.com')
                            ? t('CLARISURGE LinkedIn Post', 'CLARISURGE LinkedIn Paylaşımı')
                            : t('Registration / Event Link', 'Kayıt / Etkinlik Bağlantısı')}
                        </span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}

          {sourceTab === 'Upcoming Events' && past.length > 0 && (
            <div className="space-y-3 pt-4">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#4B556B]">
                {t(`Events Archive (${past.length})`, `Etkinlik Arşivi (${past.length})`)}
              </h3>
              <div className="surface-editorial rounded-2xl divide-y divide-[#E3E6F0] px-6">
                {past.map((ev) => (
                  <div key={ev.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#080F3D]">{ev.title}</p>
                      <p className="text-xs text-[#4B556B]">{ev.summary}</p>
                    </div>
                    <div className="font-mono text-xs text-[#4B556B] shrink-0 tabular-nums">
                      {formatEventDateTime(ev.startDateTime, ev.timezone)} · {ev.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Priority 2: Active Announcements */}
      {showAnnouncementsSection && (
        <section aria-labelledby="hub-announcements-heading" className="space-y-4">
          <h2 id="hub-announcements-heading" className="font-display text-xl font-bold text-[#080F3D] border-b border-[#E3E6F0] pb-3">
            {t('Active Announcements', 'Aktif Duyurular')}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeAnnouncements.map((ann) => (
              <article key={ann.id} className="surface-editorial-interactive rounded-2xl p-6 space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-xs text-[#4B556B]">
                  <span className="text-[#5B35D5]">{localizeAnnouncementCategory(ann.category, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={ann.publishedAt} className="tabular-nums">
                    {formatPublicationDate(ann.publishedAt)}
                  </time>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#080F3D]">{ann.title}</h3>
                <p className="text-sm text-[#4B556B] leading-relaxed">{ann.summary}</p>
                {ann.actionRoute && (
                  <Link
                    to={ann.actionRoute}
                    className="inline-block pt-1 text-xs font-semibold text-[#080F3D] hover:text-[#5B35D5]"
                  >
                    {ann.actionLabel ?? t('View Details', 'Detayları Gör')} →
                  </Link>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Live Curator.io Embedded Social Feed */}
      {sourceTab === 'All Updates' && <CuratorSocialFeed />}

      {/* Priority 3: Segmented Social & External Updates Stream */}
      {showUpdatesFeed && (
        <section aria-labelledby="hub-news-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E3E6F0] pb-4">
            <div className="space-y-1">
              <h2 id="hub-news-heading" className="font-display text-xl font-bold text-[#080F3D]">
                {sourceTab === 'All Updates'
                  ? t('Updates & Social Media Dispatches', 'Güncellemeler ve Sosyal Medya Paylaşımları')
                  : tabLabel(sourceTab)}
              </h2>
              <p className="text-xs font-mono text-[#4B556B] tabular-nums">
                {t(
                  `Showing ${paginatedNews.length} of ${filteredNews.length} records in ${sourceTab}`,
                  `${tabLabel(sourceTab)} kategorisinde ${filteredNews.length} kayıttan ${paginatedNews.length} tanesi gösteriliyor`
                )}
              </p>
            </div>
          </div>

          {paginatedNews.length === 0 ? (
            <div className="surface-editorial rounded-2xl p-6 sm:p-8 space-y-2 text-sm text-[#4B556B]">
              {(sourceTab as string) === 'Instagram Updates' ? (
                <>
                  <p className="font-semibold text-[#080F3D]">
                    {t(
                      'No Instagram posts imported yet for @clarisurge.',
                      '@clarisurge için henüz içe aktarılmış Instagram gönderisi bulunmuyor.'
                    )}
                  </p>
                  <p>
                    {t(
                      'Official automatic synchronization requires Meta Instagram Graph API Business/Creator credentials (`INSTAGRAM_ACCESS_TOKEN` and `INSTAGRAM_USER_ID`), or posts can be imported individually by URL in the ',
                      'Resmî otomatik senkronizasyon için Meta Instagram Graph API Business/Creator kimlik bilgileri gereklidir veya gönderiler URL ile tek tek şuradan içe aktarılabilir: '
                    )}
                    <Link to="/admin" className="text-[#5B35D5] font-medium hover:underline">
                      {t('Administration Panel', 'Yönetim Paneli')}
                    </Link>
                    .
                  </p>
                </>
              ) : (
                <p>
                  {t(
                    'No updates found for this source category.',
                    'Bu kaynak kategorisi için güncelleme bulunamadı.'
                  )}
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {paginatedNews.map((item) => {
                const isLinkedIn =
                  item.sourcePlatform === 'linkedin' ||
                  Boolean(item.externalUrl && item.externalUrl.includes('linkedin.com'));
                const isInstagram =
                  item.sourcePlatform === 'instagram' ||
                  Boolean(item.externalUrl && item.externalUrl.includes('instagram.com'));

                return (
                  <article
                    key={item.id}
                    className="surface-editorial-interactive rounded-2xl p-5 sm:p-6"
                  >
                    <div
                      className={
                        item.imageUrl
                          ? 'grid grid-cols-1 md:grid-cols-12 gap-6 items-center'
                          : 'space-y-2.5'
                      }
                    >
                      {item.imageUrl && (
                        <div className="md:col-span-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E3E6F0] bg-[#F6F5FC]">
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}

                      <div className={item.imageUrl ? 'md:col-span-8 space-y-2.5' : 'space-y-2.5'}>
                        <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#4B556B]">
                          <time dateTime={item.publishedAt} className="text-[#080F3D] font-medium tabular-nums">
                            {formatPublicationDate(item.publishedAt)}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span>{localizeNewsCategory(item.category, lang)}</span>
                          {item.sourceLabel && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className={isInstagram ? 'text-[#C2410C]' : 'text-[#5B35D5]'}>
                                {item.sourceLabel}
                              </span>
                            </>
                          )}
                          {item.syncStatus && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#4B556B]">
                                {item.syncStatus === 'verified-api'
                                  ? t('Live API', 'Canlı API')
                                  : item.syncStatus === 'manual-import'
                                    ? t('Imported Record', 'İçe Aktarılan Kayıt')
                                    : item.syncStatus === 'public-snapshot'
                                      ? t('Archived Social Snapshot', 'Arşivlenmiş Sosyal Paylaşım')
                                      : t('Editorial Record', 'Editoryal Kayıt')}
                              </span>
                            </>
                          )}
                        </div>

                        <h3 className="font-display text-lg sm:text-xl font-semibold text-[#080F3D] leading-snug">
                          {item.title}
                        </h3>

                        <p className="text-sm text-[#4B556B] leading-relaxed max-w-3xl">
                          {item.summary}
                        </p>

                        <div className="pt-1 flex flex-wrap items-center gap-4">
                          {item.internalRoute && (
                            <Link
                              to={item.internalRoute}
                              className="inline-block text-xs font-semibold text-[#5B35D5] hover:text-[#080F3D]"
                            >
                              {t('Read more →', 'Devamını Oku →')}
                            </Link>
                          )}
                          {(item.sourceUrl || item.externalUrl) && (
                            <a
                              href={item.sourceUrl || item.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B35D5] hover:text-[#C2410C] transition-colors"
                            >
                              {isLinkedIn && <LinkedInIcon className="h-3.5 w-3.5" />}
                              {isInstagram && <InstagramIcon className="h-3.5 w-3.5 text-[#C2410C]" />}
                              <span>
                                {isLinkedIn
                                  ? t('View LinkedIn Post', 'LinkedIn Paylaşımını Gör')
                                  : isInstagram
                                    ? t('View Instagram Post', 'Instagram Paylaşımını Gör')
                                    : t('View Source Record', 'Kaynak Kaydı Gör')}
                              </span>
                              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {visibleCount < filteredNews.length && (
                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + PAGE_STEP)}
                    className="btn-secondary-luxury px-6 py-2.5 text-xs font-semibold rounded-lg"
                  >
                    {t(
                      `Load more updates (${filteredNews.length - visibleCount} remaining)`,
                      `Daha fazla güncelleme yükle (${filteredNews.length - visibleCount} kaldı)`
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Events Archive under All Updates */}
          {sourceTab === 'All Updates' && past.length > 0 && (
            <div className="space-y-3 pt-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-[#4B556B]">
                {t(`Events Archive (${past.length})`, `Etkinlik Arşivi (${past.length})`)}
              </h3>
              <div className="surface-editorial rounded-2xl divide-y divide-[#E3E6F0] px-6">
                {past.map((ev) => (
                  <div key={ev.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <p className="font-display text-sm font-semibold text-[#080F3D]">{ev.title}</p>
                      <p className="text-xs text-[#4B556B]">{ev.summary}</p>
                    </div>
                    <div className="font-mono text-xs text-[#4B556B] shrink-0 tabular-nums">
                      {formatEventDateTime(ev.startDateTime, ev.timezone)} · {ev.location}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Priority 4: YouTube Academic Lectures & Laboratory Recordings */}
      {showYouTubeSection && (
        <section aria-labelledby="hub-youtube-heading" className="space-y-6">
          <div className="border-b border-[#E3E6F0] pb-3">
            <h2 id="hub-youtube-heading" className="font-display text-xl font-bold text-[#080F3D]">
              {t(
                'YouTube Academic Lectures & Laboratory Recordings',
                'YouTube Akademik Dersler ve Laboratuvar Kayıtları'
              )}
            </h2>
            <p className="text-sm text-[#4B556B] mt-1">
              {t(
                'Pinned Main Featured Documentary (Yurda Dönüş 6. Bölüm — TRT 1), research talks, seminars, and supplementary publication visualizations.',
                'Sabitlenmiş Ana Belgesel (Yurda Dönüş 6. Bölüm — TRT 1), araştırma konuşmaları, seminerler ve yayın görselleştirmeleri.'
              )}
            </p>
          </div>

          <YouTubeAcademicGallery
            videosOverride={youtubeVideos}
            featuredVideoIdOverride={featuredVideoId}
          />
        </section>
      )}
    </div>
  );
};
