interface ScreenshotFrameProps {
  src: string;
  alt: string;
  /** Opens the full-size view. Without it the frame is a plain image. */
  onOpen?: () => void;
  openLabel?: string;
  priority?: boolean;
  className?: string;
}

/** Rounded 16:9 frame. Every screenshot is 1920x1080, so nothing is cropped. */
export function ScreenshotFrame({
  src,
  alt,
  onOpen,
  openLabel,
  priority = false,
  className = '',
}: ScreenshotFrameProps) {
  const image = (
    <img
      src={src}
      alt={alt}
      width={1920}
      height={1080}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
      className={`block aspect-video h-auto w-full object-cover ${priority ? '' : 'animate-swap'}`}
    />
  );
  const frame = `block w-full overflow-hidden rounded-inner bg-surface-container sm:rounded-frame ${className}`;

  if (!onOpen) return <div className={frame}>{image}</div>;

  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={openLabel ? `${alt} ${openLabel}` : alt}
      title={openLabel}
      className={`${frame} cursor-zoom-in!`}
    >
      {image}
    </button>
  );
}
