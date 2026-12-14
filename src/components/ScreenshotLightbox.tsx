import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

export interface LightboxSlide {
  src: string;
  caption: string;
}

interface ScreenshotLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  labels: Translations['lightbox'];
}

export function ScreenshotLightbox({
  slides,
  activeIndex,
  isOpen,
  onClose,
  onChangeIndex,
  labels,
}: ScreenshotLightboxProps) {
  const hasMultiple = slides.length > 1;
  const safeIndex = Math.max(0, Math.min(activeIndex, slides.length - 1));
  const current = slides[safeIndex];

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      } else if (hasMultiple && event.key === 'ArrowLeft') {
        onChangeIndex((safeIndex - 1 + slides.length) % slides.length);
      } else if (hasMultiple && event.key === 'ArrowRight') {
        onChangeIndex((safeIndex + 1) % slides.length);
      }
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, hasMultiple, safeIndex, slides.length, onClose, onChangeIndex]);

  if (!isOpen || !current) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={current.caption}
      onClick={onClose}
    >
      {/* Close Button */}
      <button
        type="button"
        onClick={onClose}
        aria-label={labels.close}
        title={labels.close}
        className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-zinc-200 transition-colors hover:bg-white/15 hover:text-white cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {/* Previous Arrow */}
      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((safeIndex - 1 + slides.length) % slides.length);
          }}
          aria-label={labels.previous}
          title={labels.previous}
          className="absolute left-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-zinc-200 transition-colors hover:bg-white/15 hover:text-white sm:left-6 cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {/* Image Container */}
      <div
        className="flex max-h-[90vh] max-w-[92vw] flex-col items-center gap-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#09090B] shadow-2xl">
          <img
            src={current.src}
            alt={current.caption}
            className="max-h-[82vh] w-auto max-w-[90vw] object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 rounded-full border border-white/10 bg-[#0D1117]/90 px-4 py-1.5 text-xs text-zinc-200 backdrop-blur-md">
          <span className="font-medium">{current.caption}</span>
          {hasMultiple && (
            <>
              <span className="h-3 w-px bg-white/15" />
              <span className="font-mono text-zinc-400">
                {safeIndex + 1} / {slides.length}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Next Arrow */}
      {hasMultiple && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onChangeIndex((safeIndex + 1) % slides.length);
          }}
          aria-label={labels.next}
          title={labels.next}
          className="absolute right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-zinc-900/80 text-zinc-200 transition-colors hover:bg-white/15 hover:text-white sm:right-6 cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
