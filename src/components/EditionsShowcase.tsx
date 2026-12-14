import { useState } from 'react';
import {
  ArrowDownRight,
  Check,
  Cpu,
  LayoutGrid,
  Maximize2,
  Palette,
  Sparkles,
  Terminal,
  ZoomIn,
} from 'lucide-react';
import {
  EDITION_SCREENSHOTS,
  KDE_THEMES,
  type EditionId,
  type KdeThemeId,
} from '../config/releases';
import type { Translations } from '../i18n/translations';
import { ScreenshotLightbox, type LightboxSlide } from './ScreenshotLightbox';

interface EditionsShowcaseProps {
  t: Translations['editions'];
  lightboxCopy: Translations['lightbox'];
  selectedEdition: EditionId;
  onSelectEdition: (id: EditionId) => void;
  onJumpToDownload: (id: EditionId) => void;
}

const EDITION_ORDER: EditionId[] = ['kde', 'koon-shell', 'gnome', 'cosmic'];

export function EditionsShowcase({
  t,
  lightboxCopy,
  selectedEdition,
  onSelectEdition,
  onJumpToDownload,
}: EditionsShowcaseProps) {
  const [selectedKdeTheme, setSelectedKdeTheme] = useState<KdeThemeId>('koon-dark');
  const [loadedOptionalShots, setLoadedOptionalShots] = useState<
    Partial<Record<EditionId, boolean>>
  >({});
  const [failedKdeShots, setFailedKdeShots] = useState<
    Partial<Record<KdeThemeId, boolean>>
  >({});
  const [failedShellShot, setFailedShellShot] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const activeCopy = t.items[selectedEdition];
  const downloadLabel = t.downloadEditionCta.replace('{edition}', activeCopy.shortName);

  const activeKdeThemeIndex = Math.max(
    0,
    KDE_THEMES.findIndex((theme) => theme.id === selectedKdeTheme),
  );
  const activeKdeTheme = KDE_THEMES[activeKdeThemeIndex] ?? KDE_THEMES[0];
  const activeKdeSrc = `${import.meta.env.BASE_URL}${activeKdeTheme.screenshotPath}`;
  const isKdeShotReady = !failedKdeShots[activeKdeTheme.id];

  const shellScreenshotRelPath = EDITION_SCREENSHOTS['koon-shell'] ?? 'screenshots/koon-shell.png';
  const shellScreenshotSrc = `${import.meta.env.BASE_URL}${shellScreenshotRelPath}`;
  const shellCaption = 'Kōon Shell — Wayfire Wayland';
  const isShellShotReady = selectedEdition === 'koon-shell' && !failedShellShot;

  const optionalEditionSrc =
    selectedEdition === 'gnome' || selectedEdition === 'cosmic'
      ? `${import.meta.env.BASE_URL}screenshots/${selectedEdition}.png`
      : null;
  const isOptionalShotLoaded = Boolean(loadedOptionalShots[selectedEdition]);

  const kdeSlides: LightboxSlide[] = KDE_THEMES.map((theme) => ({
    src: `${import.meta.env.BASE_URL}${theme.screenshotPath}`,
    caption: `${t.items.kde.name} · ${t.kdeThemes[theme.id]}`,
  }));

  const currentSlides: LightboxSlide[] =
    selectedEdition === 'kde'
      ? kdeSlides
      : selectedEdition === 'koon-shell'
        ? [{ src: shellScreenshotSrc, caption: shellCaption }]
        : optionalEditionSrc
          ? [{ src: optionalEditionSrc, caption: activeCopy.name }]
          : [];

  function openLightboxAt(index: number) {
    setLightboxIndex(index);
    setLightboxOpen(true);
  }

  return (
    <section id="editions" className="relative overflow-x-clip border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-300 uppercase">
            <LayoutGrid className="h-3.5 w-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">{t.subtitle}</p>
        </div>

        {/* Interactive Edition Tabs */}
        <div
          className="mt-7 grid grid-cols-2 gap-2 sm:mt-8 sm:inline-flex sm:flex-wrap sm:gap-2.5 sm:rounded-2xl sm:border sm:border-white/10 sm:bg-white/[0.03] sm:p-1.5"
          role="tablist"
          aria-label="Kōon OS Desktop Editions"
        >
          {EDITION_ORDER.map((id) => {
            const item = t.items[id];
            const active = selectedEdition === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectEdition(id)}
                className={`flex min-h-[44px] min-w-0 items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-all cursor-pointer sm:min-h-0 sm:px-4 sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-indigo-500/25 to-cyan-500/20 text-white ring-1 ring-indigo-400/40 shadow-lg shadow-indigo-500/10'
                    : 'border border-white/10 bg-white/[0.02] text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100 sm:border-0 sm:bg-transparent'
                }`}
              >
                <span className="truncate">{item.name}</span>
                {id === 'kde' && (
                  <span className="hidden shrink-0 rounded-full bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] text-indigo-300 sm:inline-flex">
                    {t.recommendedTag}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Showcase Panel */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-5 sm:mt-8 sm:gap-6 lg:grid-cols-12">
          {/* Desktop Screenshot / Mockup Column */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0D1117]/90 shadow-2xl">
              {/* Mockup Header */}
              <div className="flex flex-col items-start gap-2.5 border-b border-white/10 bg-white/[0.02] px-3.5 py-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
                <span className="max-w-full truncate font-mono text-[11px] text-zinc-400 sm:text-xs">
                  {activeCopy.mockupLabel}
                </span>

                {selectedEdition === 'kde' ? (
                  <div
                    className="grid w-full grid-cols-2 gap-1.5 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-1"
                    role="tablist"
                    aria-label={t.kdeThemesLabel}
                  >
                    <Palette className="mr-1 hidden h-3.5 w-3.5 text-indigo-400 sm:inline" />
                    {KDE_THEMES.map((theme) => {
                      const active = selectedKdeTheme === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedKdeTheme(theme.id)}
                          className={`min-h-[36px] truncate rounded-lg px-2.5 py-1 text-center text-[11px] font-medium transition-all cursor-pointer sm:min-h-0 ${
                            active
                              ? 'bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-400/45'
                              : 'bg-white/[0.04] text-zinc-400 hover:bg-white/[0.08] hover:text-zinc-200'
                          }`}
                        >
                          {t.kdeThemes[theme.id]}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-cyan-300">
                    {activeCopy.ramFootprint}
                  </span>
                )}
              </div>

              {/* Dynamic Desktop Canvas */}
              <div className="relative min-h-[240px] flex-1 p-3.5 sm:min-h-[340px] sm:p-5">
                {selectedEdition === 'kde' && isKdeShotReady && (
                  <button
                    type="button"
                    onClick={() => openLightboxAt(activeKdeThemeIndex)}
                    title={lightboxCopy.clickToEnlarge}
                    className="group relative block h-full min-h-[220px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090B] text-left cursor-zoom-in sm:min-h-[300px]"
                    aria-label={`${t.items.kde.name} · ${t.kdeThemes[activeKdeTheme.id]} — ${lightboxCopy.clickToEnlarge}`}
                  >
                    <img
                      src={activeKdeSrc}
                      alt={`${t.items.kde.name} — ${t.kdeThemes[activeKdeTheme.id]}`}
                      onError={() =>
                        setFailedKdeShots((prev) => ({
                          ...prev,
                          [activeKdeTheme.id]: true,
                        }))
                      }
                      className="h-full max-h-[410px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-100 shadow-lg backdrop-blur-md transition-all group-hover:scale-105 group-hover:border-indigo-400/50 group-hover:text-indigo-200 sm:top-3 sm:right-3"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pt-10 pb-2.5 sm:px-4 sm:pt-12 sm:pb-3">
                      <span className="min-w-0 truncate font-mono text-[11px] font-medium text-zinc-100 sm:text-xs">
                        {t.kdeThemes[activeKdeTheme.id]}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10.5px] font-medium text-zinc-100 backdrop-blur-md transition-colors group-hover:border-indigo-400/50 group-hover:text-indigo-200 sm:gap-1.5 sm:text-[11px]">
                        <Maximize2 className="h-3 w-3 shrink-0" />
                        <span>{lightboxCopy.clickToEnlarge}</span>
                      </span>
                    </div>
                  </button>
                )}

                {selectedEdition === 'kde' && !isKdeShotReady && (
                  <div className="relative flex h-full min-h-[220px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#121629] via-[#0B0F1A] to-[#0D1C26] p-4 text-zinc-100 sm:min-h-[300px]">
                    <div className="text-xs font-semibold text-indigo-300">
                      {t.kdeThemes[activeKdeTheme.id]}
                    </div>
                    <div className="mx-auto w-[86%] max-w-md rounded-2xl border border-white/15 bg-white/[0.06] p-4 backdrop-blur-xl">
                      <div className="text-sm font-semibold text-white">KDE Plasma · Kvantum</div>
                      <div className="mt-1 text-xs text-zinc-400">{activeCopy.tagline}</div>
                    </div>
                    <div className="text-center font-mono text-[11px] text-zinc-500">
                      {activeCopy.mockupLabel}
                    </div>
                  </div>
                )}

                {selectedEdition === 'koon-shell' && isShellShotReady && (
                  <button
                    type="button"
                    onClick={() => openLightboxAt(0)}
                    title={lightboxCopy.clickToEnlarge}
                    className="group relative block h-full min-h-[220px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090B] text-left cursor-zoom-in sm:min-h-[300px]"
                    aria-label={`${shellCaption} — ${lightboxCopy.clickToEnlarge}`}
                  >
                    <img
                      src={shellScreenshotSrc}
                      alt={shellCaption}
                      onError={() => setFailedShellShot(true)}
                      className="h-full max-h-[410px] w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-100 shadow-lg backdrop-blur-md transition-all group-hover:scale-105 group-hover:border-cyan-400/50 group-hover:text-cyan-200 sm:top-3 sm:right-3"
                    >
                      <ZoomIn className="h-4 w-4" />
                    </span>
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pt-10 pb-2.5 sm:px-4 sm:pt-12 sm:pb-3">
                      <span className="min-w-0 truncate font-mono text-[11px] font-medium text-zinc-100 sm:text-xs">
                        {shellCaption}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10.5px] font-medium text-zinc-100 backdrop-blur-md transition-colors group-hover:border-cyan-400/50 group-hover:text-cyan-200 sm:gap-1.5 sm:text-[11px]">
                        <Maximize2 className="h-3 w-3 shrink-0" />
                        <span>{lightboxCopy.clickToEnlarge}</span>
                      </span>
                    </div>
                  </button>
                )}

                {((selectedEdition === 'koon-shell' && !isShellShotReady) ||
                  (selectedEdition !== 'kde' && selectedEdition !== 'koon-shell')) && (
                  <div className="relative h-full min-h-[240px] sm:min-h-[300px]">
                    {/* Automatic Screenshot Loader (renders cleanly only if screenshot exists) */}
                    {optionalEditionSrc && (
                      <button
                        type="button"
                        onClick={() => openLightboxAt(0)}
                        title={lightboxCopy.clickToEnlarge}
                        className={`group absolute inset-0 z-20 block h-full w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090B] text-left transition-opacity duration-300 cursor-zoom-in ${
                          isOptionalShotLoaded
                            ? 'opacity-100 pointer-events-auto'
                            : 'opacity-0 pointer-events-none'
                        }`}
                        aria-label={`${activeCopy.name} — ${lightboxCopy.clickToEnlarge}`}
                      >
                        <img
                          src={optionalEditionSrc}
                          alt={activeCopy.name}
                          onLoad={() =>
                            setLoadedOptionalShots((prev) => ({
                              ...prev,
                              [selectedEdition]: true,
                            }))
                          }
                          onError={() =>
                            setLoadedOptionalShots((prev) => ({
                              ...prev,
                              [selectedEdition]: false,
                            }))
                          }
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.015]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-100 shadow-lg backdrop-blur-md transition-all group-hover:scale-105 group-hover:border-cyan-400/50 group-hover:text-cyan-200 sm:top-3 sm:right-3"
                        >
                          <ZoomIn className="h-4 w-4" />
                        </span>
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pt-10 pb-2.5 sm:px-4 sm:pt-12 sm:pb-3">
                          <span className="min-w-0 truncate font-mono text-[11px] font-medium text-zinc-100 sm:text-xs">
                            {activeCopy.name}
                          </span>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10.5px] font-medium text-zinc-100 backdrop-blur-md sm:gap-1.5 sm:text-[11px]">
                            <Maximize2 className="h-3 w-3 shrink-0" />
                            <span>{lightboxCopy.clickToEnlarge}</span>
                          </span>
                        </div>
                      </button>
                    )}

                    {/* Stylized CSS/SVG Fallback Mockups */}
                    {selectedEdition === 'koon-shell' && (
                      <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-cyan-500/20 bg-[#07090E] p-3">
                        <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[10px]">
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-cyan-500/25 px-2 py-0.5 text-cyan-200 ring-1 ring-cyan-400/40">
                              1
                            </span>
                            <span className="rounded bg-white/5 px-2 py-0.5 text-zinc-500">2</span>
                            <span className="rounded bg-white/5 px-2 py-0.5 text-zinc-500">3</span>
                          </div>
                          <span className="text-zinc-300">koon-shell · Wayfire</span>
                          <span className="text-emerald-300">greetd</span>
                        </div>

                        <div className="my-3 grid flex-1 grid-cols-12 gap-2.5">
                          <div className="col-span-7 flex flex-col justify-between rounded-lg border border-cyan-400/40 bg-[#0D131D] p-3 font-mono text-[10.5px]">
                            <div>
                              <div className="mb-2 flex items-center gap-1.5 text-cyan-300">
                                <Terminal className="h-3.5 w-3.5" />
                                <span>kitty — koon-shell (Rust)</span>
                              </div>
                              <div className="space-y-1 text-zinc-400">
                                <div>
                                  <span className="text-indigo-400">compositor:</span>{' '}
                                  <span className="text-emerald-300">Wayfire (Wayland)</span>
                                </div>
                                <div>
                                  <span className="text-indigo-400">files:</span>{' '}
                                  <span className="text-zinc-200">Nautilus + Kōon Browser</span>
                                </div>
                                <div>
                                  <span className="text-indigo-400">login:</span>{' '}
                                  <span className="text-cyan-300">greetd kiosk greeter</span>
                                </div>
                              </div>
                            </div>
                            <div className="text-[9.5px] text-cyan-300/80">
                              ZERO KDE / GNOME BLOAT
                            </div>
                          </div>

                          <div className="col-span-5 flex flex-col gap-2.5">
                            <div className="flex-1 rounded-lg border border-white/10 bg-[#0D1117] p-2.5 font-mono text-[10px]">
                              <div className="text-emerald-300">koon-apps Suite</div>
                              <div className="mt-1.5 flex flex-wrap gap-1 text-[9px] text-zinc-300">
                                <span className="rounded bg-white/5 px-1.5 py-0.5">Hub</span>
                                <span className="rounded bg-white/5 px-1.5 py-0.5">Performance</span>
                                <span className="rounded bg-white/5 px-1.5 py-0.5">Audio</span>
                                <span className="rounded bg-white/5 px-1.5 py-0.5">Capture</span>
                                <span className="rounded bg-white/5 px-1.5 py-0.5">Clipboard</span>
                                <span className="rounded bg-white/5 px-1.5 py-0.5">Wallpapers</span>
                              </div>
                            </div>
                            <div className="flex-1 rounded-lg border border-white/10 bg-[#0D1117] p-2.5 font-mono text-[10px]">
                              <div className="text-cyan-300">koon-hub --watch-errors</div>
                              <div className="mt-1 text-[9.5px] text-zinc-400">
                                Background Health Active
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {selectedEdition === 'gnome' && (
                      <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-gradient-to-b from-[#131922] to-[#0B0E14]">
                        <div className="flex h-7 items-center justify-between bg-black/65 px-3 text-[10px] text-zinc-200">
                          <span className="rounded-full bg-white/15 px-2 py-0.5 font-medium">
                            Activities
                          </span>
                          <span className="font-medium">Dec 11 · 15:02</span>
                          <span className="text-emerald-300">Wayland</span>
                        </div>

                        <div className="mx-auto my-auto grid w-[88%] grid-cols-2 gap-3.5 p-3">
                          <div className="rounded-2xl border border-emerald-400/35 bg-[#1B222C] p-3.5 shadow-xl">
                            <div className="flex items-center justify-between text-[10px] text-zinc-400">
                              <span>Workspace 1</span>
                              <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            </div>
                            <div className="mt-3 rounded-xl border border-white/10 bg-[#12171E] p-3">
                              <div className="text-xs font-semibold text-white">GNOME Software</div>
                              <div className="mt-1 text-[10px] text-zinc-400">
                                Flatpak + Atomic Updates
                              </div>
                            </div>
                          </div>
                          <div className="rounded-2xl border border-white/10 bg-[#161C24] p-3.5 opacity-85">
                            <div className="text-[10px] text-zinc-400">Workspace 2</div>
                            <div className="mt-3 rounded-xl border border-white/10 bg-[#10141A] p-3">
                              <div className="text-xs font-semibold text-zinc-200">Text Editor</div>
                              <div className="mt-1 text-[10px] text-zinc-500">Adwaita Dark</div>
                            </div>
                          </div>
                        </div>

                        <div className="mx-auto mb-3 flex items-center gap-2 rounded-2xl border border-white/10 bg-black/55 px-3 py-1.5">
                          <span className="h-6 w-6 rounded-lg bg-emerald-500/30 ring-1 ring-emerald-400/40" />
                          <span className="h-6 w-6 rounded-lg bg-sky-500/30 ring-1 ring-sky-400/40" />
                          <span className="h-6 w-6 rounded-lg bg-zinc-700/70" />
                          <span className="h-6 w-6 rounded-lg bg-zinc-700/70" />
                        </div>
                      </div>
                    )}

                    {selectedEdition === 'cosmic' && (
                      <div className="relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden rounded-xl border border-violet-500/20 bg-gradient-to-br from-[#171226] via-[#0B0B14] to-[#0A131E] p-3">
                        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/45 px-3 py-1.5 text-[10px]">
                          <div className="flex items-center gap-2">
                            <span className="rounded-md bg-violet-500/30 px-2 py-0.5 font-semibold text-violet-200">
                              Workspaces
                            </span>
                            <span className="text-zinc-400">cosmic-greeter</span>
                          </div>
                          <span className="font-mono text-cyan-300">Auto-Tile ON</span>
                        </div>

                        <div className="my-3 grid flex-1 grid-cols-12 gap-2.5">
                          <div className="col-span-6 rounded-xl border-2 border-cyan-400/60 bg-[#12131F]/90 p-3 shadow-lg">
                            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 text-[10px]">
                              <span className="font-semibold text-white">COSMIC Settings</span>
                              <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 font-mono text-[9px] text-cyan-300">
                                iced UI
                              </span>
                            </div>
                            <div className="mt-3 space-y-2 text-[10px]">
                              <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
                                <span className="text-zinc-300">Accent Palette</span>
                                <span className="h-3 w-3 rounded-full bg-violet-400" />
                              </div>
                              <div className="flex items-center justify-between rounded-lg bg-white/5 px-2.5 py-1.5">
                                <span className="text-zinc-300">Window Gaps</span>
                                <span className="font-mono text-cyan-300">8 px</span>
                              </div>
                            </div>
                          </div>
                          <div className="col-span-6 rounded-xl border border-white/10 bg-[#10111A]/90 p-3">
                            <div className="border-b border-white/10 pb-1.5 text-[10px] font-semibold text-zinc-300">
                              COSMIC Terminal
                            </div>
                            <div className="mt-3 font-mono text-[10px] text-zinc-400">
                              <div className="text-violet-300">$ uname -r</div>
                              <div className="mt-1">6.13-koon.fc45.x86_64</div>
                              <div className="mt-2 text-emerald-300">Rust DE · Memory Safe</div>
                            </div>
                          </div>
                        </div>

                        <div className="mx-auto flex items-center gap-2 rounded-2xl border border-white/10 bg-black/55 px-3 py-1.5">
                          <span className="h-6 w-6 rounded-lg bg-violet-500/35 ring-1 ring-violet-400/50" />
                          <span className="h-6 w-6 rounded-lg bg-cyan-500/35 ring-1 ring-cyan-400/50" />
                          <span className="h-6 w-6 rounded-lg bg-indigo-500/35 ring-1 ring-indigo-400/50" />
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right Edition Details Card */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1117]/80 p-4 backdrop-blur-xl sm:p-6">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{activeCopy.badge}</span>
                  </span>
                  <span className="font-mono text-xs text-zinc-400">{activeCopy.ramFootprint}</span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  {activeCopy.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-indigo-300">{activeCopy.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {activeCopy.description}
                </p>

                {/* Highlights */}
                <div className="mt-6">
                  <div className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    {t.highlightsLabel}
                  </div>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {activeCopy.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-zinc-200"
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                          <Check className="h-3 w-3" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Target Hardware Box */}
                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                    <Cpu className="h-4 w-4 text-indigo-400" />
                    <span>{activeCopy.hardwareTitle}</span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {activeCopy.hardwareNotes}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onJumpToDownload(selectedEdition)}
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition-all hover:brightness-110 cursor-pointer"
              >
                <span>{downloadLabel}</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <ScreenshotLightbox
        slides={currentSlides}
        activeIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={setLightboxIndex}
        labels={lightboxCopy}
      />
    </section>
  );
}
