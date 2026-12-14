import React from 'react';

export const TLAB_CREST_SRC = '/assets/aistudio/tlab-crest-transparent.png';
export const TLAB_WORDMARK_SRC = '/assets/aistudio/tlab-wordmark-transparent.png';
export const CLARISURGE_LOGO_SRC = '/assets/aistudio/clarisurge-logo-transparent.png';
export const LAB_BENCH_PHOTO_SRC = '/assets/aistudio/WhatsApp_Image_2026-11-16_at_20.03.32_888d2b37.jpeg';

interface TlabBrandMarkProps {
  variant?: 'header' | 'footer' | 'hero';
}

export const TlabBrandMark: React.FC<TlabBrandMarkProps> = ({variant = 'header'}) => {
  if (variant === 'footer') {
    return (
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 shrink-0 rounded bg-white p-1 border border-[#DDE4EF] flex items-center justify-center">
          <img
            src={TLAB_CREST_SRC}
            alt="Tozburun Lab (T-LAB) official optical crest"
            className="h-full w-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="flex flex-col">
          <span className="font-display text-base font-bold tracking-tight text-[#080F3D] whitespace-nowrap">
            TOZBURUN LAB
          </span>
          <span className="text-xs text-[#52607A] whitespace-nowrap">
            Biophotonics &amp; Optical Imaging
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5 shrink-0">
      <img
        src={TLAB_CREST_SRC}
        alt="T-LAB official optical crest"
        className="h-10 w-12 sm:h-11 sm:w-14 object-contain shrink-0"
        referrerPolicy="no-referrer"
      />
      <img
        src={TLAB_WORDMARK_SRC}
        alt="T-LAB"
        className="h-6 sm:h-7 w-auto object-contain shrink-0"
        referrerPolicy="no-referrer"
      />
    </div>
  );
};

interface ClariSurgeMarkProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const ClariSurgeMark: React.FC<ClariSurgeMarkProps> = ({size = 'md'}) => {
  const sizeClass =
    size === 'sm'
      ? 'h-20 w-auto'
      : size === 'xl'
        ? 'h-52 sm:h-64 w-auto'
        : size === 'lg'
          ? 'h-40 sm:h-48 w-auto'
          : 'h-28 w-auto';

  return (
    <img
      src={CLARISURGE_LOGO_SRC}
      alt="CLARISURGE ERC Project Logo"
      className={`${sizeClass} shrink-0 object-contain`}
      referrerPolicy="no-referrer"
    />
  );
};
