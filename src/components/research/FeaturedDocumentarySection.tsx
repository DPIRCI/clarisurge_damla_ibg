import React, {useEffect, useState} from 'react';
import {ExternalLink, Film, Play} from 'lucide-react';
import {YouTubeIcon} from '../layout/SocialIcons';
import {YouTubeVideo} from '../../types/content';
import {formatYouTubePublishedDate} from '../../utils/dateSorting';
import {useLanguage} from '../../context/LanguageContext';

const DEFAULT_DOCUMENTARY: YouTubeVideo = {
  id: 'YTMEY64K1UQ',
  title: 'Yurda Dönüş 6. Bölüm',
  channel: 'TRT 1',
  category: 'Media & ERC',
  publishedAt: '2025-11-09T04:01:05-08:00',
  uploadDate: '2025-11-09T04:01:05-08:00',
  isFeatured: true,
  summary:
    'National documentary broadcast profiling Prof. Dr. Serhat Tozburun’s scientific journey from Harvard Medical School and the Wellman Center for Photomedicine back to Türkiye to establish Tozburun Biophotonics & Optical Imaging Laboratory (T-LAB) at İzmir Biomedicine and Genome Center (İBG).',
  url: 'https://www.youtube.com/watch?v=YTMEY64K1UQ',
  embedUrl: 'https://www.youtube.com/embed/YTMEY64K1UQ',
  thumbnailUrl: 'https://i.ytimg.com/vi/YTMEY64K1UQ/hqdefault.jpg',
  verified: true,
};

interface FeaturedDocumentarySectionProps {
  video?: YouTubeVideo | null;
}

export const FeaturedDocumentarySection: React.FC<FeaturedDocumentarySectionProps> = ({video: propVideo}) => {
  const [embedUnavailable, setEmbedUnavailable] = useState(false);
  const [fetchedVideo, setFetchedVideo] = useState<YouTubeVideo | null>(null);
  const {t} = useLanguage();

  useEffect(() => {
    if (propVideo) return;
    let cancelled = false;
    fetch('/api/youtube')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: {featuredVideo?: YouTubeVideo | null; videos?: YouTubeVideo[]} | null) => {
        if (!cancelled && data) {
          const picked =
            data.featuredVideo ||
            data.videos?.find((v) => v.isFeatured) ||
            data.videos?.find((v) => v.id === 'YTMEY64K1UQ') ||
            null;
          if (picked) setFetchedVideo(picked);
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [propVideo]);

  const activeDoc = propVideo || fetchedVideo || DEFAULT_DOCUMENTARY;
  const formattedDate = formatYouTubePublishedDate(activeDoc.publishedAt);
  const embedSrc = `${activeDoc.embedUrl}?rel=0`;

  const displaySummary =
    activeDoc.id === 'YTMEY64K1UQ'
      ? t(
          DEFAULT_DOCUMENTARY.summary,
          'Prof. Dr. Serhat Tozburun’un Harvard Medical School / Wellman Center for Photomedicine’deki araştırmalarının ardından Türkiye’ye dönüşünü ve İzmir Biyotıp ve Genom Merkezi (İBG) bünyesinde Tozburun Biyofotonik ve Optik Görüntüleme Laboratuvarı’nı (T-LAB) kuruluşunu anlatan TRT 1 belgesel bölümü.'
        )
      : activeDoc.summary;

  return (
    <div className="surface-glass rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
      <div className="lg:col-span-7 bg-[#080F3D] aspect-video relative">
        {!embedUnavailable ? (
          <iframe
            key={activeDoc.id}
            src={embedSrc}
            title={`${activeDoc.title} — ${activeDoc.channel}`}
            loading="lazy"
            className="w-full h-full border-0"
            allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            onError={() => setEmbedUnavailable(true)}
          />
        ) : (
          <div className="relative w-full h-full">
            <img
              src={activeDoc.thumbnailUrl}
              alt={`${activeDoc.title} — ${activeDoc.channel}`}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-[#080F3D]/70 flex flex-col items-center justify-center p-6 text-center gap-3">
              <p className="text-sm text-white font-medium">
                {t(
                  'Embedded video player unavailable in this browser session.',
                  'Bu tarayıcı oturumunda gömülü video oynatıcı kullanılamıyor.'
                )}
              </p>
              <a
                href={activeDoc.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-clarisurge-luxury inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t('Watch on YouTube', 'YouTube’da İzle')}</span>
              </a>
            </div>
          </div>
        )}
      </div>

      <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-5 bg-white/85 backdrop-blur-sm">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#5B35D5]">
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Featured Documentary', 'Öne Çıkan Belgesel')}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#C2410C]">{activeDoc.channel}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={activeDoc.publishedAt ?? undefined} className="tabular-nums text-[#4B556B]">
              {formattedDate}
            </time>
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold text-[#080F3D] leading-snug">
            {activeDoc.title}
          </h3>

          <p className="text-sm text-[#4B556B] leading-relaxed">
            {displaySummary}
          </p>
        </div>

        <div className="pt-4 border-t border-[#E3E6F0] flex flex-wrap items-center justify-between gap-3">
          <a
            href={activeDoc.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-luxury inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg whitespace-nowrap"
          >
            <YouTubeIcon className="h-4 w-4" />
            <span>{t('Watch on YouTube', 'YouTube’da İzle')}</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
          </a>

          {!embedUnavailable && (
            <button
              type="button"
              onClick={() => setEmbedUnavailable(true)}
              className="text-xs font-mono text-[#4B556B] hover:text-[#5B35D5] transition-colors"
            >
              {t('Use thumbnail fallback', 'Küçük resim görünümüne geç')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
