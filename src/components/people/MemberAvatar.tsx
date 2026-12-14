import React, {useState} from 'react';

interface MemberAvatarProps {
  name: string;
  imageUrl?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

function getInitials(name: string): string {
  const cleaned = name
    .replace(/^(prof\.|assoc\. prof\.|asst\. prof\.|dr\.)\s*/gi, '')
    .replace(/^(prof\.|assoc\. prof\.|asst\. prof\.|dr\.)\s*/gi, '')
    .trim();
  const parts = cleaned.split(/[\s-]+/).filter(Boolean);
  if (parts.length === 0) return 'TL';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const MemberAvatar: React.FC<MemberAvatarProps> = ({
  name,
  imageUrl,
  size = 'md',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);

  const initials = getInitials(name);
  const textSizeClass =
    size === 'sm' ? 'text-base' : size === 'lg' ? 'text-2xl' : 'text-xl';

  if (!imageUrl || failed) {
    return (
      <div
        className={`relative aspect-[4/5] overflow-hidden rounded-md border border-[#DDE4EF] bg-[#F6F8FC] flex flex-col items-center justify-center select-none ${className}`}
        aria-label={`${name} academic monogram`}
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full text-[#DDE4EF]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="avatar-grid" width="18" height="18" patternUnits="userSpaceOnUse">
              <path d="M 18 0 L 0 0 0 18" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#avatar-grid)" opacity="0.65" />
        </svg>
        <span className={`relative font-display font-bold tracking-tight text-[#080F3D] ${textSizeClass}`}>
          {initials}
        </span>
        {size !== 'sm' && (
          <span className="relative mt-1 font-mono text-[10px] uppercase tracking-wider text-[#0889A6]">
            T-LAB
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/5] overflow-hidden rounded-md border border-[#DDE4EF] bg-[#F6F8FC] ${className}`}
    >
      <img
        src={imageUrl}
        alt={name}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
};
