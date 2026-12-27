import { useState } from 'react';
import { EDITION_DOWNLOADS, EDITION_SCREENSHOTS, type EditionId } from '../config/releases';
import type { Translations } from '../i18n/translations';
import { ScreenshotFrame } from './ScreenshotFrame';
import { ScreenshotLightbox } from './ScreenshotLightbox';
import { SegmentedTabs } from './SegmentedTabs';

interface EditionsShowcaseProps {
  t: Translations['editions'];
  lightboxCopy: Translations['lightbox'];
  selectedEdition: EditionId;
  onSelectEdition: (id: EditionId) => void;
  onJumpToDownload: () => void;
}

export function EditionsShowcase({
  t,
  lightboxCopy,
  selectedEdition,
  onSelectEdition,
  onJumpToDownload,
}: EditionsShowcaseProps) {
  const [shotIndex, setShotIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const copy = t.items[selectedEdition];
  const isEarly = !EDITION_DOWNLOADS.find((edition) => edition.id === selectedEdition)?.recommended;
  const shots = EDITION_SCREENSHOTS[selectedEdition];
  const activeShot = shots[shotIndex] ?? shots[0];

  function handleSelectEdition(id: EditionId) {
    setShotIndex(0);
    onSelectEdition(id);
  }

  return (
    <section id="editions" className="container-page pb-20 sm:pb-28">
      <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-[2.75rem] sm:leading-tight">
        {t.title}
      </h2>
      <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-on-surface-variant">
        {t.subtitle}
      </p>

      <div className="mt-8 max-w-3xl">
        <SegmentedTabs
          tabs={EDITION_DOWNLOADS.map(({ id }) => ({
            id,
            label: t.items[id].name,
            shortLabel: t.items[id].tabName,
          }))}
          value={selectedEdition}
          onChange={handleSelectEdition}
          label={t.title}
          idPrefix="editions"
        />
      </div>

      <div
        id="editions-panel"
        role="tabpanel"
        aria-labelledby={`editions-tab-${selectedEdition}`}
        className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-12"
      >
        {activeShot && (
          <div className="min-w-0 lg:col-span-8">
            <ScreenshotFrame
              key={activeShot.id}
              src={activeShot.src}
              alt={t.screenshots[activeShot.id].caption}
              onOpen={() => setLightboxIndex(shots.indexOf(activeShot))}
              openLabel={lightboxCopy.enlarge}
            />
            <p className="mt-3 text-[15px] text-on-surface-variant" aria-live="polite">
              {t.screenshots[activeShot.id].caption}
            </p>

            <div
              role="group"
              aria-label={t.screenshotsLabel}
              className="mt-4 grid grid-cols-4 gap-2 sm:gap-3"
            >
              {shots.map((shot, index) => {
                const active = shot.id === activeShot.id;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setShotIndex(index)}
                    className={`min-w-0 rounded-[18px] p-1.5 text-left transition-colors duration-140 ${
                      active
                        ? 'bg-secondary-container text-on-secondary-container'
                        : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
                    }`}
                  >
                    <img
                      src={shot.src}
                      alt=""
                      width={1920}
                      height={1080}
                      loading="lazy"
                      decoding="async"
                      className="aspect-video h-auto w-full rounded-xl object-cover"
                    />
                    <span className="block pt-1.5 pb-0.5 text-[11px] min-[375px]:px-1 min-[375px]:text-xs leading-tight font-semibold sm:text-sm">
                      {t.screenshots[shot.id].label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div
          key={selectedEdition}
          className={`animate-swap ${
            activeShot
              ? 'lg:col-span-4'
              : 'grid gap-x-12 rounded-card bg-surface-container-low p-6 sm:p-10 lg:col-span-12 lg:grid-cols-2'
          }`}
        >
          <div>
            <h3 className="text-2xl font-bold tracking-[-0.01em]">{copy.name}</h3>
            {isEarly && (
              <p className="mt-2 inline-flex min-h-7 items-center rounded-full bg-surface-container-high px-3 text-[13px] font-medium text-on-surface-variant">
                {t.earlyTag}
              </p>
            )}
            <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-on-surface-variant">
              {copy.description}
            </p>
            {!activeShot && (
              <p className="mt-3 text-[15px] text-on-surface-variant">{t.noScreenshots}</p>
            )}
          </div>
          <div className={activeShot ? 'mt-5' : 'mt-5 lg:mt-0'}>
            <ul className="divide-y divide-outline-variant border-y border-outline-variant">
              {copy.highlights.map((item) => (
                <li key={item} className="py-3 text-[15px] leading-snug">
                  {item}
                </li>
              ))}
            </ul>
            <button type="button" onClick={onJumpToDownload} className="btn btn-tonal mt-6">
              {t.downloadCta.replace('{edition}', copy.shortName)}
            </button>
          </div>
        </div>
      </div>

      <ScreenshotLightbox
        slides={shots.map((shot) => ({ src: shot.src, caption: t.screenshots[shot.id].caption }))}
        index={lightboxIndex}
        onClose={() => {
          if (lightboxIndex !== null) setShotIndex(lightboxIndex);
          setLightboxIndex(null);
        }}
        onChangeIndex={setLightboxIndex}
        labels={lightboxCopy}
      />
    </section>
  );
}
