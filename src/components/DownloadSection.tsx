import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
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

const ACCENT_RING_CLASSES: Record<EditionAccent, string> = {
  indigo: 'border-indigo-400/60 ring-1 ring-indigo-400/35 shadow-indigo-500/15',
  cyan: 'border-cyan-400/60 ring-1 ring-cyan-400/35 shadow-cyan-500/15',
  emerald: 'border-emerald-400/60 ring-1 ring-emerald-400/35 shadow-emerald-500/15',
  violet: 'border-violet-400/60 ring-1 ring-violet-400/35 shadow-violet-500/15',
};

const ACCENT_DOT_CLASSES: Record<EditionAccent, string> = {
  indigo: 'bg-indigo-400',
  cyan: 'bg-cyan-400',
  emerald: 'bg-emerald-400',
  violet: 'bg-violet-400',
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

  const activeMeta = isoMeta[selectedEdition];
  const shaPlaceholderOrReal = activeMeta.sha256 ?? '<SHA256_CHECKSUM>';
  const shaVerifyCommand = `echo "${shaPlaceholderOrReal}  ${activeMeta.filename}" | sha256sum -c -`;
  const ddCommand = `sudo dd if=${activeMeta.filename} of=/dev/sdX bs=4M status=progress oflag=sync`;

  return (
    <section id="download" className="relative overflow-x-clip border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-cyan-300 uppercase">
              <Disc className="h-3.5 w-3.5" />
              <span>{t.eyebrow}</span>
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
              {t.title}
            </h2>
            <p className="mt-3 text-sm text-zinc-400 sm:text-base">{t.subtitle}</p>
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2 font-mono text-xs text-zinc-300 md:self-auto">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>Release {release.version}</span>
          </div>
        </div>

        {/* Single-ISO Direct Download Banner */}
        <div className="mt-8 flex flex-col gap-3 rounded-2xl border border-emerald-500/25 bg-emerald-500/[0.06] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
            <div>
              <div className="text-sm font-semibold text-emerald-200">
                {t.singleIsoBannerTitle}
              </div>
              <p className="mt-0.5 text-xs text-emerald-100/75">{t.singleIsoBannerDesc}</p>
            </div>
          </div>
          <span className="self-start rounded-lg border border-emerald-400/25 bg-black/30 px-2.5 py-1 font-mono text-[11px] text-emerald-300 sm:self-center">
            *.iso · x86_64
          </span>
        </div>

        {/* 4 Edition Download Cards */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
          {EDITION_DOWNLOADS.map((edition) => {
            const isSelected = selectedEdition === edition.id;
            const copy = editionNames[edition.id];
            const meta = isoMeta[edition.id];
            const isAvailable = meta.status === 'available';
            const isChecking = meta.status === 'checking';

            return (
              <div
                key={edition.id}
                onClick={() => onSelectEdition(edition.id)}
                className={`group flex min-w-0 flex-col justify-between rounded-2xl border bg-[#0D1117]/85 p-4 shadow-xl transition-all cursor-pointer sm:p-6 ${
                  isSelected
                    ? ACCENT_RING_CLASSES[edition.accent]
                    : 'border-white/10 hover:border-white/20'
                }`}
              >
                <div className="min-w-0">
                  {/* Card Top Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${ACCENT_DOT_CLASSES[edition.accent]}`}
                      />
                      <h3 className="truncate font-display text-lg font-bold text-white sm:text-xl">
                        {copy.name}
                      </h3>
                    </div>

                    <div className="flex shrink-0 items-center gap-1.5">
                      {edition.recommended && (
                        <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-200">
                          {t.recommendedBadge}
                        </span>
                      )}
                      {isSelected && (
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-200">
                          {t.selectedBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Filename, Live Size & Arch Badges */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="inline-flex max-w-full min-w-0 items-center gap-1.5 rounded-lg border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-xs text-zinc-200">
                      <HardDrive className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                      <span className="truncate">{meta.filename}</span>
                    </span>

                    {isChecking && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-zinc-400">
                        <Loader2 className="h-3 w-3 animate-spin" />
                        <span>{t.checkingStatus}</span>
                      </span>
                    )}

                    {isAvailable && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-xs font-semibold text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        <span>{meta.sizeLabel ?? t.liveSizeLabel}</span>
                      </span>
                    )}

                    {meta.status === 'unavailable' && (
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-500/10 px-2.5 py-1 font-mono text-xs font-medium text-amber-200">
                        <Clock className="h-3 w-3 text-amber-300" />
                        <span>{t.buildingSoonStatus}</span>
                      </span>
                    )}

                    <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[11px] text-zinc-400">
                      {edition.arch}
                    </span>
                  </div>

                  {/* OCI Image Reference */}
                  <div className="mt-3 flex min-w-0 items-center gap-2 text-xs text-zinc-500">
                    <span className="shrink-0 font-semibold text-zinc-400">{t.imageLabel}:</span>
                    <code className="min-w-0 truncate font-mono text-[11px] text-zinc-400">
                      {edition.imageRef}
                    </code>
                  </div>

                  {/* SHA256 Checksum Row */}
                  <div
                    className="mt-4 flex min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#09090B] px-3 py-2"
                    onClick={(event) => event.stopPropagation()}
                  >
                    {meta.sha256 ? (
                      <>
                        <div className="flex min-w-0 flex-1 items-center gap-2">
                          <span className="shrink-0 font-mono text-[10px] font-semibold text-zinc-500 uppercase">
                            {t.shaLabel}
                          </span>
                          <code
                            title={meta.sha256}
                            className="min-w-0 flex-1 truncate font-mono text-xs text-zinc-300"
                          >
                            {meta.sha256}
                          </code>
                        </div>
                        <CopyButton
                          text={meta.sha256}
                          label={t.copySha}
                          copiedLabel={t.copiedSha}
                          iconOnly
                          touchFriendly
                        />
                      </>
                    ) : (
                      <div className="flex min-w-0 w-full items-center justify-between gap-2 py-1">
                        <span className="shrink-0 font-mono text-[10px] font-semibold text-zinc-500 uppercase">
                          {t.shaLabel}
                        </span>
                        <span className="min-w-0 truncate text-[11px] text-zinc-500">
                          {t.shaPending}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Direct Download Button or Fallback */}
                <div
                  className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:items-center"
                  onClick={(event) => event.stopPropagation()}
                >
                  {isAvailable ? (
                    <a
                      href={meta.downloadUrl}
                      download={meta.filename}
                      className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                        isSelected
                          ? 'bg-gradient-to-r from-indigo-500 to-cyan-500 text-white shadow-lg shadow-indigo-500/20 hover:brightness-110'
                          : 'border border-white/15 bg-white/[0.05] text-zinc-100 hover:border-white/25 hover:bg-white/[0.1]'
                      }`}
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>
                        {copy.shortName} · {t.downloadBtn}
                        {meta.sizeLabel ? ` (${meta.sizeLabel})` : ''}
                      </span>
                    </a>
                  ) : (
                    <>
                      <button
                        type="button"
                        disabled
                        className="inline-flex min-h-[48px] w-full flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm font-semibold text-zinc-500 cursor-not-allowed"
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
                        className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-xs font-semibold text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.1] hover:text-white sm:w-auto"
                      >
                        <span>{t.githubFallbackBtn}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                      </a>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Clean Installation Guide */}
        <div className="mt-12 rounded-2xl border border-white/10 bg-[#0D1117]/80 p-4 sm:mt-14 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:pb-6 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                {t.guideTitle}
              </h3>
              <p className="mt-1 text-sm text-zinc-400">{t.guideSubtitle}</p>
            </div>

            {/* Edition Switcher for Guide Snippets */}
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <span className="text-xs text-zinc-400">{t.guideEditionPrompt}</span>
              <div className="grid grid-cols-2 gap-1.5 sm:flex sm:flex-wrap">
                {EDITION_DOWNLOADS.map((edition) => (
                  <button
                    key={edition.id}
                    type="button"
                    onClick={() => onSelectEdition(edition.id)}
                    className={`min-h-[38px] rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer sm:min-h-0 ${
                      selectedEdition === edition.id
                        ? 'border-indigo-400/50 bg-indigo-500/20 text-indigo-200'
                        : 'border-white/10 bg-white/[0.03] text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    {editionNames[edition.id].shortName}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3">
            {/* Step 1: Verify Single ISO */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#09090B]/90 p-4 sm:p-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{t.steps.verify.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {t.steps.verify.desc}
                </p>
              </div>

              <div className="mt-4">
                <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/70 p-3 font-mono text-[11px] leading-relaxed text-cyan-300 break-all">
                  {shaVerifyCommand}
                </div>
                <div className="mt-2.5 flex justify-end">
                  <CopyButton
                    text={shaVerifyCommand}
                    label={t.steps.verify.copyCmd}
                    copiedLabel={t.copiedSha}
                    touchFriendly
                  />
                </div>
              </div>
            </div>

            {/* Step 2: Flash ISO (Fedora Media Writer / Rufus DD / dd) */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#09090B]/90 p-4 sm:p-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Usb className="h-4 w-4 shrink-0 text-indigo-400" />
                  <span>{t.steps.flash.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {t.steps.flash.desc}
                </p>

                {/* Method Tabs */}
                <div className="mt-4 grid grid-cols-3 gap-1 rounded-lg border border-white/10 bg-white/[0.03] p-1">
                  {(['fmw', 'rufus', 'dd'] as FlashMethod[]).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setFlashMethod(method)}
                      className={`min-h-[40px] rounded-md px-1.5 py-1 text-center text-[10.5px] leading-tight font-semibold transition-colors cursor-pointer sm:min-h-0 sm:px-2 sm:py-1.5 sm:text-[11px] ${
                        flashMethod === method
                          ? 'bg-indigo-500/25 text-indigo-200'
                          : 'text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {t.steps.flash.tabs[method]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4">
                {flashMethod === 'fmw' && (
                  <div className="space-y-3">
                    <span className="inline-flex rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-emerald-300">
                      {t.steps.flash.fmwBadge}
                    </span>
                    <ol className="space-y-2 text-xs text-zinc-300">
                      {t.steps.flash.fmwSteps.map((step, index) => (
                        <li key={step} className="flex gap-2">
                          <span className="font-mono text-indigo-400">{index + 1}.</span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                    <div className="rounded-lg border border-white/10 bg-black/70 p-2.5">
                      <div className="mb-1 text-[10px] font-medium text-zinc-400">
                        {t.steps.flash.fmwFlatpakLabel}
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <code className="min-w-0 flex-1 truncate font-mono text-[10.5px] text-cyan-300">
                          {FMW_FLATPAK_CMD}
                        </code>
                        <CopyButton
                          text={FMW_FLATPAK_CMD}
                          label={t.steps.verify.copyCmd}
                          copiedLabel={t.copiedSha}
                          iconOnly
                          touchFriendly
                        />
                      </div>
                    </div>
                  </div>
                )}

                {flashMethod === 'rufus' && (
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 p-2.5 text-[11px] leading-relaxed text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{t.steps.flash.rufusWarning}</span>
                    </div>
                    <ol className="space-y-2 text-xs text-zinc-300">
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
                  <div className="space-y-2.5">
                    <div className="flex items-start gap-2 rounded-lg border border-amber-500/25 bg-amber-500/10 p-2.5 text-[11px] text-amber-200">
                      <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                      <span>{t.steps.flash.ddWarning}</span>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-white/10 bg-black/70 p-2.5 font-mono text-[11px] text-cyan-300 break-all">
                      {ddCommand}
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="min-w-0 flex-1 text-[10.5px] text-zinc-500">
                        {t.steps.flash.ddNote}
                      </span>
                      <CopyButton
                        text={ddCommand}
                        label={t.steps.verify.copyCmd}
                        copiedLabel={t.copiedSha}
                        iconOnly
                        touchFriendly
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Step 3: First Boot, Secure Boot & Kōon Hub */}
            <div className="flex min-w-0 flex-col justify-between rounded-xl border border-white/10 bg-[#09090B]/90 p-4 sm:p-5">
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Terminal className="h-4 w-4 shrink-0 text-cyan-400" />
                  <span>{t.steps.boot.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">{t.steps.boot.desc}</p>

                <div className="mt-3 rounded-lg border border-indigo-400/25 bg-indigo-500/10 p-2.5 text-[11px] leading-relaxed text-indigo-200">
                  {t.steps.boot.mokNote}
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <p className="text-[11px] text-zinc-400">{t.steps.boot.hubNote}</p>
                {t.steps.boot.commands.map((item) => (
                  <div
                    key={item.cmd}
                    className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/70 px-3 py-2"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate font-mono text-[11px] text-emerald-300">
                        $ {item.cmd}
                      </div>
                      <div className="truncate text-[10.5px] text-zinc-500">{item.label}</div>
                    </div>
                    <CopyButton
                      text={item.cmd}
                      label={item.cmd}
                      copiedLabel={t.copiedSha}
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
