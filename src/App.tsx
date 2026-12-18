import { useEffect, useState } from 'react';
import { AppsPage } from './components/AppsPage';
import { AppsTeaser } from './components/AppsTeaser';
import { BentoFeatures } from './components/BentoFeatures';
import { DownloadSection } from './components/DownloadSection';
import { EditionsShowcase } from './components/EditionsShowcase';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar, type AppRoute } from './components/Navbar';
import { NotFound } from './components/NotFound';
import type { EditionId } from './config/releases';
import { useIsoMetadata } from './hooks/useIsoMetadata';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useLatestRelease } from './hooks/useLatestRelease';
import { TRANSLATIONS, type Language } from './i18n/translations';

const LANG_STORAGE_KEY = 'koon_os_lang';

function getRouteFromLocation(): AppRoute {
  const path = window.location.pathname;
  if (path === '/apps' || path.startsWith('/apps/')) return '/apps';
  if (path === '/' || path === '/index.html') return '/';
  return '/404';
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'en' || saved === 'tr') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'en';
  });

  const [route, setRoute] = useState<AppRoute>(() => getRouteFromLocation());
  const [selectedEdition, setSelectedEdition] = useState<EditionId>('kde');
  const githubRelease = useLatestRelease();
  const isoMetadata = useIsoMetadata();

  useEffect(() => {
    const handlePopState = () => {
      setRoute(getRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (route === '/apps') {
      document.title =
        lang === 'tr'
          ? 'Uygulamalar — Kōon OS Ekosistemi'
          : 'Apps — Kōon OS Ecosystem';
    } else if (route === '/404') {
      document.title = lang === 'tr' ? '404 — Sayfa bulunamadı' : '404 — Page not found';
    } else {
      document.title = 'Kōon OS — Atomic, Immutable Fedora bootc Linux';
    }
  }, [route, lang]);

  const release = githubRelease.isLive
    ? githubRelease
    : isoMetadata.manifestVersion
      ? {
          version: isoMetadata.manifestVersion,
          releaseUrl: isoMetadata.manifestReleaseUrl || githubRelease.releaseUrl,
          isLive: true,
        }
      : githubRelease;

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  useScrollReveal(route);

  const t = TRANSLATIONS[lang];

  function handleNavigate(target: AppRoute, hash?: string) {
    const nextUrl =
      hash && hash !== 'top'
        ? target === '/'
          ? `/#${hash}`
          : `${target}#${hash}`
        : target;

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState(null, '', nextUrl);
    }

    const switchingRoute = route !== target;
    setRoute(target);

    if (!hash || hash === 'top') {
      window.scrollTo({ top: 0, behavior: switchingRoute ? 'instant' : 'smooth' });
      return;
    }

    window.setTimeout(
      () => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      },
      switchingRoute ? 50 : 0,
    );
  }

  function handleJumpToDownload(id: EditionId) {
    setSelectedEdition(id);
    const target = document.getElementById('download');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  return (
    <div className="bg-atmosphere relative min-h-screen overflow-x-clip text-zinc-100">
      <div
        aria-hidden="true"
        className="bg-noise-subtle pointer-events-none fixed inset-0 z-0"
      />
      <div className="relative z-10">
        <Navbar
          currentPath={route}
          onNavigate={handleNavigate}
          lang={lang}
          onChangeLang={setLang}
          t={t.nav}
        />

        {route === '/404' ? (
          <NotFound lang={lang} onHome={() => handleNavigate('/')} />
        ) : route === '/apps' ? (
          <AppsPage
            t={t.apps}
            lang={lang}
            onBackHome={() => handleNavigate('/')}
          />
        ) : (
          <main>
            <Hero t={t.hero} release={release} />

            <EditionsShowcase
              t={t.editions}
              lightboxCopy={t.lightbox}
              selectedEdition={selectedEdition}
              onSelectEdition={setSelectedEdition}
              onJumpToDownload={handleJumpToDownload}
            />

            <BentoFeatures t={t.features} />

            <AppsTeaser
              t={t.appsTeaser}
              appItems={t.apps.items}
              onNavigateApps={() => handleNavigate('/apps')}
            />

            <DownloadSection
              t={t.download}
              editionNames={t.editions.items}
              selectedEdition={selectedEdition}
              onSelectEdition={setSelectedEdition}
              release={release}
              isoMeta={isoMetadata.editions}
            />
          </main>
        )}

        <Footer t={t.footer} version={release.version} onNavigate={handleNavigate} />
      </div>
    </div>
  );
}

export default App;
