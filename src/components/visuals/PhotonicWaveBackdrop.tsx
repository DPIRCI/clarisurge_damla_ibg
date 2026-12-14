import React from 'react';

export const PhotonicWaveBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle photonic purple & laser orange radial light diffusion */}
      <div className="animate-aurora-drift absolute -top-24 right-[8%] h-[360px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(249,115,22,0.12)_0%,rgba(162,148,245,0.08)_46%,transparent_72%)] blur-3xl" />
      <div className="animate-aurora-drift absolute top-28 left-[4%] h-[320px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(124,58,237,0.10)_0%,rgba(162,148,245,0.05)_50%,transparent_74%)] blur-3xl" />

      {/* Thin-line scientific wave optics, interference fringes & laser waist illustration */}
      <svg
        viewBox="0 0 1440 640"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <linearGradient id="auroraBeamPrimary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#6D4AE8" stopOpacity="0" />
            <stop offset="28%" stopColor="#7C3AED" stopOpacity="0.22" />
            <stop offset="65%" stopColor="#A294F5" stopOpacity="0.2" />
            <stop offset="88%" stopColor="#F97316" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="auroraBeamSecondary" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F97316" stopOpacity="0" />
            <stop offset="35%" stopColor="#F97316" stopOpacity="0.14" />
            <stop offset="72%" stopColor="#7C3AED" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#6D4AE8" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="diffractionHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#7C3AED" stopOpacity="0.16" />
            <stop offset="60%" stopColor="#F97316" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Subtle optical axis & coordinate ticks */}
        <line
          x1="0"
          y1="210"
          x2="1440"
          y2="210"
          stroke="#6D4AE8"
          strokeOpacity="0.08"
          strokeWidth="0.75"
          strokeDasharray="6 8"
        />

        {/* Concentric diffraction rings (top-right focal optics) */}
        <g transform="translate(1160 155)">
          <circle r="210" fill="url(#diffractionHalo)" />
          <circle r="54" fill="none" stroke="#7C3AED" strokeOpacity="0.14" strokeWidth="0.9" />
          <circle r="92" fill="none" stroke="#A294F5" strokeOpacity="0.16" strokeWidth="0.85" strokeDasharray="4 6" />
          <circle r="134" fill="none" stroke="#F97316" strokeOpacity="0.13" strokeWidth="0.85" />
          <circle r="180" fill="none" stroke="#6D4AE8" strokeOpacity="0.09" strokeWidth="0.75" strokeDasharray="2 8" />
          <circle r="230" fill="none" stroke="#F97316" strokeOpacity="0.07" strokeWidth="0.75" />
        </g>

        {/* Gaussian laser beam waist envelope */}
        <path
          d="M -40 165 Q 520 205 920 210 T 1480 170"
          fill="none"
          stroke="url(#auroraBeamPrimary)"
          strokeWidth="1.25"
        />
        <path
          d="M -40 255 Q 520 215 920 210 T 1480 250"
          fill="none"
          stroke="url(#auroraBeamPrimary)"
          strokeWidth="1.25"
        />

        {/* Harmonic optical interference wave propagation */}
        <path
          d="M 0 210 C 160 148, 300 272, 460 210 C 620 148, 760 272, 920 210 C 1080 148, 1240 272, 1440 210"
          fill="none"
          stroke="url(#auroraBeamPrimary)"
          strokeWidth="1.35"
        />
        <path
          d="M 0 210 C 180 264, 340 156, 520 210 C 700 264, 860 156, 1040 210 C 1220 264, 1340 176, 1440 210"
          fill="none"
          stroke="url(#auroraBeamSecondary)"
          strokeWidth="1.15"
        />

        {/* Thin-line wavefront arcs propagating along optical axis */}
        <g className="animate-wavefront" opacity="0.55">
          {[320, 360, 400, 440].map((x) => (
            <path
              key={x}
              d={`M ${x} 168 Q ${x + 14} 210 ${x} 252`}
              fill="none"
              stroke="#7C3AED"
              strokeOpacity="0.16"
              strokeWidth="0.9"
            />
          ))}
        </g>

        {/* Secondary fine holographic fringe curves across lower hero */}
        <path
          d="M 120 520 C 380 470, 620 560, 880 500 C 1100 450, 1280 520, 1440 480"
          fill="none"
          stroke="url(#auroraBeamSecondary)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
};
