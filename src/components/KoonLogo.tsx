import { useState } from 'react';

interface KoonLogoProps {
  size?: number;
  className?: string;
}

export function KoonLogo({ size = 28, className = '' }: KoonLogoProps) {
  const [imgError, setImgError] = useState(false);

  if (!imgError) {
    return (
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="Kōon OS"
        width={size}
        height={size}
        onError={() => setImgError(true)}
        className={`shrink-0 object-contain ${className}`}
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="koonLogoGrad" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
        <linearGradient id="koonLogoBg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#18181B" />
          <stop offset="100%" stopColor="#09090B" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#koonLogoBg)" />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="url(#koonLogoGrad)"
        strokeOpacity="0.45"
        strokeWidth="1.5"
      />
      <path
        d="M21 17V47M21 32L37 17M26 32L41 47"
        stroke="url(#koonLogoGrad)"
        strokeWidth="5.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="44" cy="20" r="3.4" fill="#10B981" />
    </svg>
  );
}
