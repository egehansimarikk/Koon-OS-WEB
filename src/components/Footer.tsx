import type { MouseEvent } from 'react';
import { ArrowUpRight, Coffee, Heart } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/releases';
import type { Translations } from '../i18n/translations';
import { KoonLogo } from './KoonLogo';
import type { AppRoute } from './Navbar';

interface FooterProps {
  t: Translations['footer'];
  version: string;
  onNavigate: (path: AppRoute, hash?: string) => void;
}

export function Footer({ t, version, onNavigate }: FooterProps) {
  function handleNavClick(event: MouseEvent<HTMLAnchorElement>, path: AppRoute, hash?: string) {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      onNavigate(path, hash);
    }
  }
  return (
    <footer className="relative overflow-x-clip bg-[#07080C]/90 py-12 sm:py-14">
      <div aria-hidden="true" className="section-divider absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="/"
                onClick={(e) => handleNavClick(e, '/', 'top')}
                className="inline-flex items-center gap-2.5 text-white"
              >
                <KoonLogo size={28} />
                <span className="font-display text-lg font-bold tracking-tight">
                  Kōon <span className="text-indigo-400">OS</span>
                </span>
              </a>
              <a
                href={RELEASE_CONFIG.authorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-400 transition-colors hover:border-indigo-400/40 hover:text-indigo-200"
              >
                by {RELEASE_CONFIG.authorHandle}
              </a>
            </div>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-zinc-400">{t.tagline}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{version}</span>
              <span className="text-zinc-600">·</span>
              <span>{RELEASE_CONFIG.fedoraBase}</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              {t.projectHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href="/#features"
                  onClick={(e) => handleNavClick(e, '/', 'features')}
                  className="transition-colors hover:text-white"
                >
                  {t.links.features}
                </a>
              </li>
              <li>
                <a
                  href="/#editions"
                  onClick={(e) => handleNavClick(e, '/', 'editions')}
                  className="transition-colors hover:text-white"
                >
                  {t.links.editions}
                </a>
              </li>
              <li>
                <a
                  href="/apps"
                  onClick={(e) => handleNavClick(e, '/apps')}
                  className="transition-colors hover:text-white"
                >
                  {t.links.apps}
                </a>
              </li>
              <li>
                <a
                  href="/#download"
                  onClick={(e) => handleNavClick(e, '/', 'download')}
                  className="transition-colors hover:text-white"
                >
                  {t.links.download}
                </a>
              </li>
            </ul>
          </div>

          {/* Repositories */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              {t.resourcesHeading}
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href={RELEASE_CONFIG.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>{t.links.repo}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </li>
              <li>
                <a
                  href={RELEASE_CONFIG.koonShellUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>{t.links.koonShell}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </li>
              <li>
                <a
                  href={RELEASE_CONFIG.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-white"
                >
                  <span>{t.links.releases}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Community Support */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-zinc-300 uppercase">
              {t.supportHeading}
            </h3>
            <div className="mt-3 flex flex-col gap-2.5">
              <a
                href={RELEASE_CONFIG.kofiUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-interactive inline-flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-200 hover:-translate-y-0.5 hover:border-cyan-400/45 hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Coffee className="h-4 w-4 text-cyan-400" />
                  <span>{t.links.kofi}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
              </a>

              <a
                href={RELEASE_CONFIG.kreosusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-interactive inline-flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-zinc-200 hover:-translate-y-0.5 hover:border-indigo-400/45 hover:text-white"
              >
                <span className="inline-flex items-center gap-2">
                  <Heart className="h-4 w-4 text-indigo-400" />
                  <span>{t.links.kreosus}</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <span>
            <span className="font-semibold text-zinc-300">Kōon OS by </span>
            <a
              href={RELEASE_CONFIG.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-indigo-300 transition-colors hover:text-cyan-300"
            >
              {RELEASE_CONFIG.authorHandle}
            </a>{' '}
            · {t.copyrightSuffix}
          </span>
          <span className="font-mono">{t.builtWith}</span>
        </div>
      </div>
    </footer>
  );
}
