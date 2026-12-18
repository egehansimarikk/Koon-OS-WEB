import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Disc,
  Download,
  HardDrive,
  Loader2,
  ShieldCheck,
  Terminal,
  Usb,
} from 'lucide-react';
import {
  EDITION_DOWNLOADS,
  RELEASE_CONFIG,
  getEditionDownload,
  type EditionAccent,
  type EditionId,
} from '../config/releases';
import type { IsoEditionMeta } from '../hooks/useIsoMetadata';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import type { Translations } from '../i18n/translations';
import { CopyButton } from './CopyButton';

interface DownloadSectionProps {
  t: Translations['download'];
  editionNames: Record<EditionId, { name: string; shortName: string }>;
  selectedEdition: EditionId;
  onSelectEdition: (id: EditionId) => void;
  release: ReleaseInfo;
  isoMeta: Record<EditionId, IsoEditionMeta>;
}

type FlashMethod = 'fmw' | 'rufus' | 'dd';

const FMW_FLATPAK_CMD = 'flatpak install flathub org.fedoraproject.MediaWriter';

const ACCENT_CARD_CLASSES: Record<EditionAccent, string> = {
  indigo:
    'border-indigo-400/45 shadow-[inset_0_1px_0_rgba(129,140,248,0.22),0_26px_60px_-24px_rgba(99,102,241,0.45)]',
  cyan:
    'border-cyan-400/45 shadow-[inset_0_1px_0_rgba(34,211,238,0.22),0_26px_60px_-24px_rgba(6,182,212,0.4)]',
  emerald:
    'border-emerald-400/45 shadow-[inset_0_1px_0_rgba(52,211,153,0.22),0_26px_60px_-24px_rgba(16,185,129,0.4)]',
  violet:
    'border-violet-400/45 shadow-[inset_0_1px_0_rgba(167,139,250,0.22),0_26px_60px_-24px_rgba(139,92,246,0.4)]',
};

const ACCENT_TAB_CLASSES: Record<EditionAccent, string> = {
  indigo: 'bg-indigo-500/20 text-white ring-1 ring-indigo-400/50 shadow-[0_8px_22px_-8px_rgba(99,102,241,0.5)]',
  cyan: 'bg-cyan-500/20 text-white ring-1 ring-cyan-400/50 shadow-[0_8px_22px_-8px_rgba(6,182,212,0.45)]',
  emerald: 'bg-emerald-500/20 text-white ring-1 ring-emerald-400/50 shadow-[0_8px_22px_-8px_rgba(16,185,129,0.45)]',
  violet: 'bg-violet-500/20 text-white ring-1 ring-violet-400/50 shadow-[0_8px_22px_-8px_rgba(139,92,246,0.45)]',
};

const ACCENT_DOT_CLASSES: Record<EditionAccent, string> = {
  indigo: 'bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.85)]',
  cyan: 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.85)]',
  emerald: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]',
  violet: 'bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.85)]',
};

