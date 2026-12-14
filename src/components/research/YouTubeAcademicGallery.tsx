import React, {useEffect, useState} from 'react';
import {ExternalLink, Film, Play, Video} from 'lucide-react';
import {YouTubeVideo} from '../../types/content';
import {formatYouTubePublishedDate} from '../../utils/dateSorting';
import {localizeVideoCategory, useLanguage} from '../../context/LanguageContext';

interface YouTubeAcademicGalleryProps {
  limit?: number;
  defaultCategory?: string;
  videosOverride?: YouTubeVideo[];
  featuredVideoIdOverride?: string;
}

const CATEGORIES = ['All', 'Academic Lecture', 'Lab Research', 'Media & ERC', 'Technical Visualization'] as const;

export const YouTubeAcademicGallery: React.FC<YouTubeAcademicGalleryProps> = ({
  limit,
  defaultCategory = 'All',
  videosOverride,
  featuredVideoIdOverride,
}) => {
  const [videos, setVideos] = useState<YouTubeVideo[]>(videosOverride ?? []);
  const [featuredVideoId, setFeaturedVideoId] = useState<string>(featuredVideoIdOverride || 'YTMEY64K1UQ');
  const [loading, setLoading] = useState(!videosOverride || videosOverride.length === 0);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideo | null>(null);
  const {lang, t} = useLanguage();

  useEffect(() => {
    if (videosOverride && videosOverride.length > 0) {
      const pinnedId = featuredVideoIdOverride || videosOverride.find((v) => v.isFeatured)?.id || 'YTMEY64K1UQ';
      setVideos(videosOverride);
      setFeaturedVideoId(pinnedId);
      setActiveVideo((prev) => {
        if (prev && videosOverride.some((v) => v.id === prev.id)) {
          return videosOverride.find((v) => v.id === prev.id) ?? prev;
        }
        return videosOverride.find((v) => v.id === pinnedId) ?? videosOverride[0] ?? null;
      });
      setLoading(false);
      return;
    }

    let cancelled = false;
    async function load() {
      try {
        setLoading(true);
        const res = await fetch('/api/youtube');
        if (!res.ok) throw new Error('Unable to load YouTube academic index.');
        const data = (await res.json()) as {
          featuredVideoId?: string;
          featuredVideo?: YouTubeVideo | null;
          videos: YouTubeVideo[];
        };
        if (!cancelled) {
          const list = data.videos ?? [];
          const pinnedId = data.featuredVideoId || 'YTMEY64K1UQ';
          setVideos(list);
          setFeaturedVideoId(pinnedId);
          setActiveVideo(
            data.featuredVideo ||
              list.find((v) => v.id === pinnedId) ||
              list.find((v) => v.isFeatured) ||
              list[0] ||
              null
          );
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load video feed.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [videosOverride, featuredVideoIdOverride]);

  const filtered =
    selectedCategory === 'All'
      ? videos
      : videos.filter((v) => v.category === selectedCategory);

  const visibleVideos = limit ? filtered.slice(0, limit) : filtered;

  if (loading) {
    return (
      <div className="surface-glass rounded-2xl p-6 text-sm text-[#4B556B]">
        {t(
          'Loading verified YouTube lectures and laboratory recordings...',
          'Doğrulanmış YouTube dersleri ve laboratuvar kayıtları yükleniyor...'
        )}
      </div>
    );
  }

  if (error || videos.length === 0) {
    return (
      <div className="surface-glass rounded-2xl p-6 text-sm text-[#4B556B]">
        {error ?? t('No academic video records available at this time.', 'Şu anda akademik video kaydı bulunmamaktadır.')}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Filter Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 surface-glass rounded-xl">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#080F3D] via-[#4A2EB6] to-[#6D4AE8] text-white shadow-sm'
                  : 'text-[#4B556B] hover:text-[#080F3D]'
              }`}
            >
              {localizeVideoCategory(cat, lang)}
            </button>
          ))}
        </div>
        <span className="font-mono text-xs text-[#4B556B] tabular-nums">
          {t(`${filtered.length} verified recordings`, `${filtered.length} doğrulanmış kayıt`)}
        </span>
      </div>

      {/* Pinned / Active Embedded Player */}
      {activeVideo && (
        <div className="surface-glass rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 bg-[#080F3D] aspect-video">
            <iframe
              key={activeVideo.id}
              src={`${activeVideo.embedUrl}?rel=0`}
              title={activeVideo.title}
              loading="lazy"
              className="w-full h-full border-0"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="lg:col-span-5 p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5B35D5]">
                {activeVideo.id === featuredVideoId && (
                  <>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#5B35D5]">
                      <Film className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t('Main Featured Documentary', 'Ana Öne Çıkan Belgesel')}</span>
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{activeVideo.channel}</span>
                <span aria-hidden="true">·</span>
                <time dateTime={activeVideo.publishedAt ?? undefined} className="tabular-nums text-[#C2410C]">
                  {formatYouTubePublishedDate(activeVideo.publishedAt)}
                </time>
                {activeVideo.isPremiere && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#4B556B]">{t('Premiere', 'İlk Gösterim')}</span>
                  </>
                )}
              </div>
              <h3 className="font-display text-lg font-semibold text-[#080F3D] leading-snug">
                {activeVideo.title}
              </h3>
              <p className="text-sm text-[#4B556B] leading-relaxed">
                {activeVideo.summary}
              </p>
            </div>
            <div className="pt-4 border-t border-[#E3E6F0] flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-[#4B556B]">
                {localizeVideoCategory(activeVideo.category, lang)}
              </span>
              <a
                href={activeVideo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5B35D5] hover:text-[#080F3D] transition-colors whitespace-nowrap"
              >
                <span>{t('Open on YouTube', 'YouTube’da Aç')}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Video List Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleVideos.map((video) => {
          const isPlaying = activeVideo?.id === video.id;
          const isPinned = video.id === featuredVideoId;
          return (
            <button
              key={video.id}
              type="button"
              onClick={() => setActiveVideo(video)}
              className={`text-left surface-glass-interactive rounded-2xl overflow-hidden flex flex-col ${
                isPlaying ? 'border-[#6D4AE8] ring-1 ring-[#6D4AE8]/70' : ''
              }`}
            >
              <div className="relative aspect-video w-full bg-[#16234F] overflow-hidden">
                <img
                  src={video.thumbnailUrl}
                  alt={`${video.title} — ${video.channel}`}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080F3D]/70 via-transparent to-transparent flex items-end justify-between p-3">
                  <span className="font-mono text-[11px] text-white/95">
                    {video.channel}
                  </span>
                  <span className="inline-flex items-center justify-center h-8 w-8 rounded-full bg-white/95 text-[#080F3D] shadow-sm">
                    {isPlaying ? (
                      <Video className="h-4 w-4 text-[#5B35D5]" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4 ml-0.5 text-[#080F3D]" aria-hidden="true" />
                    )}
                  </span>
                </div>
              </div>
              <div className="p-4 space-y-1.5 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[11px] font-mono text-[#4B556B] tabular-nums">
                    {isPinned
                      ? t('Featured Documentary', 'Öne Çıkan Belgesel')
                      : localizeVideoCategory(video.category, lang)}{' '}
                    · {formatYouTubePublishedDate(video.publishedAt)}
                    {video.isPremiere ? ` · ${t('Premiere', 'İlk Gösterim')}` : ''}
                  </p>
                  <h4 className="font-display text-sm font-semibold text-[#080F3D] leading-snug mt-1">
                    {video.title}
                  </h4>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
