import React from 'react';
import {useLanguage} from '../../context/LanguageContext';

export const LabGroupHero: React.FC = () => {
  const {t} = useLanguage();

  return (
    <figure className="group relative w-full aspect-[4/3] sm:aspect-[16/10] rounded-2xl overflow-hidden border border-[#E3E6F0]/90 bg-[#080F3D] shadow-[0_24px_56px_-26px_rgba(8,15,61,0.38)] lab-hero-enter">
      {/* Authentic Laboratory Group Photograph */}
      <img
        src="/assets/aistudio/IMG_4705_fcaec8d9.jpg"
        alt={t(
          'Tozburun Lab (T-LAB) research team in the biophotonics and optical imaging laboratory at İBG',
          'Tozburun Lab (T-LAB) araştırma ekibi, İBG biyofotonik ve optik görüntüleme laboratuvarında'
        )}
        loading="eager"
        decoding="async"
        className="w-full h-full object-cover object-[50%_74%] transition-transform duration-700 ease-out group-hover:scale-[1.015] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />

      {/* Dark Translucent Lower-Third Gradient Inside Frame */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none lab-hero-gradient"
      />

      {/* Subtle Lower-Right Semi-Transparent Optical Wavefront Motif */}
      <svg
        aria-hidden="true"
        viewBox="0 0 420 180"
        fill="none"
        className="hidden sm:block absolute bottom-0 right-0 w-[44%] max-w-[380px] h-auto pointer-events-none lab-hero-wave"
      >
        <defs>
          <linearGradient id="tlabWaveCyanViolet" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#18C8ED" stopOpacity="0" />
            <stop offset="52%" stopColor="#18C8ED" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#A294F5" stopOpacity="0.62" />
          </linearGradient>
          <linearGradient id="tlabWaveElectricBlue" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#16234F" stopOpacity="0" />
            <stop offset="48%" stopColor="#3B82F6" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.52" />
          </linearGradient>
        </defs>
        <path
          d="M 40 165 C 145 152, 225 112, 420 64"
          stroke="url(#tlabWaveCyanViolet)"
          strokeWidth="1.25"
        />
        <path
          d="M 75 174 C 175 158, 255 124, 420 88"
          stroke="url(#tlabWaveElectricBlue)"
          strokeWidth="1.15"
        />
        <path
          d="M 120 179 C 210 164, 290 138, 420 114"
          stroke="url(#tlabWaveCyanViolet)"
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <path
          d="M 165 180 C 245 168, 320 150, 420 136"
          stroke="url(#tlabWaveElectricBlue)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
      </svg>

      {/* Editorial Lower-Left Typography Block Inside Frame */}
      <figcaption className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-8 lg:p-10 flex flex-col gap-2 sm:gap-2.5">
        <h2 className="font-display text-[clamp(1.75rem,4.4vw,3.85rem)] font-bold tracking-tight leading-none text-white">
          TOZBURUN LAB
        </h2>

        <p className="font-sans text-xs sm:text-sm md:text-[15px] font-normal tracking-wide text-slate-200/90 flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{t('Biophotonics', 'Biyofotonik')}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#A294F5]" />
          <span>{t('Optical Imaging', 'Optik Görüntüleme')}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#A294F5]" />
          <span>{t('Computational Innovation', 'Hesaplamalı İnovasyon')}</span>
        </p>
      </figcaption>
    </figure>
  );
};
