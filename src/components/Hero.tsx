import { useState } from 'react';
import {
  ArrowRight,
  Cpu,
  Download,
  FolderCode,
  Github,
  Maximize2,
  Monitor,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wifi,
  ZoomIn,
} from 'lucide-react';
import { RELEASE_CONFIG } from '../config/releases';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import type { Translations } from '../i18n/translations';
import { CopyButton } from './CopyButton';
import { KoonLogo } from './KoonLogo';
import { ScreenshotLightbox } from './ScreenshotLightbox';

interface HeroProps {
  t: Translations['hero'];
  lightboxCopy: Translations['lightbox'];
  release: ReleaseInfo;
}

type PreviewMode = 'terminal' | 'desktop';
type TerminalCommandKey = 'status' | 'ujust' | 'upgrade';

const TERMINAL_PRESETS: Record<
  TerminalCommandKey,
  { label: string; command: string }
> = {
  status: {
    label: 'bootc status',
    command: 'bootc status',
  },
  ujust: {
    label: 'ujust recipes',
    command: 'ujust --list',
  },
  upgrade: {
    label: 'ujust koon-update',
    command: 'ujust koon-update',
  },
};

export function Hero({ t, lightboxCopy, release }: HeroProps) {
  const [previewMode, setPreviewMode] = useState<PreviewMode>('desktop');
  const [terminalCmd, setTerminalCmd] = useState<TerminalCommandKey>('status');
  const [screenshotError, setScreenshotError] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const heroScreenshotSrc = `${import.meta.env.BASE_URL}screenshots/koon-os-dark.png`;

  return (
    <section
      id="top"
      className="relative overflow-x-clip border-b border-white/10 pt-10 pb-16 sm:pt-20 sm:pb-28"
    >
      {/* Subtle Ambient Glow & Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[380px] w-[min(780px,135vw)] -translate-x-1/2 rounded-full bg-gradient-to-tr from-indigo-500/20 via-cyan-500/15 to-emerald-500/10 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={release.releaseUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-indigo-400/40 hover:bg-white/[0.07]"
              >
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="font-mono font-semibold text-emerald-300">{release.version}</span>
                <span className="h-3 w-px bg-white/15" />
                <span className="truncate text-zinc-400 group-hover:text-zinc-200">
                  {t.releaseLabel}
                </span>
              </a>
              <a
                href={RELEASE_CONFIG.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-400 transition-colors hover:border-indigo-400/40 hover:text-indigo-200 sm:hidden"
              >
                by {RELEASE_CONFIG.authorHandle}
              </a>
            </div>

            <h1 className="mt-5 font-display text-3xl font-extrabold leading-[1.12] tracking-tight text-white sm:mt-6 sm:text-5xl lg:text-6xl lg:leading-[1.06]">
              {t.headlinePrefix}{' '}
              <span className="bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 bg-clip-text text-transparent">
                {t.headlineAccent}
              </span>
              {t.headlineSuffix ? ` ${t.headlineSuffix}` : ''}
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg">
              {t.subheadline}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#download"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:brightness-110 sm:w-auto"
              >
                <Download className="h-4 w-4" />
                <span>{t.primaryCta}</span>
                <ArrowRight className="h-4 w-4 opacity-80" />
              </a>

              <a
                href={RELEASE_CONFIG.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-200 transition-all hover:border-white/20 hover:bg-white/[0.08] hover:text-white sm:w-auto"
              >
                <Github className="h-4 w-4 text-zinc-400" />
                <span>{t.secondaryCta}</span>
              </a>
            </div>

            {/* Technical Highlights Strip */}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-2 border-t border-white/10 pt-5 sm:mt-9 sm:gap-3 sm:pt-6">
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] font-semibold text-indigo-300 sm:text-xs">
                  Fedora 45
                </div>
                <div className="mt-0.5 truncate text-[11px] text-zinc-500 sm:text-xs">
                  {t.metaSpecs.base}
                </div>
              </div>
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] font-semibold text-cyan-300 sm:text-xs">
                  bootc / OCI
                </div>
                <div className="mt-0.5 truncate text-[11px] text-zinc-500 sm:text-xs">
                  {t.metaSpecs.updates}
                </div>
              </div>
              <div className="min-w-0">
                <div className="truncate font-mono text-[11px] font-semibold text-emerald-300 sm:text-xs">
                  .ISO x86_64
                </div>
                <div className="mt-0.5 truncate text-[11px] text-zinc-500 sm:text-xs">
                  {t.metaSpecs.iso}
                </div>
              </div>
            </div>
          </div>

          {/* Right Interactive Preview Column */}
          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1117]/90 shadow-2xl shadow-black/60 backdrop-blur-xl">
              {/* Showcase Top Bar with Mode Toggle */}
              <div className="flex flex-col items-start gap-2.5 border-b border-white/10 bg-white/[0.02] px-3.5 py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:px-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-1.5 font-mono text-[11px] text-zinc-500">
                    koon-os · {release.version}
                  </span>
                </div>

                <div
                  className="inline-flex w-full rounded-lg border border-white/10 bg-[#09090B]/80 p-0.5 sm:w-auto"
                  role="tablist"
                  aria-label="Hero preview switcher"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'desktop'}
                    onClick={() => setPreviewMode('desktop')}
                    className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer sm:min-h-0 sm:flex-none ${
                      previewMode === 'desktop'
                        ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/30'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{t.preview.desktopTab}</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={previewMode === 'terminal'}
                    onClick={() => setPreviewMode('terminal')}
                    className={`inline-flex min-h-[38px] flex-1 items-center justify-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-all cursor-pointer sm:min-h-0 sm:flex-none ${
                      previewMode === 'terminal'
                        ? 'bg-indigo-500/20 text-indigo-200 ring-1 ring-indigo-400/30'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    <Terminal className="h-3.5 w-3.5 shrink-0" />
                    <span className="truncate">{t.preview.terminalTab}</span>
                  </button>
                </div>
              </div>

              {/* Preview Body */}
              {previewMode === 'terminal' ? (
                <div className="p-3.5 sm:p-5">
                  {/* Terminal Command Selector Pills */}
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {(Object.keys(TERMINAL_PRESETS) as TerminalCommandKey[]).map((key) => (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setTerminalCmd(key)}
                          className={`min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-[11px] transition-all cursor-pointer ${
                            terminalCmd === key
                              ? 'border-indigo-400/40 bg-indigo-500/15 text-indigo-200'
                              : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:border-white/20 hover:text-zinc-200'
                          }`}
                        >
                          {TERMINAL_PRESETS[key].label}
                        </button>
                      ))}
                    </div>
                    <CopyButton
                      text={TERMINAL_PRESETS[terminalCmd].command}
                      label={t.preview.copyCmd}
                      copiedLabel={t.preview.copied}
                    />
                  </div>

                  {/* Terminal Output Canvas */}
                  <div className="min-h-[240px] overflow-x-auto rounded-xl border border-white/10 bg-[#09090B] p-3.5 font-mono text-[11px] leading-relaxed text-zinc-300 sm:min-h-[268px] sm:p-4 sm:text-xs">
                    <div className="mb-3 flex flex-wrap items-center gap-1.5 text-zinc-400">
                      <span className="text-emerald-400">egehan@koon-os</span>
                      <span className="text-zinc-600">~</span>
                      <span className="text-indigo-400">$</span>
                      <span className="break-all text-zinc-100">
                        {TERMINAL_PRESETS[terminalCmd].command}
                      </span>
                    </div>

                    {terminalCmd === 'status' && (
                      <div className="space-y-2 text-[11px] sm:text-xs">
                        <div className="break-all">
                          <span className="text-emerald-400">● Booted image:</span>{' '}
                          <span className="text-cyan-300">
                            ghcr.io/egehansimarikk/koon-os-kde:latest
                          </span>
                        </div>
                        <div className="pl-3 text-zinc-400 sm:pl-4">
                          Digest: <span className="text-zinc-300">sha256:9f48c1...a7e204</span>
                        </div>
                        <div className="pl-3 text-zinc-400 sm:pl-4">
                          Version: <span className="text-emerald-300">{release.version}</span>{' '}
                          <span className="text-zinc-500">({RELEASE_CONFIG.fedoraBase})</span>
                        </div>
                        <div className="break-all pt-1.5">
                          <span className="text-zinc-500">○ Rollback image:</span>{' '}
                          <span className="text-zinc-400">
                            ghcr.io/egehansimarikk/koon-os-kde:previous
                          </span>
                        </div>
                        <div className="pl-3 text-zinc-500 sm:pl-4">
                          Digest: sha256:41b02d...c91f88 · Instant GRUB revert ready
                        </div>
                        <div className="mt-3 rounded-lg border border-emerald-500/20 bg-emerald-500/5 px-3 py-2 text-[11px] text-emerald-300">
                          ✓ Immutable root verified · Layered kernel {RELEASE_CONFIG.kernel}
                        </div>
                      </div>
                    )}

                    {terminalCmd === 'ujust' && (
                      <div className="space-y-1.5 text-[11px] sm:text-xs">
                        <div className="text-indigo-300">Available Kōon OS ujust recipes:</div>
                        <div className="grid gap-1.5 pt-1">
                          <div className="flex flex-col gap-0.5 rounded-md bg-white/[0.04] px-2.5 py-1.5 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-cyan-300">koon-update / koon-rollback</span>
                            <span className="text-zinc-500">Atomic OCI update & revert</span>
                          </div>
                          <div className="flex flex-col gap-0.5 rounded-md bg-white/[0.04] px-2.5 py-1.5 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-cyan-300">koon-secureboot</span>
                            <span className="text-zinc-500">Enroll MOK (password: koonos)</span>
                          </div>
                          <div className="flex flex-col gap-0.5 rounded-md bg-white/[0.04] px-2.5 py-1.5 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-cyan-300">setup-audio / koon-audio-eq</span>
                            <span className="text-zinc-500">PipeWire 48 kHz & 44.1–192 kHz</span>
                          </div>
                          <div className="flex flex-col gap-0.5 rounded-md bg-white/[0.04] px-2.5 py-1.5 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-cyan-300">setup-gaming / setup-gpu</span>
                            <span className="text-zinc-500">Steam, Heroic & NVIDIA Open</span>
                          </div>
                          <div className="flex flex-col gap-0.5 rounded-md bg-white/[0.04] px-2.5 py-1.5 sm:flex-row sm:items-center sm:justify-between">
                            <span className="text-cyan-300">koon-dev</span>
                            <span className="text-zinc-500">Rust, .NET/C# & Node.js Distrobox</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {terminalCmd === 'upgrade' && (
                      <div className="space-y-2 text-[11px] sm:text-xs">
                        <div className="break-all text-zinc-400">
                          Fetching manifest from{' '}
                          <span className="text-cyan-300">ghcr.io/egehansimarikk/koon-os-kde</span>
                        </div>
                        <div className="space-y-1 text-zinc-300">
                          <div>[1/3] Pulling OCI layer deltas... 100% (42.8 MB)</div>
                          <div>[2/3] Verifying container signature & ostree commit... OK</div>
                          <div>[3/3] Staging deployment slot #0 (non-destructive)</div>
                        </div>
                        <div className="mt-2 rounded-lg border border-indigo-500/25 bg-indigo-500/10 px-3 py-2 text-[11px] text-indigo-200">
                          Queued for next reboot · Previous deployment preserved automatically
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Real Desktop Screenshot with Automatic CSS/SVG Fallback */
                <div className="p-3.5 sm:p-5">
                  {!screenshotError ? (
                    <button
                      type="button"
                      onClick={() => setLightboxOpen(true)}
                      title={lightboxCopy.clickToEnlarge}
                      className="group relative block h-[220px] w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090B] text-left cursor-zoom-in sm:h-[314px]"
                      aria-label={`${t.preview.desktopCaption} — ${lightboxCopy.clickToEnlarge}`}
                    >
                      <img
                        src={heroScreenshotSrc}
                        alt={t.preview.desktopCaption}
                        onError={() => setScreenshotError(true)}
                        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/60 text-zinc-100 shadow-lg backdrop-blur-md transition-all group-hover:scale-105 group-hover:border-cyan-400/50 group-hover:text-cyan-200 sm:top-3 sm:right-3"
                      >
                        <ZoomIn className="h-4 w-4" />
                      </span>
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-3 pt-10 pb-2.5 sm:px-3.5 sm:pb-3">
                        <span className="min-w-0 truncate font-mono text-[10.5px] font-medium text-zinc-200 sm:text-[11px]">
                          {t.preview.desktopCaption}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-[10.5px] font-medium text-zinc-100 backdrop-blur-md transition-colors group-hover:border-cyan-400/50 group-hover:text-cyan-200 sm:gap-1.5 sm:text-[11px]">
                          <Maximize2 className="h-3 w-3 shrink-0" />
                          <span>{lightboxCopy.clickToEnlarge}</span>
                        </span>
                      </div>
                    </button>
                  ) : (
                    <div className="relative h-[314px] overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#0F172A] via-[#09090B] to-[#0E1E2B]">
                      {/* Abstract Wallpaper Orbs */}
                      <div
                        aria-hidden="true"
                        className="absolute -left-10 top-6 h-44 w-44 rounded-full bg-indigo-500/30 blur-3xl"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute bottom-4 right-0 h-44 w-44 rounded-full bg-cyan-500/25 blur-3xl"
                      />

                      {/* Translucent Top Panel */}
                      <div className="relative z-10 flex h-7 items-center justify-between border-b border-white/10 bg-black/45 px-3 text-[10px] text-zinc-200 backdrop-blur-md">
                        <div className="flex items-center gap-2 font-medium">
                          <KoonLogo size={14} />
                          <span>Kōon</span>
                          <span className="text-zinc-500">Files</span>
                          <span className="text-zinc-500">View</span>
                        </div>
                        <div className="font-mono text-[10px] text-zinc-300">14:58 · Wayland</div>
                        <div className="flex items-center gap-2 text-zinc-400">
                          <Wifi className="h-3 w-3 text-cyan-300" />
                          <ShieldCheck className="h-3 w-3 text-emerald-400" />
                        </div>
                      </div>

                      {/* Floating Desktop Windows */}
                      <div className="relative z-10 grid h-[calc(100%-1.75rem)] grid-cols-12 gap-3 p-3.5 pb-12">
                        {/* Kōon Hub Window */}
                        <div className="col-span-7 flex flex-col justify-between rounded-xl border border-white/15 bg-[#0D1117]/85 p-3 shadow-xl backdrop-blur-md">
                          <div className="flex items-center justify-between border-b border-white/10 pb-2">
                            <div className="flex items-center gap-2">
                              <Sparkles className="h-3.5 w-3.5 text-indigo-400" />
                              <div>
                                <div className="text-[11px] font-semibold text-white">
                                  {t.preview.desktopHubTitle}
                                </div>
                                <div className="text-[9px] text-zinc-400">
                                  {t.preview.desktopHubSubtitle}
                                </div>
                              </div>
                            </div>
                            <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 font-mono text-[9px] text-indigo-300">
                              {t.preview.desktopLangBadge}
                            </span>
                          </div>

                          <div className="my-2 space-y-1.5">
                            <div className="flex items-center justify-between rounded-lg border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] text-emerald-300">
                              <span>{t.preview.desktopStatusOk}</span>
                              <span className="font-mono">{release.version}</span>
                            </div>
                            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-zinc-300">
                              <span>{t.preview.desktopRollbackReady}</span>
                              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                            </div>
                            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-zinc-300">
                              <span>{t.preview.desktopGpuReady}</span>
                              <Cpu className="h-3 w-3 text-indigo-300" />
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 text-[9px] text-zinc-500">
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                            <span>koon-hub · FUSE-free AppImage</span>
                          </div>
                        </div>

                        {/* Mini Terminal Widget */}
                        <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/15 bg-[#09090B]/90 p-2.5 font-mono text-[9.5px] shadow-xl backdrop-blur-md">
                          <div>
                            <div className="mb-2 flex items-center justify-between border-b border-white/10 pb-1.5 text-zinc-500">
                              <span>konsole</span>
                              <FolderCode className="h-3 w-3 text-cyan-400" />
                            </div>
                            <div className="text-emerald-400">$ ujust setup-audio</div>
                            <div className="mt-1 text-zinc-400">PipeWire: 48 kHz Ready</div>
                            <div className="mt-2 text-indigo-300">$ ujust koon-update</div>
                            <div className="mt-1 text-zinc-400">Slot 0: Verified</div>
                          </div>
                          <div className="rounded bg-white/[0.04] px-2 py-1 text-[9px] text-cyan-300">
                            60 FPS · VRR On
                          </div>
                        </div>
                      </div>

                      {/* Crystal Dock */}
                      <div className="absolute bottom-2.5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-2xl border border-white/15 bg-black/55 px-3 py-1.5 shadow-2xl backdrop-blur-xl">
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-500/25 ring-1 ring-indigo-400/40">
                          <KoonLogo size={16} />
                        </div>
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/20 ring-1 ring-cyan-400/30">
                          <Terminal className="h-3.5 w-3.5 text-cyan-300" />
                        </div>
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/20 ring-1 ring-emerald-400/30">
                          <FolderCode className="h-3.5 w-3.5 text-emerald-300" />
                        </div>
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-500/20 ring-1 ring-violet-400/30">
                          <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ScreenshotLightbox
        slides={[{ src: heroScreenshotSrc, caption: t.preview.desktopCaption }]}
        activeIndex={0}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onChangeIndex={() => {}}
        labels={lightboxCopy}
      />
    </section>
  );
}
