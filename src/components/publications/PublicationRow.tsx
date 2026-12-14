import React, {useState} from 'react';
import {Check, Copy, ExternalLink} from 'lucide-react';
import {Publication} from '../../types/content';
import {formatApaCitation, formatBibtexCitation} from '../../utils/citations';
import {localizePubType, useLanguage} from '../../context/LanguageContext';

interface PublicationRowProps {
  publication: Publication;
  areaTitle?: string;
}

export const PublicationRow: React.FC<PublicationRowProps> = ({publication, areaTitle}) => {
  const [copiedMode, setCopiedMode] = useState<'apa' | 'bib' | null>(null);
  const {lang, t} = useLanguage();

  const handleCopy = async (mode: 'apa' | 'bib') => {
    const text =
      mode === 'apa'
        ? formatApaCitation(publication)
        : formatBibtexCitation(publication);
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMode(mode);
      setTimeout(() => setCopiedMode(null), 2000);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  return (
    <article className="py-5 border-b border-[#E3E6F0] last:border-b-0 flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#4B556B]">
        <span className="text-[#080F3D] font-medium tabular-nums">
          {publication.year > 0 ? publication.year : t('Undated', 'Tarihsiz')}
        </span>
        <span aria-hidden="true">·</span>
        <span className={publication.type === 'Patent' ? 'text-[#C2410C] font-medium' : ''}>
          {localizePubType(publication.type, lang)}
        </span>
        {publication.venue && (
          <>
            <span aria-hidden="true">·</span>
            <span>{publication.venue}</span>
          </>
        )}
        {publication.openAccess && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-[#5B35D5]">{t('Open Access', 'Açık Erişim')}</span>
          </>
        )}
        {areaTitle && (
          <>
            <span aria-hidden="true">·</span>
            <span>{areaTitle}</span>
          </>
        )}
        {typeof publication.citations === 'number' && publication.citations > 0 && (
          <>
            <span aria-hidden="true">·</span>
            <span className="text-[#C2410C] tabular-nums">
              {t(`Cited by ${publication.citations}`, `${publication.citations} atıf`)}
            </span>
          </>
        )}
      </div>

      <h3 className="font-display text-base sm:text-lg font-semibold text-[#080F3D] leading-snug">
        <a
          href={publication.url || publication.scholarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#5B35D5] transition-colors"
        >
          {publication.title}
        </a>
      </h3>

      <p className="text-sm text-[#16234F] leading-relaxed">{publication.authors}</p>

      {publication.abstractNote && (
        <p className="text-xs sm:text-sm text-[#4B556B] leading-relaxed max-w-3xl">
          {publication.abstractNote}
        </p>
      )}

      <div className="pt-1 flex flex-wrap items-center gap-4 text-xs">
        <a
          href={publication.url || publication.scholarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-mono text-[#5B35D5] hover:text-[#080F3D] transition-colors"
        >
          <span>
            {publication.type === 'Patent'
              ? publication.doi
                ? `${t('Patent / Appl.:', 'Patent / Başvuru:')} ${publication.doi}`
                : t('Patent Record', 'Patent Kaydı')
              : publication.doi
                ? `DOI: ${publication.doi}`
                : t('Google Scholar Record', 'Google Scholar Kaydı')}
          </span>
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </a>

        {publication.scholarUrl && publication.doi && (
          <a
            href={publication.scholarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[#4B556B] hover:text-[#5B35D5] transition-colors"
          >
            <span>Scholar</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}

        <button
          type="button"
          onClick={() => handleCopy('apa')}
          className="inline-flex items-center gap-1.5 text-[#4B556B] hover:text-[#080F3D] transition-colors font-medium"
        >
          {copiedMode === 'apa' ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#5B35D5]" aria-hidden="true" />
              <span className="text-[#5B35D5]">{t('Citation copied', 'Atıf kopyalandı')}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('Copy Citation', 'Atıfı Kopyala')}</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => handleCopy('bib')}
          className="inline-flex items-center gap-1.5 text-[#4B556B] hover:text-[#080F3D] transition-colors font-medium"
        >
          {copiedMode === 'bib' ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#5B35D5]" aria-hidden="true" />
              <span className="text-[#5B35D5]">{t('BibTeX copied', 'BibTeX kopyalandı')}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t('Copy BibTeX', 'BibTeX Kopyala')}</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
