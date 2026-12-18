import {
  ArrowRight,
  AudioLines,
  Cpu,
  Download,
  Github,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { RELEASE_CONFIG } from '../config/releases';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import type { Translations } from '../i18n/translations';

interface HeroProps {
  t: Translations['hero'];
  release: ReleaseInfo;
}

export function Hero({ t, release }: HeroProps) {
  const specs = [
    {
      icon: Layers,
      accent: 'text-indigo-300 border-indigo-400/30 bg-indigo-500/12',
      label: t.specStrip.baseLabel,
      detail: t.specStrip.baseDetail,
    },
    {
      icon: Cpu,
      accent: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/12',
      label: t.specStrip.kernelLabel,
      detail: t.specStrip.kernelDetail,
    },
    {
      icon: AudioLines,
      accent: 'text-violet-300 border-violet-400/30 bg-violet-500/12',
      label: t.specStrip.audioLabel,
      detail: t.specStrip.audioDetail,
    },
    {
      icon: ShieldCheck,
      accent: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/12',
      label: t.specStrip.securityLabel,
      detail: t.specStrip.securityDetail,
    },
  ];

  return (
    <section
      id="top"
      className="relative overflow-x-clip pt-14 pb-18 sm:pt-24 sm:pb-28 lg:pt-28 lg:pb-32"
    >
      {/* Subtle Architectural Grid & Luminous Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle [mask-image:radial-gradient(ellipse_at_top,black_32%,transparent_76%)]"
      />
      <div
        aria-hidden="true"
        className="hero-spotlight pointer-events-none absolute -top-24 left-1/2 h-[540px] w-[min(1080px,150vw)] -translate-x-1/2 blur-[70px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Centered Flagship Stage */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-2">
            <a
              href={release.releaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-zinc-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-400/45 hover:bg-white/[0.08]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="rounded-md bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-emerald-300">
                {release.version}
              </span>
              <span className="h-3 w-px bg-white/15" />
              <span className="truncate text-zinc-300 group-hover:text-white">
                {t.releaseLabel}
              </span>
            </a>

            <a
              href={RELEASE_CONFIG.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] font-medium text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors hover:border-indigo-400/40 hover:text-indigo-200 sm:hidden"
            >
              by {RELEASE_CONFIG.authorHandle}
            </a>
          </div>

          <h1 className="mt-7 font-display text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] text-white sm:mt-8 sm:text-6xl lg:text-7xl lg:leading-[1.02]">
            {t.headlinePrefix}{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-cyan-200 to-emerald-300 bg-clip-text text-transparent">
              {t.headlineAccent}
            </span>
            {t.headlineSuffix ? ` ${t.headlineSuffix}` : ''}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-zinc-300/85 sm:mt-6 sm:text-lg sm:leading-relaxed">
            {t.subheadline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:mt-9 sm:flex-row sm:gap-4">
            <a
              href="#download"
              className="group inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-500 to-cyan-500 px-6 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_16px_36px_-10px_rgba(99,102,241,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.38),0_20px_42px_-10px_rgba(56,189,248,0.6)] sm:w-auto"
            >
              <Download className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
              <span>{t.primaryCta}</span>
              <ArrowRight className="h-4 w-4 opacity-85 transition-transform duration-200 group-hover:translate-x-0.5" />
            </a>

            <a
              href={RELEASE_CONFIG.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-interactive inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-zinc-200 hover:-translate-y-0.5 hover:border-white/25 hover:text-white sm:w-auto"
            >
              <Github className="h-4 w-4 text-zinc-400" />
              <span>{t.secondaryCta}</span>
            </a>
          </div>
        </div>

        {/* Wide High-Contrast System Architecture / Live Spec Strip */}
        <div className="mx-auto mt-12 max-w-6xl sm:mt-16">
          <div className="display-bezel overflow-hidden rounded-2xl">
            <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
              {specs.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className={`flex min-w-0 items-center gap-3.5 px-4 py-4 transition-colors hover:bg-white/[0.025] sm:px-5 sm:py-5 ${
                      idx >= 2 ? 'sm:border-t sm:border-white/10 lg:border-t-0' : ''
                    } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10 lg:border-l-0' : ''}`}
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${item.accent}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-bold text-white">
                        {item.label}
                      </div>
                      <div className="mt-0.5 break-words font-mono text-[11px] text-zinc-400">
                        {item.detail}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="section-divider absolute inset-x-0 bottom-0" />
    </section>
  );
}