export function DownloadSection({
  t,
  editionNames,
  selectedEdition,
  onSelectEdition,
  release,
  isoMeta,
}: DownloadSectionProps) {
  const [flashMethod, setFlashMethod] = useState<FlashMethod>('fmw');
  const [showVerifyDetails, setShowVerifyDetails] = useState(false);

  const activeEdition = getEditionDownload(selectedEdition);
  const activeCopy = editionNames[selectedEdition];
  const activeMeta = isoMeta[selectedEdition];
  const isAvailable = activeMeta.status === 'available';
  const isChecking = activeMeta.status === 'checking';

  const bootcSwitchCmd = `sudo bootc switch ${activeEdition.imageRef}`;
  const shaPlaceholderOrReal = activeMeta.sha256 ?? '<SHA256_CHECKSUM>';
  const shaVerifyCommand = `echo "${shaPlaceholderOrReal}  ${activeMeta.filename}" | sha256sum -c -`;
  const ddCommand = `sudo dd if=${activeMeta.filename} of=/dev/sdX bs=4M status=progress oflag=sync`;

  return (
    <section id="download" className="relative overflow-x-clip py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-300 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
              <Disc className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{t.subtitle}</p>
          </div>

          <div className="glass-card inline-flex items-center gap-2 self-start rounded-xl px-3.5 py-2 font-mono text-xs text-zinc-200 md:self-auto">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
            <span>
              {t.releasePrefix} {release.version}
            </span>
          </div>
        </div>

        {/* Edition Selector Tabs */}
        <div
          className="mt-8 grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-white/[0.03] p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] backdrop-blur-md lg:grid-cols-4"
          role="tablist"
          aria-label={t.title}
        >
          {EDITION_DOWNLOADS.map((edition) => {
            const isSelected = selectedEdition === edition.id;
            const copy = editionNames[edition.id];
            const meta = isoMeta[edition.id];

            return (
              <button
                key={edition.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectEdition(edition.id)}
                className={`flex min-h-[48px] min-w-0 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? ACCENT_TAB_CLASSES[edition.accent]
                    : 'text-zinc-400 hover:bg-white/[0.05] hover:text-zinc-100'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${ACCENT_DOT_CLASSES[edition.accent]}`}
                  />
                  <span className="truncate font-display text-xs font-semibold sm:text-sm">
                    {copy.shortName}
                  </span>
                </span>

                <span className="flex shrink-0 items-center gap-1.5">
                  {edition.recommended && (
                    <span className="hidden rounded-full border border-indigo-400/30 bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-200 sm:inline-flex">
                      {t.recommendedBadge}
                    </span>
                  )}
                  {!edition.recommended && (
                    <span className="hidden rounded-full border border-amber-400/30 bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-200 sm:inline-flex">
                      {t.earlyBadge}
                    </span>
                  )}
                  {meta.status === 'checking' && (
                    <Loader2 className="h-3 w-3 animate-spin text-zinc-400" />
                  )}
                  {meta.status === 'available' && meta.sizeLabel && (
                    <span className="hidden font-mono text-[10.5px] text-emerald-300 xl:inline">
                      {meta.sizeLabel}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Download Card */}
        <div
          key={selectedEdition}
          className={`glass-card animate-fade-swap relative mt-5 overflow-hidden rounded-2xl p-5 sm:p-8 ${ACCENT_CARD_CLASSES[activeEdition.accent]}`}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/12 blur-3xl"
          />

          <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center lg:gap-8">
            {/* Left Primary Download Action & Live Size */}
            <div className="min-w-0 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 shrink-0 rounded-full ${ACCENT_DOT_CLASSES[activeEdition.accent]}`}
                />
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {activeCopy.name}
                </h3>
                {activeEdition.recommended && (
                  <span className="rounded-full border border-indigo-400/35 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">
                    {t.recommendedBadge}
                  </span>
                )}
                {!activeEdition.recommended && (
                  <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200">
                    {t.earlyBadge}
                  </span>
                )}
              </div>

              <p className="mt-2 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                {t.featuredSubtitle}
              </p>

              {/* Oversized Live File Size + Filename Meta */}
              <div className="mt-5 flex flex-wrap items-end gap-4">
                <div>
                  <div className="font-mono text-[10.5px] font-semibold tracking-wider text-zinc-400 uppercase">
                    {t.liveSizeLabel} · {activeEdition.arch}
                  </div>
                  <div className="mt-1 font-mono text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    {isAvailable
                      ? activeMeta.sizeLabel ?? t.liveSizeLabel
                      : isChecking
                        ? t.checkingStatus
                        : t.buildingSoonStatus}
                  </div>
                </div>

                {isAvailable ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    <span>{t.singleIsoBannerTitle}</span>
                  </span>
                ) : isChecking ? (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-300">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>{t.checkingStatus}</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/12 px-3 py-1 font-mono text-xs text-amber-200">
                    <Clock className="h-3.5 w-3.5 text-amber-300" />
                    <span>{t.buildingSoonStatus}</span>
                  </span>
                )}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#080A0F]/90 px-2.5 py-1 font-mono text-xs text-zinc-200">
                  <HardDrive className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                  <span className="truncate">{activeMeta.filename}</span>
                </span>
                <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-zinc-400">
                  *.iso · {activeEdition.arch}
                </span>
              </div>

              {/* Primary ISO Download CTA */}
              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                {isAvailable ? (
                  <a
                    href={activeMeta.downloadUrl}
                    download={activeMeta.filename}
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_14px_32px_-8px_rgba(99,102,241,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 sm:w-auto sm:flex-1"
                  >
                    <Download className="h-4 w-4 shrink-0" />
                    <span>
                      {activeCopy.shortName} · {t.downloadBtn}
                      {activeMeta.sizeLabel ? ` (${activeMeta.sizeLabel})` : ''}
                    </span>
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      disabled
                      className="inline-flex min-h-[50px] w-full flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-zinc-500 cursor-not-allowed"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>
                        {isChecking ? t.checkingStatus : t.buildingSoonStatus}
                      </span>
                    </button>

                    <a
                      href={release.releaseUrl || RELEASE_CONFIG.releasesUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[50px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-3 text-xs font-semibold text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-all hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.11] hover:text-white sm:w-auto"
                    >
                      <span>{t.githubFallbackBtn}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                    </a>
                  </>
                )}
              </div>
            </div>

            {/* Right Clean Verification & bootc switch Pills */}
            <div className="min-w-0 space-y-3 rounded-2xl border border-white/10 bg-[#080A0F]/90 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-5 lg:col-span-6">
              {/* SHA-256 Pill */}
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-wider text-zinc-400 uppercase">
                    {t.shaLabel}
                  </span>
                  {activeMeta.sha256 && (
                    <span className="font-mono text-[10px] text-emerald-300">
                      sha256sum
                    </span>
                  )}
                </div>
                <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/65 px-3 py-1.5">
                  {activeMeta.sha256 ? (
                    <>
                      <code
                        title={activeMeta.sha256}
                        className="min-w-0 flex-1 break-all font-mono text-xs text-zinc-200"
                      >
                        {activeMeta.sha256}
                      </code>
                      <CopyButton
                        text={activeMeta.sha256}
                        label={t.copySha}
                        copiedLabel={t.copiedSha}
                        iconOnly
                        touchFriendly
                      />
                    </>
                  ) : (
                    <span className="min-h-[38px] min-w-0 flex-1 truncate py-2 font-mono text-[11px] text-zinc-500">
                      {t.shaPending}
                    </span>
                  )}
                </div>
              </div>

              {/* OCI bootc switch Pill */}
              <div>
                <div className="mb-1.5 flex items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-wider text-zinc-400 uppercase">
                    {t.imageLabel} · {t.bootcSwitchLabel}
                  </span>
                </div>
                <div className="flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/65 px-3 py-1.5">
                  <code
                    title={bootcSwitchCmd}
                    className="min-w-0 flex-1 break-all font-mono text-[11.5px] text-cyan-300"
                  >
                    {bootcSwitchCmd}
                  </code>
                  <CopyButton
                    text={bootcSwitchCmd}
                    label={t.copyOci}
                    copiedLabel={t.copiedOci}
                    iconOnly
                    touchFriendly
                  />
                </div>
              </div>

              {/* Collapsible Full Verification Snippet */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setShowVerifyDetails((prev) => !prev)}
                  aria-expanded={showVerifyDetails}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-200 cursor-pointer"
                >
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      showVerifyDetails ? 'rotate-180' : ''
                    }`}
                  />
                  <span>
                    {showVerifyDetails
                      ? t.verificationToggleHide
                      : t.verificationToggleShow}
                  </span>
                </button>

                {showVerifyDetails && (
                  <div className="animate-fade-swap mt-2.5 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-black/75 p-2.5">
                    <code className="min-w-0 flex-1 overflow-x-auto font-mono text-[11px] text-cyan-200 whitespace-nowrap">
                      $ {shaVerifyCommand}
                    </code>
                    <CopyButton
                      text={shaVerifyCommand}
                      label={t.steps.verify.copyCmd}
                      copiedLabel={t.copiedCmd}
                      iconOnly
                      touchFriendly
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Compact 3-Step Clean Installation Guide */}
        <div className="glass-card mt-8 rounded-2xl p-4 sm:mt-10 sm:p-6">
          <div className="flex flex-col justify-between gap-3 border-b border-white/10 pb-4 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                {t.guideTitle}
              </h3>
              <p className="mt-0.5 text-xs text-zinc-400 sm:text-sm">{t.guideSubtitle}</p>
            </div>
            <span className="self-start rounded-lg border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 font-mono text-[11px] text-indigo-200 sm:self-auto">
              {activeMeta.filename}
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Step 1: Verify Single ISO */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#080A0F]/95 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-emerald-400/30 bg-emerald-500/12">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                  </span>
                  <span>{t.steps.verify.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {t.steps.verify.desc}
                </p>
              </div>

              <div className="mt-4">
                <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/75 p-2.5 font-mono text-[11px] leading-relaxed text-cyan-300 break-all">
                  <span className="mr-1.5 text-zinc-600 select-none">$</span>
                  {shaVerifyCommand}
                </div>
                <div className="mt-2.5 flex justify-end">
                  <CopyButton
                    text={shaVerifyCommand}
                    label={t.steps.verify.copyCmd}
                    copiedLabel={t.copiedCmd}
                    touchFriendly
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Flash ISO (Fedora Media Writer / Rufus DD / dd) */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#080A0F]/95 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-indigo-400/30 bg-indigo-500/12">
                    <Usb className="h-3.5 w-3.5 text-indigo-400" />
                  </span>
                  <span>{t.steps.flash.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {t.steps.flash.desc}
                </p>

                {/* Method Tabs */}
                <div className="mt-3.5 grid grid-cols-3 gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1">
                  {(['fmw', 'rufus', 'dd'] as FlashMethod[]).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFlashMethod(method)}
                      className={`min-h-[38px] rounded-md px-1.5 py-1 text-center text-[10.5px] leading-tight font-semibold transition-all cursor-pointer sm:min-h-0 sm:px-2 sm:py-1.5 sm:text-[11px] ${
                        flashMethod === method
                          ? 'bg-indigo-500/25 text-indigo-200 ring-1 ring-indigo-400/30 shadow-sm'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {t.steps.flash.tabs[method]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-3.5">
                {flashMethod === 'fmw' && (
                  <div key="fmw" className="animate-fade-swap space-y-2.5">
                    <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                      {t.steps.flash.fmwBadge}
                    </span>
                    <ol className="space-y-1.5 text-xs text-zinc-300">
                      {t.steps.flash.fmwSteps.map((step, index) => (
                        <li key={step} className="flex gap-2">
                          <span className="font-mono text-indigo-400">{index + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="rounded-lg border border-white/10 bg-black/75 p-2.5">
                      <div className="mb-1 text-[10px] font-medium text-zinc-400">
                        {t.steps.flash.fmwFlatpakLabel}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <code className="min-w-0 flex-1 break-all font-mono text-[10.5px] text-cyan-300">
                          {FMW_FLATPAK_CMD}
                        </code>
                        <CopyButton
                          text={FMW_FLATPAK_CMD}
                          label={t.copyShort}
                          copiedLabel={t.copiedCmd}
                          iconOnly
                          touchFriendly
                        />
                      </div>
                    </div>
                  </div>
                )}

                {flashMethod === 'rufus' && (
                  <div key="rufus" className="animate-fade-swap space-y-2.5">
                    <div className="flex items-start gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 p-2.5 text-[11px] leading-relaxed text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{t.steps.flash.rufusWarning}</span>
                    </div>
                    <ol className="space-y-1.5 text-xs text-zinc-300">
                      {t.steps.flash.rufusSteps.map((step, index) => (
                        <li key={step} className="flex gap-2">
                          <span className="font-mono text-cyan-400">{index + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {flashMethod === 'dd' && (
                  <div key="dd" className="animate-fade-swap space-y-2.5">
                    <div className="flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 p-2.5 text-[11px] text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{t.steps.flash.ddWarning}</span>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/75 p-2.5 font-mono text-[11px] text-cyan-300 break-all">
                      <span className="mr-1.5 text-zinc-600 select-none">$</span>
                      {ddCommand}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="min-w-0 flex-1 text-[10.5px] text-zinc-400">
                        {t.steps.flash.ddNote}
                      </span>
                      <CopyButton
                        text={ddCommand}
                        label={t.copyShort}
                        copiedLabel={t.copiedCmd}
                        iconOnly
                        touchFriendly
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: First Boot, Secure Boot & Kōon Hub */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#080A0F]/95 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/12">
                    <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  </span>
                  <span>{t.steps.boot.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{t.steps.boot.desc}</p>

                <div className="mt-3 rounded-lg border border-indigo-400/25 bg-indigo-500/10 p-2.5 text-[11px] leading-relaxed text-indigo-200">
                  {t.steps.boot.mokNote}
                </div>
              </div>

              <div className="mt-3.5 space-y-2">
                <p className="text-[11px] text-zinc-400">{t.steps.boot.hubNote}</p>
                {t.steps.boot.commands.map((item) => (
                  <div
                    key={item.cmd}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/75 px-3 py-1.5 transition-colors hover:border-white/20"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-mono text-[11px] text-emerald-300">
                        <span className="mr-1.5 text-zinc-600 select-none">$</span>
                        {item.cmd}
                      </div>
                      <div className="break-words text-[10px] text-zinc-400">{item.label}</div>
                    </div>
                    <CopyButton
                      text={item.cmd}
                      label={item.cmd}
                      copiedLabel={t.copiedCmd}
                      iconOnly
                      touchFriendly
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
