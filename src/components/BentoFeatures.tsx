import { useState } from 'react';
import {
  AudioLines,
  CheckCircle2,
  Cpu,
  Globe,
  Layers,
  PackageCheck,
  RotateCcw,
  ShieldCheck,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { Translations } from '../i18n/translations';
import { CopyButton } from './CopyButton';

interface BentoFeaturesProps {
  t: Translations['features'];
}

export function BentoFeatures({ t }: BentoFeaturesProps) {
  const [hubTab, setHubTab] = useState<'gui' | 'installer'>('gui');

  return (
    <section id="features" className="relative overflow-x-clip border-b border-white/10 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-300 uppercase">
            <Layers className="h-3.5 w-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm text-zinc-400 sm:text-base">{t.subtitle}</p>
        </div>

        {/* Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-12">
          {/* Card 1: Immutable Fedora bootc Core */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1117]/80 p-4 backdrop-blur-xl transition-colors hover:border-indigo-400/30 sm:p-6 lg:col-span-7">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{t.bootc.badge}</span>
                </span>
                <span className="font-mono text-xs text-emerald-300">{t.bootc.verifiedLabel}</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{t.bootc.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.bootc.description}</p>
            </div>

            {/* Atomic Slots Visual */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/[0.07] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-emerald-300">{t.bootc.activeSlot}</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                </div>
                <div className="mt-2 font-mono text-[11px] text-zinc-200">
                  slot-0 · koon-os:latest
                </div>
                <div className="mt-1 font-mono text-[10px] text-zinc-400">
                  ujust koon-update
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-zinc-300">{t.bootc.rollbackSlot}</span>
                  <RotateCcw className="h-4 w-4 text-cyan-400" />
                </div>
                <div className="mt-2 font-mono text-[11px] text-zinc-400">
                  slot-1 · koon-os:previous
                </div>
                <div className="mt-1 font-mono text-[10px] text-cyan-300">
                  {t.bootc.instantLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2: Kōon Hub (GUI-First, Built in Rust) */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1117]/80 p-4 backdrop-blur-xl transition-colors hover:border-cyan-400/30 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-300">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{t.koonHub.badge}</span>
                </span>
                <span className="font-mono text-xs text-zinc-400">TR / EN</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{t.koonHub.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.koonHub.description}</p>
            </div>

            {/* Interactive Mini Kōon Hub Widget */}
            <div className="mt-6 rounded-xl border border-white/10 bg-[#09090B] p-3.5">
              <div className="mb-3 flex gap-1.5 rounded-lg bg-white/[0.04] p-1">
                <button
                  type="button"
                  onClick={() => setHubTab('gui')}
                  className={`flex-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    hubTab === 'gui'
                      ? 'bg-cyan-500/20 text-cyan-200'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {t.koonHub.guiTab}
                </button>
                <button
                  type="button"
                  onClick={() => setHubTab('installer')}
                  className={`flex-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                    hubTab === 'installer'
                      ? 'bg-indigo-500/20 text-indigo-200'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {t.koonHub.installerTab}
                </button>
              </div>

              {hubTab === 'gui' ? (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                    <span className="text-zinc-200">{t.koonHub.noTerminalNote}</span>
                    <span className="ml-2 shrink-0 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-300">
                      GUI
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-zinc-300">
                    <span>{t.koonHub.gamingAppsNote}</span>
                    <span className="ml-2 shrink-0 font-mono text-[10px] text-cyan-300">1-Click</span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-zinc-400">
                    <span className="font-mono text-[10.5px]">{t.koonHub.watchErrorsNote}</span>
                    <span className="ml-2 h-2 w-2 shrink-0 rounded-full bg-emerald-400" />
                  </div>
                </div>
              ) : (
                <div className="space-y-2 text-xs">
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-200">
                      <PackageCheck className="h-3.5 w-3.5 text-indigo-400" />
                      <span>App.AppImage / .tar.gz</span>
                    </div>
                    <span className="rounded bg-indigo-500/20 px-2 py-0.5 text-[10px] font-semibold text-indigo-200">
                      {t.koonHub.installAction}
                    </span>
                  </div>
                  <p className="text-[11px] text-zinc-400">{t.koonHub.fuseFreeNote}</p>
                </div>
              )}
            </div>
          </div>

          {/* Card 3: ujust Power Commands */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1117]/80 p-4 backdrop-blur-xl transition-colors hover:border-indigo-400/30 sm:p-6 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/25 bg-violet-500/10 px-2.5 py-1 text-xs font-medium text-violet-300">
                <Terminal className="h-3.5 w-3.5" />
                <span>{t.ujust.badge}</span>
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{t.ujust.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.ujust.description}</p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-2">
              {t.ujust.commands.map((item) => (
                <div
                  key={item.cmd}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#09090B] px-3 py-2"
                >
                  <div className="min-w-0 flex-1">
                    <div className="truncate font-mono text-xs font-medium text-cyan-300">
                      {item.cmd}
                    </div>
                    <div className="truncate text-[11px] text-zinc-500">{item.desc}</div>
                  </div>
                  <CopyButton
                    text={item.cmd}
                    label={item.cmd}
                    copiedLabel={t.ujust.copied}
                    iconOnly
                    touchFriendly
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Card 4: Multi-GPU & Modern Hardware Ready */}
          <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-white/10 bg-[#0D1117]/80 p-4 backdrop-blur-xl transition-colors hover:border-emerald-400/30 sm:p-6 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>{t.hardware.badge}</span>
                </span>
                <span className="font-mono text-xs text-zinc-400">Wayland + Vulkan</span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {t.hardware.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {t.hardware.description}
              </p>
            </div>

            {/* Hardware Matrix */}
            <div className="mt-6 grid gap-2.5">
              {t.hardware.matrix.map((row) => (
                <div
                  key={row.vendor}
                  className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-[#09090B] px-3.5 py-3"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-white">{row.vendor}</div>
                    <div className="truncate font-mono text-[11px] text-zinc-400">{row.driver}</div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 5: Kōon Browser (WebHID) & PipeWire Pro Audio */}
          <div className="grid min-w-0 gap-5 rounded-2xl border border-white/10 bg-[#0D1117]/80 p-4 backdrop-blur-xl transition-colors hover:border-cyan-400/30 sm:p-6 lg:col-span-12 lg:grid-cols-2 lg:gap-8">
            {/* Kōon Browser */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-cyan-300">
                  <Globe className="h-3.5 w-3.5" />
                  <span>{t.browserAudio.browserBadge}</span>
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {t.browserAudio.browserTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {t.browserAudio.browserDescription}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {t.browserAudio.browserChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-cyan-200"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* PipeWire Audio */}
            <div className="flex flex-col justify-between border-t border-white/10 pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-2.5 py-1 text-xs font-medium text-indigo-300">
                  <AudioLines className="h-3.5 w-3.5" />
                  <span>{t.browserAudio.audioBadge}</span>
                </span>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {t.browserAudio.audioTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {t.browserAudio.audioDescription}
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {t.browserAudio.audioChips.map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-white/10 bg-[#09090B] px-2.5 py-1 font-mono text-[11px] text-indigo-200"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
