import React from 'react';

interface IconProps {
  className?: string;
}

export const InstagramIcon: React.FC<IconProps> = ({className = 'h-4 w-4'}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export const LinkedInIcon: React.FC<IconProps> = ({className = 'h-4 w-4'}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

export const YouTubeIcon: React.FC<IconProps> = ({className = 'h-4 w-4'}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46A2.75 2.75 0 0 0 2.42 7.2 28.9 28.9 0 0 0 1.96 12a28.9 28.9 0 0 0 .46 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.9 28.9 0 0 0 22.04 12a28.9 28.9 0 0 0-.46-4.81zM9.95 15.05v-6.1L15.2 12l-5.25 3.05z" />
  </svg>
);

export const OrcidIcon: React.FC<IconProps> = ({className = 'h-4 w-4'}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm-3.65 4.4a.88.88 0 1 1-.88.88.88.88 0 0 1 .88-.88zm-.68 2.97h1.36v8.23H7.67zm3.57 0h3.18c3 0 4.63 2.13 4.63 4.12 0 2.16-1.7 4.11-4.65 4.11h-3.16zm1.36 1.24v5.75h1.76c2.42 0 3.28-1.84 3.28-2.88 0-1.66-1.08-2.87-3.28-2.87z" />
  </svg>
);

export const CordisEuIcon: React.FC<IconProps> = ({className = 'h-4 w-4'}) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <circle cx="12" cy="12" r="4.2" strokeDasharray="1.5 2.1" />
  </svg>
);

export const IbgIcon: React.FC<IconProps> = ({className = 'h-4 w-4'}) => (
  <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
    {/* Stylized 'i' dot & stem */}
    <path d="M2.2 2.4c0-.7 1.4-.7 1.4.2v1.3c0 .6-1.4.8-1.4.1V2.4z" fill="currentColor" />
    <path d="M2.2 7.1l1.4-1.2v7.7c0 .7-1.4.7-1.4 0V7.1z" fill="currentColor" />
    {/* Stylized 'B' */}
    <path
      d="M5.1 10.7V2.6h4.8c2.6 0 4.3 1.4 4.3 3.4 0 1.4-.9 2.5-2.3 3 1.8.6 3.1 2 3.1 4.1 0 2.6-2 4.5-4.8 4.8"
      stroke="currentColor"
      strokeWidth="1.85"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Stylized 'G' sweep */}
    <path
      d="M9.1 6.7c-2.6 1.5-4.1 4.1-4.1 7.2 0 4.3 3.4 7.7 7.8 7.7 4.4 0 7.7-3.2 7.8-7.4h-3.6"
      stroke="currentColor"
      strokeWidth="1.95"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Central DNA double-helix accent */}
    <path
      d="M9.3 9c.9 1.6.9 3.9 0 5.6M11.7 9.5c-.9 1.6-.9 3.8 0 5.4M9.4 10.6h2.1M9.6 12.1h1.8M9.4 13.6h2.1"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    {/* Star emblem */}
    <polygon
      points="19.6,5.2 20.2,6.9 22,6.9 20.5,8 21.1,9.7 19.6,8.7 18.1,9.7 18.7,8 17.2,6.9 19,6.9"
      fill="currentColor"
    />
  </svg>
);
