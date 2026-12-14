import React, {useEffect} from 'react';
import {ExternalLink} from 'lucide-react';
import {siteSettings} from '../../data/siteSettings';
import {InstagramIcon, LinkedInIcon} from '../layout/SocialIcons';
import {useLanguage} from '../../context/LanguageContext';

const CURATOR_SCRIPT_SRC = 'https://cdn.curator.io/published/686501da-1c7e-4e0e-8105-50e0e4581c55.js';
const CURATOR_FEED_ID = '686501da-1c7e-4e0e-8105-50e0e4581c55';

export const CuratorSocialFeed: React.FC = () => {
  const {t} = useLanguage();

  useEffect(() => {
    const existing = document.querySelector(`script[data-curator-feed="${CURATOR_FEED_ID}"]`);
    if (existing) {
      existing.remove();
    }

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.async = true;
    script.charset = 'UTF-8';
    script.src = CURATOR_SCRIPT_SRC;
    script.setAttribute('data-curator-feed', CURATOR_FEED_ID);
    document.body.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <section aria-labelledby="curator-social-heading" className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E3E6F0] pb-3">
        <div className="space-y-1">
          <p className="font-mono text-[11px] uppercase tracking-wider text-[#5B35D5]">
            {t('Live Social Feed · CLARISURGE & Tozburun Lab', 'Canlı Sosyal Medya Akışı · CLARISURGE & Tozburun Lab')}
          </p>
          <h2 id="curator-social-heading" className="font-display text-xl font-bold text-[#080F3D]">
            {t('Live Social Stream', 'Canlı Sosyal Medya Akışı')}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={siteSettings.linkedinClariSurgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-luxury inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono"
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-[#5B35D5]" />
            <span>LinkedIn</span>
            <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
          <a
            href={siteSettings.instagramClariSurgeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary-luxury inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-mono"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#C2410C]" />
            <span>@clarisurge</span>
            <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
          </a>
        </div>
      </div>

      <div className="surface-featured-light rounded-2xl p-4 sm:p-6">
        <div id="curator-feed-default-feed-layout">
          <a
            href="https://curator.io"
            target="_blank"
            rel="noopener noreferrer"
            className="crt-logo crt-tag text-xs font-mono text-[#4B556B]"
          >
            Powered by Curator.io
          </a>
        </div>
      </div>
    </section>
  );
};
