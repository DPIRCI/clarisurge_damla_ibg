import React, {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import {ArrowRight, ExternalLink, Radio} from 'lucide-react';
import {
  announcements as initialAnnouncements,
  labEvents as initialLabEvents,
  newsItems as initialNewsItems,
} from '../../data/newsAndEvents';
import {Announcement, LabEvent, NewsItem} from '../../types/content';
import {
  formatEventDateTime,
  formatPublicationDate,
  partitionAndSortEvents,
  sortAnnouncementsDescending,
  sortNewsDescending,
} from '../../utils/dateSorting';
import {
  localizeAnnouncement,
  localizeAnnouncementCategory,
  localizeEvent,
  localizeNewsCategory,
  useLanguage,
} from '../../context/LanguageContext';

export const NewsSidebar: React.FC = () => {
  const [liveNews, setLiveNews] = useState<NewsItem[]>(initialNewsItems);
  const [liveEvents, setLiveEvents] = useState<LabEvent[]>(initialLabEvents);
  const [liveAnnouncements, setLiveAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const {lang, t} = useLanguage();

  useEffect(() => {
    let cancelled = false;
    fetch('/api/news')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {items?: NewsItem[]; events?: LabEvent[]; announcements?: Announcement[]} | null) => {
        if (cancelled || !data) return;
        if (data.items && data.items.length > 0) setLiveNews(data.items);
        if (data.events) setLiveEvents(data.events);
        if (data.announcements) setLiveAnnouncements(data.announcements);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  const {upcomingOrOngoing} = partitionAndSortEvents(liveEvents);
  const activeAnnouncements = sortAnnouncementsDescending(liveAnnouncements);
  const latestNews = sortNewsDescending(liveNews).slice(0, 4);

  return (
    <aside
      aria-label={t('News and Announcements', 'Haberler ve Duyurular')}
      className="surface-featured-light rounded-2xl p-5 sm:p-6"
    >
      <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E3E6F0]">
        <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-[#080F3D]">
          {t('News & Announcements', 'Haberler ve Duyurular')}
        </h2>
        <Radio className="h-4 w-4 text-[#5B35D5] shrink-0" aria-hidden="true" />
      </div>

      {/* Priority 1: Upcoming & Ongoing Events */}
      <section className="py-5 border-b border-[#E3E6F0]" aria-labelledby="sidebar-upcoming-events">
        <h3
          id="sidebar-upcoming-events"
          className="font-mono text-[11px] uppercase tracking-wider text-[#C2410C] font-medium mb-3"
        >
          {t('Upcoming Events', 'Yaklaşan Etkinlikler')}
        </h3>
        {upcomingOrOngoing.length === 0 ? (
          <p className="text-sm text-[#4B556B] leading-relaxed">
            {t('No upcoming events announced.', 'Henüz ilan edilmiş yaklaşan etkinlik bulunmamaktadır.')}
          </p>
        ) : (
          <ul className="space-y-4">
            {upcomingOrOngoing.map((rawEvent) => {
              const event = localizeEvent(rawEvent, lang);
              const postLink = event.registrationUrl || event.sourcePostUrl;
              const statusLabel =
                event.classification === 'ONGOING'
                  ? t('ONGOING', 'DEVAM EDİYOR')
                  : t('UPCOMING', 'YAKLAŞAN');

              return (
                <li key={event.id} className="space-y-2">
                  {event.imageUrl && (
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E3E6F0] bg-[#F6F5FC]">
                      <img
                        src={event.imageUrl}
                        alt={event.title}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-[11px]">
                    <span className={event.classification === 'ONGOING' ? 'text-[#C2410C] font-semibold' : 'text-[#5B35D5] font-semibold'}>
                      {statusLabel}
                    </span>
                    <span aria-hidden="true" className="text-[#4B556B]">·</span>
                    <span className="text-[#4B556B] tabular-nums">
                      {formatEventDateTime(event.startDateTime, event.timezone)}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-[#080F3D] leading-snug">
                    {event.title}
                  </p>
                  <p className="text-xs text-[#52607A]">
                    {event.location} · {event.category}
                  </p>
                  {postLink && (
                    <a
                      href={postLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#5B35D5] hover:text-[#C2410C] transition-colors"
                    >
                      <span>{t('CLARISURGE LinkedIn Post', 'CLARISURGE LinkedIn Gönderisi')}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Priority 2: Active Announcements */}
      <section className="py-5 border-b border-[#E3E6F0]" aria-labelledby="sidebar-announcements">
        <h3
          id="sidebar-announcements"
          className="font-mono text-[11px] uppercase tracking-wider text-[#5B35D5] font-medium mb-3"
        >
          {t('Announcements', 'Duyurular')}
        </h3>
        <ul className="space-y-4">
          {activeAnnouncements.map((rawItem) => {
            const item = localizeAnnouncement(rawItem, lang);
            return (
              <li key={item.id} className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] font-mono text-[#4B556B]">
                  <span>{localizeAnnouncementCategory(item.category, lang)}</span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={item.publishedAt} className="tabular-nums">
                    {formatPublicationDate(item.publishedAt)}
                  </time>
                </div>
                <p className="text-sm font-semibold text-[#080F3D] leading-snug">
                  {item.title}
                </p>
                <p className="text-xs text-[#4B556B] leading-relaxed">
                  {item.summary}
                </p>
                {item.actionRoute && (
                  <Link
                    to={item.actionRoute}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#5B35D5] hover:text-[#C2410C] transition-colors pt-0.5"
                  >
                    <span>{item.actionLabel ?? t('Details', 'Ayrıntılar')}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {/* Priority 3: Latest Lab News */}
      <section className="pt-5" aria-labelledby="sidebar-latest-news">
        <h3
          id="sidebar-latest-news"
          className="font-mono text-[11px] uppercase tracking-wider text-[#4B556B] font-medium mb-3"
        >
          {t('Latest from the Lab', 'Laboratuvardan Son Gelişmeler')}
        </h3>
        <ul className="divide-y divide-[#E3E6F0]">
          {latestNews.map((news) => (
            <li key={news.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
              {news.imageUrl && (
                <img
                  src={news.imageUrl}
                  alt={news.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-lg object-cover border border-[#E3E6F0] shrink-0 bg-[#F6F5FC]"
                />
              )}
              <div className="space-y-1 min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono text-[#4B556B]">
                  <time dateTime={news.publishedAt} className="tabular-nums">
                    {formatPublicationDate(news.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">
                    {news.sourceLabel ?? localizeNewsCategory(news.category, lang)}
                  </span>
                </div>
                {news.internalRoute ? (
                  <Link
                    to={news.internalRoute}
                    className="block text-sm font-medium text-[#080F3D] hover:text-[#5B35D5] transition-colors leading-snug"
                  >
                    {news.title}
                  </Link>
                ) : (
                  <a
                    href={news.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-sm font-medium text-[#080F3D] hover:text-[#5B35D5] transition-colors leading-snug"
                  >
                    {news.title}
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-5 pt-4 border-t border-[#E3E6F0]">
          <Link
            to="/news"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#080F3D] hover:text-[#5B35D5] transition-colors"
          >
            <span>{t('View all news, events & talks', 'Tüm haber, etkinlik ve konuşmaları gör')}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </aside>
  );
};
