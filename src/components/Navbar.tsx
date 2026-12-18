import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Download, Menu, X } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/releases';
import type { Language, Translations } from '../i18n/translations';
import { KoonLogo } from './KoonLogo';

export type AppRoute = '/' | '/apps' | '/404';

interface NavbarProps {
  currentPath: AppRoute;
  onNavigate: (path: AppRoute, hash?: string) => void;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: Translations['nav'];
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0;
}

export function Navbar({ currentPath, onNavigate, lang, onChangeLang, t }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);

  function handleNavClick(
    event: MouseEvent<HTMLAnchorElement>,
    path: AppRoute,
    hash?: string,
    closeDrawer = false,
  ) {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    if (closeDrawer) closeMenu();
    onNavigate(path, hash);
  }

  const isAppsActive = currentPath === '/apps';

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#08090D]/80 shadow-[inset_0_-1px_0_rgba(255,255,255,0.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-2.5">
          <a
            href="/"
            onClick={(e) => handleNavClick(e, '/', 'top')}
            className="group flex shrink-0 items-center gap-2.5 text-white transition-opacity hover:opacity-90"
          >
            <KoonLogo size={30} className="transition-transform duration-200 group-hover:scale-105" />
            <span className="font-display text-lg font-bold tracking-tight whitespace-nowrap">
              Kōon <span className="text-indigo-400">OS</span>
            </span>
          </a>
          <a
            href={RELEASE_CONFIG.authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] font-medium text-zinc-400 transition-colors hover:border-indigo-400/40 hover:text-indigo-200"
          >
            by {RELEASE_CONFIG.authorHandle}
          </a>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-1.5 md:flex" aria-label="Primary">
          <a
            href="/#features"
            onClick={(e) => handleNavClick(e, '/', 'features')}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            {t.features}
          </a>
          <a
            href="/#editions"
            onClick={(e) => handleNavClick(e, '/', 'editions')}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            {t.editions}
          </a>
          <a
            href="/apps"
            onClick={(e) => handleNavClick(e, '/apps')}
            aria-current={isAppsActive ? 'page' : undefined}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${
              isAppsActive
                ? 'bg-indigo-500/15 text-indigo-200 ring-1 ring-indigo-400/30'
                : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
            }`}
          >
            {t.apps}
          </a>
          <a
            href="/#download"
            onClick={(e) => handleNavClick(e, '/', 'download')}
            className="rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            {t.download}
          </a>
          <a
            href={RELEASE_CONFIG.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-sm font-medium text-zinc-400 transition-colors hover:bg-white/[0.05] hover:text-white"
          >
            <span>{t.github}</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
          </a>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 md:flex">
          {/* EN / TR Switcher */}
          <div
            className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/35'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('tr')}
              className={`rounded-full px-2.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                lang === 'tr'
                  ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-500/35'
                  : 'text-zinc-400 hover:text-zinc-200'
              }`}
            >
              TR
            </button>
          </div>

          <a
            href="/#download"
            onClick={(e) => handleNavClick(e, '/', 'download')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-indigo-500 to-cyan-500 px-3.5 py-1.5 text-xs font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_20px_-6px_rgba(99,102,241,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_12px_24px_-6px_rgba(56,189,248,0.5)]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.downloadCta}</span>
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex shrink-0 items-center gap-2 md:hidden">
          <div
            className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] p-0.5"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`min-h-[38px] rounded-full px-2.5 text-xs font-semibold cursor-pointer ${
                lang === 'en' ? 'bg-indigo-500 text-white' : 'text-zinc-400'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('tr')}
              className={`min-h-[38px] rounded-full px-2.5 text-xs font-semibold cursor-pointer ${
                lang === 'tr' ? 'bg-indigo-500 text-white' : 'text-zinc-400'
              }`}
            >
              TR
            </button>
          </div>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.closeMenu : t.openMenu}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-zinc-200 hover:bg-white/10 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0D1117]/95 px-4 py-4 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1.5">
            <a
              href="/#features"
              onClick={(e) => handleNavClick(e, '/', 'features', true)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              {t.features}
            </a>
            <a
              href="/#editions"
              onClick={(e) => handleNavClick(e, '/', 'editions', true)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              {t.editions}
            </a>
            <a
              href="/apps"
              onClick={(e) => handleNavClick(e, '/apps', undefined, true)}
              aria-current={isAppsActive ? 'page' : undefined}
              className={`flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium ${
                isAppsActive
                  ? 'bg-indigo-500/15 text-indigo-200 ring-1 ring-indigo-400/30'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              {t.apps}
            </a>
            <a
              href="/#download"
              onClick={(e) => handleNavClick(e, '/', 'download', true)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              {t.download}
            </a>
            <a
              href={RELEASE_CONFIG.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex min-h-[44px] items-center justify-between rounded-lg px-3 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
            >
              <span>{t.github}</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-500" />
            </a>
            <a
              href={RELEASE_CONFIG.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="flex min-h-[44px] items-center justify-between rounded-lg px-3 font-mono text-xs text-zinc-400 hover:bg-white/5 hover:text-indigo-200"
            >
              <span>by {RELEASE_CONFIG.authorHandle}</span>
              <ArrowUpRight className="h-4 w-4 text-zinc-500" />
            </a>
            <a
              href="/#download"
              onClick={(e) => handleNavClick(e, '/', 'download', true)}
              className="mt-2 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 text-sm font-semibold text-white"
            >
              <Download className="h-4 w-4" />
              <span>{t.downloadCta}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
