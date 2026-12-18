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
import { RELEASE_CONFIG } from '../config/releases';
import type { Translations } from '../i18n/translations';
import { CopyButton } from './CopyButton';

interface BentoFeaturesProps {
  t: Translations['features'];
}

export function BentoFeatures({ t }: BentoFeaturesProps) {
  const [hubTab, setHubTab] = useState<'gui' | 'installer'>('gui');
  const [activeUjustCmd, setActiveUjustCmd] = useState<string>(
    t.ujust.commands[0]?.cmd ?? 'ujust koon-update',
  );

  const selectedRecipe =
    t.ujust.commands.find((c) => c.cmd === activeUjustCmd) ?? t.ujust.commands[0];
  const selectedOutput =
    (selectedRecipe && t.ujust.outputs[selectedRecipe.cmd]) ?? [];

  return (
    <section id="features" className="relative overflow-x-clip py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-emerald-300 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <Layers className="h-3.5 w-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {t.title}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">{t.subtitle}</p>
        </div>

        {/* Asymmetric 12-Column Bento Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:gap-5 lg:grid-cols-12">
          {/* Card 1 (Tall Hero Feature): Immutable Fedora bootc Core + Layered Stack Diagram */}
          <div className="glass-card glass-card-interactive relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 hover:border-indigo-400/45 sm:p-6 lg:col-span-5 lg:row-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 h-60 w-60 rounded-full bg-indigo-500/15 blur-3xl"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/12 px-2.5 py-1 text-xs font-medium text-indigo-300">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{t.bootc.badge}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                  <RotateCcw className="h-3 w-3" />
                  <span>{t.bootc.stackLayers.rollbackBadge}</span>
                </span>
              </div>

              <h3 className="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
                {t.bootc.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.bootc.description}</p>
            </div>

            {/* Visual Layered Stack Diagram */}
            <div className="relative my-6 rounded-xl border border-white/10 bg-[#07090E]/90 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="flex flex-col items-stretch">
                {/* Layer 3: Desktop Layer */}
                <div className="rounded-xl border border-cyan-400/30 bg-gradient-to-r from-cyan-500/12 to-indigo-500/10 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold text-white">
                      {t.bootc.stackLayers.desktopTitle}
                    </span>
                    <span className="rounded bg-cyan-500/20 px-1.5 py-0.5 font-mono text-[10px] text-cyan-200">
                      Wayland
                    </span>
                  </div>
                  <div className="mt-1 break-words font-mono text-[11px] text-cyan-200/80">
                    {t.bootc.stackLayers.desktopMeta}
                  </div>
                </div>

                {/* SVG Connector */}
                <div className="flex justify-center py-1" aria-hidden="true">
                  <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
                    <path
                      d="M12 20V3M12 3L7 8M12 3L17 8"
                      stroke="url(#stackGrad1)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient id="stackGrad1" x1="12" y1="20" x2="12" y2="3" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#6366F1" stopOpacity="0.45" />
                        <stop offset="1" stopColor="#22D3EE" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Layer 2: Kōon Kernel */}
                <div className="rounded-xl border border-indigo-400/35 bg-gradient-to-r from-indigo-500/15 to-violet-500/10 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold text-white">
                      {t.bootc.stackLayers.kernelTitle}
                    </span>
                    <span className="rounded bg-indigo-500/20 px-1.5 py-0.5 font-mono text-[10px] text-indigo-200">
                      {RELEASE_CONFIG.kernel}
                    </span>
                  </div>
                  <div className="mt-1 break-words font-mono text-[11px] text-indigo-200/85">
                    {t.bootc.stackLayers.kernelMeta}
                  </div>
                </div>

                {/* SVG Connector */}
                <div className="flex justify-center py-1" aria-hidden="true">
                  <svg width="24" height="22" viewBox="0 0 24 22" fill="none">
                    <path
                      d="M12 20V3M12 3L7 8M12 3L17 8"
                      stroke="url(#stackGrad2)"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <defs>
                      <linearGradient id="stackGrad2" x1="12" y1="20" x2="12" y2="3" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#10B981" stopOpacity="0.45" />
                        <stop offset="1" stopColor="#818CF8" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>

                {/* Layer 1: Fedora 45 Base */}
                <div className="rounded-xl border border-emerald-400/35 bg-gradient-to-r from-emerald-500/12 to-teal-500/8 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-xs font-bold text-white">
                      {t.bootc.stackLayers.baseTitle}
                    </span>
                    <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] text-emerald-200">
                      {t.bootc.verifiedLabel}
                    </span>
                  </div>
                  <div className="mt-1 break-words font-mono text-[11px] text-emerald-200/85">
                    {t.bootc.stackLayers.baseMeta}
                  </div>
                </div>
              </div>
            </div>

            {/* Active vs Rollback Deployment Slots */}
            <div className="relative grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/[0.08] p-3 shadow-[inset_0_1px_0_rgba(16,185,129,0.18)]">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-300">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                    <span>{t.bootc.activeSlot}</span>
                  </span>
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                </div>
                <div className="mt-1.5 break-words font-mono text-[11px] text-zinc-100">
                  slot-0 · :latest
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#080A0F]/85 p-3">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-zinc-300">{t.bootc.rollbackSlot}</span>
                  <RotateCcw className="h-3.5 w-3.5 text-cyan-400" />
                </div>
                <div className="mt-1.5 break-words font-mono text-[11px] text-cyan-300">
                  {t.bootc.instantLabel}
                </div>
              </div>
            </div>
          </div>

          {/* Card 2 (Wide Interactive Terminal): ujust Power Commands Switcher */}
          <div className="glass-card glass-card-interactive relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 hover:border-violet-400/45 sm:p-6 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full bg-violet-500/12 blur-3xl"
            />
            <div className="relative">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/12 px-2.5 py-1 text-xs font-medium text-violet-300">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{t.ujust.badge}</span>
                </span>
                <span className="font-mono text-[11px] text-zinc-400">{t.ujust.terminalTitle}</span>
              </div>
              <h3 className="mt-3.5 font-display text-xl font-bold text-white">{t.ujust.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">{t.ujust.description}</p>
            </div>

            <div className="relative mt-5 space-y-3">
              {/* Command Selector Pills */}
              <div className="flex flex-wrap gap-1.5">
                {t.ujust.commands.map((item) => {
                  const active = selectedRecipe?.cmd === item.cmd;
                  return (
                    <button
                      key={item.cmd}
                      type="button"
                      onClick={() => setActiveUjustCmd(item.cmd)}
                      className={`min-h-[34px] rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium transition-all cursor-pointer ${
                        active
                          ? 'border-cyan-400/50 bg-cyan-500/18 text-cyan-200 shadow-[0_0_16px_-6px_rgba(34,211,238,0.6)]'
                          : 'border-white/10 bg-[#080A0F]/80 text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                      }`}
                    >
                      {item.cmd.replace('ujust ', '')}
                    </button>
                  );
                })}
              </div>

              {/* Live Output Terminal Window */}
              {selectedRecipe && (
                <div className="overflow-hidden rounded-xl border border-white/12 bg-[#07090E] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-rose-500/75" />
                        <span className="h-2 w-2 rounded-full bg-amber-400/75" />
                        <span className="h-2 w-2 rounded-full bg-emerald-400/75" />
                      </div>
                      <span className="break-words font-mono text-[11px] text-zinc-400">
                        {selectedRecipe.desc}
                      </span>
                    </div>
                    <CopyButton
                      text={selectedRecipe.cmd}
                      label={selectedRecipe.cmd}
                      copiedLabel={t.ujust.copied}
                      iconOnly
                      touchFriendly
                    />
                  </div>

                  <div
                    key={selectedRecipe.cmd}
                    className="animate-fade-swap space-y-1.5 p-3.5 font-mono text-[11.5px] leading-relaxed sm:p-4"
                  >
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-emerald-400">egehan@koon-os</span>
                      <span className="text-zinc-600">$</span>
                      <span className="font-semibold text-cyan-300">{selectedRecipe.cmd}</span>
                    </div>
                    {selectedOutput.map((line, index) => (
                      <div key={line} className="flex gap-2 text-zinc-300">
                        <span className="shrink-0 text-indigo-400/80">[{index + 1}]</span>
                        <span className="min-w-0 break-words">{line}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Card 3 (Wide Audio Visual): PipeWire & Kōon DSP Parametric EQ SVG */}
          <div className="glass-card glass-card-interactive relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 hover:border-cyan-400/45 sm:p-6 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-20 h-56 w-56 rounded-full bg-cyan-500/12 blur-3xl"
            />
            <div className="relative flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/12 px-2.5 py-1 text-xs font-medium text-indigo-300">
                  <AudioLines className="h-3.5 w-3.5" />
                  <span>{t.browserAudio.audioBadge}</span>
                </span>
                <h3 className="mt-3.5 font-display text-xl font-bold text-white">
                  {t.browserAudio.audioTitle}
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
                  {t.browserAudio.audioDescription}
                </p>
              </div>
              <span className="shrink-0 self-start rounded-md border border-cyan-400/25 bg-cyan-500/10 px-2.5 py-1 font-mono text-[10.5px] text-cyan-300">
                {t.browserAudio.dspLatencyLabel}
              </span>
            </div>

            {/* Glowing Parametric EQ Frequency-Response SVG */}
            <div className="relative mt-5 overflow-hidden rounded-xl border border-white/10 bg-[#07090E]/95 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 font-mono text-[10px] text-zinc-400">
                <span className="whitespace-nowrap text-cyan-300">{t.browserAudio.dspCurveLabel}</span>
                <span className="whitespace-nowrap">20 Hz – 20 kHz · 48 / 192 kHz</span>
              </div>
              <svg
                viewBox="0 0 640 150"
                className="h-auto w-full"
                role="img"
                aria-label={t.browserAudio.dspCurveLabel}
              >
                <defs>
                  <linearGradient id="eqStroke" x1="0" y1="0" x2="640" y2="0" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#818CF8" />
                    <stop offset="50%" stopColor="#22D3EE" />
                    <stop offset="100%" stopColor="#34D399" />
                  </linearGradient>
                  <linearGradient id="eqFill" x1="0" y1="20" x2="0" y2="140" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.32" />
                    <stop offset="70%" stopColor="#6366F1" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Analyzer Grid Lines */}
                {[36, 75, 114].map((y) => (
                  <line
                    key={y}
                    x1="16"
                    y1={y}
                    x2="624"
                    y2={y}
                    stroke="rgba(255,255,255,0.07)"
                    strokeDasharray={y === 75 ? undefined : '3 4'}
                  />
                ))}
                {[64, 176, 296, 424, 548].map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1="14"
                    x2={x}
                    y2="130"
                    stroke="rgba(255,255,255,0.06)"
                  />
                ))}

                {/* Filled Area Under EQ Curve */}
                <path
                  d="M 16 86 C 58 84, 88 46, 134 46 C 180 46, 204 94, 256 94 C 308 94, 344 68, 396 66 C 454 64, 488 38, 534 40 C 574 42, 598 70, 624 78 L 624 130 L 16 130 Z"
                  fill="url(#eqFill)"
                />

                {/* Parametric Frequency Response Curve */}
                <path
                  d="M 16 86 C 58 84, 88 46, 134 46 C 180 46, 204 94, 256 94 C 308 94, 344 68, 396 66 C 454 64, 488 38, 534 40 C 574 42, 598 70, 624 78"
                  fill="none"
                  stroke="url(#eqStroke)"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  className="eq-glow"
                />

                {/* Parametric Band Nodes */}
                {[
                  { cx: 134, cy: 46, color: '#818CF8' },
                  { cx: 256, cy: 94, color: '#38BDF8' },
                  { cx: 396, cy: 66, color: '#22D3EE' },
                  { cx: 534, cy: 40, color: '#34D399' },
                ].map((pt) => (
                  <g key={`${pt.cx}-${pt.cy}`}>
                    <circle cx={pt.cx} cy={pt.cy} r="9" fill={pt.color} fillOpacity="0.18" />
                    <circle cx={pt.cx} cy={pt.cy} r="4.2" fill="#09090B" stroke={pt.color} strokeWidth="2.2" />
                  </g>
                ))}

                {/* Frequency Scale Labels */}
                <text x="64" y="144" textAnchor="middle" fill="rgba(161,161,170,0.75)" fontSize="10" fontFamily="monospace">
                  32 Hz
                </text>
                <text x="176" y="144" textAnchor="middle" fill="rgba(161,161,170,0.75)" fontSize="10" fontFamily="monospace">
                  125 Hz
                </text>
                <text x="296" y="144" textAnchor="middle" fill="rgba(161,161,170,0.75)" fontSize="10" fontFamily="monospace">
                  500 Hz
                </text>
                <text x="424" y="144" textAnchor="middle" fill="rgba(161,161,170,0.75)" fontSize="10" fontFamily="monospace">
                  2 kHz
                </text>
                <text x="548" y="144" textAnchor="middle" fill="rgba(161,161,170,0.75)" fontSize="10" fontFamily="monospace">
                  8 kHz
                </text>
              </svg>
            </div>

            <div className="relative mt-4 flex flex-wrap gap-2">
              {t.browserAudio.audioChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-indigo-400/20 bg-[#080A0F]/90 px-2.5 py-1 font-mono text-[11px] text-indigo-200"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>

          {/* Card 4: Kōon Hub (GUI-First, Built in Rust) */}
          <div className="glass-card glass-card-interactive relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 hover:border-cyan-400/45 sm:p-6 lg:col-span-5">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -left-20 h-48 w-48 rounded-full bg-cyan-500/12 blur-3xl"
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/12 px-2.5 py-1 text-xs font-medium text-cyan-300">
                  <Wrench className="h-3.5 w-3.5" />
                  <span>{t.koonHub.badge}</span>
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  TR / EN
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">{t.koonHub.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{t.koonHub.description}</p>
            </div>

            {/* Interactive Mini Kōon Hub Widget */}
            <div className="relative mt-6 rounded-xl border border-white/10 bg-[#080A0F]/90 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
              <div className="mb-3 flex gap-1.5 rounded-lg border border-white/5 bg-white/[0.03] p-1">
                <button
                  type="button"
                  onClick={() => setHubTab('gui')}
                  className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    hubTab === 'gui'
                      ? 'bg-cyan-500/20 text-cyan-200 ring-1 ring-cyan-400/30 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {t.koonHub.guiTab}
                </button>
                <button
                  type="button"
                  onClick={() => setHubTab('installer')}
                  className={`flex-1 rounded-md px-2.5 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    hubTab === 'installer'
                      ? 'bg-indigo-500/20 text-indigo-200 ring-1 ring-indigo-400/30 shadow-sm'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {t.koonHub.installerTab}
                </button>
              </div>

              {hubTab === 'gui' ? (
                <div key="gui" className="animate-fade-swap space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2">
                    <span className="min-w-0 text-zinc-200">{t.koonHub.noTerminalNote}</span>
                    <span className="shrink-0 rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                      GUI
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-zinc-300">
                    <span className="min-w-0">{t.koonHub.gamingAppsNote}</span>
                    <span className="shrink-0 rounded bg-cyan-500/15 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-300">
                      1-Click
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-zinc-400">
                    <span className="min-w-0 truncate font-mono text-[10.5px]">
                      {t.koonHub.watchErrorsNote}
                    </span>
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                    </span>
                  </div>
                </div>
              ) : (
                <div key="installer" className="animate-fade-swap space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5">
                    <div className="flex min-w-0 items-center gap-2 font-mono text-[11px] text-zinc-200">
                      <PackageCheck className="h-3.5 w-3.5 shrink-0 text-indigo-400" />
                      <span className="truncate">App.AppImage / .tar.gz</span>
                    </div>
                    <span className="shrink-0 rounded bg-indigo-500/25 px-2 py-0.5 text-[10px] font-semibold text-indigo-200 ring-1 ring-indigo-400/30">
                      {t.koonHub.installAction}
                    </span>
                  </div>
                  <p className="px-1 text-[11px] leading-relaxed text-zinc-400">
                    {t.koonHub.fuseFreeNote}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Card 5: Multi-GPU & Modern Hardware Ready */}
          <div className="glass-card glass-card-interactive relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 hover:border-emerald-400/45 sm:p-6 lg:col-span-7">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-emerald-500/10 blur-3xl"
            />
            <div className="relative">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-1 text-xs font-medium text-emerald-300">
                  <Cpu className="h-3.5 w-3.5" />
                  <span>{t.hardware.badge}</span>
                </span>
                <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300">
                  Wayland + Vulkan
                </span>
              </div>
              <h3 className="mt-4 font-display text-xl font-bold text-white">
                {t.hardware.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {t.hardware.description}
              </p>
            </div>

            {/* Hardware Matrix (2x2 on sm+) */}
            <div className="relative mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {t.hardware.matrix.map((row) => (
                <div
                  key={row.vendor}
                  className="flex min-w-0 items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-[#080A0F]/90 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-emerald-400/30"
                >
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-white">{row.vendor}</div>
                    <div className="mt-0.5 break-words font-mono text-[11px] text-zinc-400">
                      {row.driver}
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/12 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Card 6: Kōon Browser & Non-Root WebHID Spotlight */}
          <div className="glass-card glass-card-interactive relative flex min-w-0 flex-col justify-between gap-5 overflow-hidden rounded-2xl p-4 hover:border-cyan-400/45 sm:p-6 lg:col-span-12 lg:flex-row lg:items-center">
            <div className="max-w-2xl min-w-0">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/12 px-2.5 py-1 text-xs font-medium text-cyan-300">
                <Globe className="h-3.5 w-3.5" />
                <span>{t.browserAudio.browserBadge}</span>
              </span>
              <h3 className="mt-3.5 font-display text-xl font-bold text-white">
                {t.browserAudio.browserTitle}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                {t.browserAudio.browserDescription}
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2 lg:max-w-md lg:justify-end">
              {t.browserAudio.browserChips.map((chip) => (
                <span
                  key={chip}
                  className="rounded-lg border border-cyan-400/20 bg-[#080A0F]/90 px-3 py-1.5 font-mono text-[11px] text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="section-divider absolute inset-x-0 bottom-0" />
    </section>
  );
}
