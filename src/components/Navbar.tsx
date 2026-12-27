import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { RELEASE_CONFIG } from '../config/releases';
import type { Language, Translations } from '../i18n/translations';
import { KoonLogo } from './KoonLogo';
import { RouteLink, type AppRoute, type Navigate } from './RouteLink';

interface NavbarProps {
  currentPath: AppRoute;
  onNavigate: Navigate;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: Translations['nav'];
}

const LANGUAGES: Language[] = ['en', 'tr'];

export function Navbar({ currentPath, onNavigate, lang, onChangeLang, t }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links: Array<{ to: AppRoute; hash?: string; label: string }> = [
    { to: '/', hash: 'editions', label: t.editions },
    { to: '/', hash: 'features', label: t.features },
    { to: '/apps', label: t.apps },
  ];

  function renderLinks(itemClassName: string) {
    return (
      <>
        {links.map((link) => {
          const active = !link.hash && currentPath === link.to;
          return (
            <RouteLink
              key={link.label}
              to={link.to}
              hash={link.hash}
              onNavigate={onNavigate}
              onClick={() => setMenuOpen(false)}
              aria-current={active ? 'page' : undefined}
              className={`${itemClassName} ${
                active
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              {link.label}
            </RouteLink>
          );
        })}
        <a
          href={RELEASE_CONFIG.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${itemClassName} text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface`}
        >
          {t.github}
        </a>
      </>
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-surface">
      <div className="container-page flex h-16 items-center gap-2 sm:gap-4">
        <RouteLink
          to="/"
          onNavigate={onNavigate}
          onClick={() => setMenuOpen(false)}
          className="mr-auto flex min-h-11 items-center gap-2.5 rounded-full text-lg font-bold tracking-tight whitespace-nowrap"
        >
          <KoonLogo size={28} />
          Kōon OS
        </RouteLink>

        <nav className="hidden items-center gap-1 md:flex" aria-label={t.primaryLabel}>
          {renderLinks(
            'inline-flex min-h-10 items-center rounded-full px-4 text-[15px] font-medium transition-colors duration-140',
          )}
        </nav>

        <div
          role="group"
          aria-label={t.languageLabel}
          className="flex rounded-full bg-surface-container p-1"
        >
          {LANGUAGES.map((code) => (
            <button
              key={code}
              type="button"
              lang={code}
              aria-pressed={lang === code}
              onClick={() => onChangeLang(code)}
              className={`min-h-9 min-w-10 rounded-full text-[13px] font-semibold transition-colors duration-140 ${
                lang === code
                  ? 'bg-secondary-container text-on-secondary-container'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              {code.toUpperCase()}
            </button>
          ))}
        </div>

        <RouteLink
          to="/"
          hash="download"
          onNavigate={onNavigate}
          className="btn btn-filled hidden min-h-11 px-5 py-2 md:inline-flex"
        >
          {t.download}
        </RouteLink>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? t.closeMenu : t.openMenu}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex size-11 items-center justify-center rounded-full text-on-surface hover:bg-surface-container-high md:hidden"
        >
          {menuOpen ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label={t.primaryLabel}
          className="animate-swap absolute inset-x-0 top-full flex flex-col gap-1 rounded-b-card bg-surface-container p-4 md:hidden"
        >
          {renderLinks('flex min-h-12 items-center rounded-full px-5 font-medium')}
          <RouteLink
            to="/"
            hash="download"
            onNavigate={onNavigate}
            onClick={() => setMenuOpen(false)}
            className="btn btn-filled mt-2"
          >
            {t.download}
          </RouteLink>
        </nav>
      )}
    </header>
  );
}
