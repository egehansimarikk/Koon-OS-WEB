import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';

export interface LightboxSlide {
  src: string;
  caption: string;
}

interface ScreenshotLightboxProps {
  slides: LightboxSlide[];
  /** Index of the open slide, or null when closed. */
  index: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  labels: Translations['lightbox'];
}

/** Built on <dialog>, which handles focus, Escape and the inert background. */
export function ScreenshotLightbox({
  slides,
  index,
  onClose,
  onChangeIndex,
  labels,
}: ScreenshotLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isOpen = index !== null && slides.length > 0;
  const current = isOpen ? slides[Math.min(index, slides.length - 1)] : null;
  const hasMultiple = slides.length > 1;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !isOpen) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    dialog.showModal();
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      dialog.close();
    };
  }, [isOpen]);

  function step(offset: number) {
    if (index === null) return;
    onChangeIndex((index + offset + slides.length) % slides.length);
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={current?.caption}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={onClose}
      onKeyDown={(event) => {
        if (!hasMultiple) return;
        if (event.key === 'ArrowLeft') step(-1);
        if (event.key === 'ArrowRight') step(1);
      }}
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-scrim p-4 text-on-surface backdrop:bg-transparent sm:p-8"
    >
      {current && (
        <div className="flex h-full flex-col items-center justify-center gap-4">
          <img
            key={current.src}
            src={current.src}
            alt={current.caption}
            width={1920}
            height={1080}
            className="animate-swap h-auto max-h-[calc(100dvh-9rem)] w-auto max-w-full rounded-inner object-contain"
          />
          <div
            className="flex w-full max-w-3xl items-center justify-center gap-2 sm:gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            {hasMultiple && (
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label={labels.previous}
                title={labels.previous}
                className="btn btn-tonal size-12 shrink-0 p-0"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
            )}
            <p className="min-w-0 flex-1 text-center text-sm text-on-surface-variant sm:flex-initial sm:text-base">
              {current.caption}
            </p>
            {hasMultiple && (
              <button
                type="button"
                onClick={() => step(1)}
                aria-label={labels.next}
                title={labels.next}
                className="btn btn-tonal size-12 shrink-0 p-0"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={labels.close}
              title={labels.close}
              className="btn btn-tonal size-12 shrink-0 p-0"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
