interface KoonLogoProps {
  size?: number;
  className?: string;
}

/** The Kōon mark in one colour, the way the shell tints it with the accent. */
export function KoonLogo({ size = 28, className = '' }: KoonLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      fill="currentColor"
      className={`shrink-0 text-primary ${className}`}
      aria-hidden="true"
    >
      <rect x="136" y="34" width="240" height="44" rx="22" />
      <circle cx="256" cy="300" r="170" fill="none" stroke="currentColor" strokeWidth="44" />
      <rect x="160" y="274" width="24" height="52" rx="12" />
      <rect x="202" y="241" width="24" height="118" rx="12" />
      <rect x="244" y="206" width="24" height="188" rx="12" />
      <rect x="286" y="241" width="24" height="118" rx="12" />
      <rect x="328" y="274" width="24" height="52" rx="12" />
    </svg>
  );
}
