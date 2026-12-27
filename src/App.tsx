import { useEffect, useState } from 'react';
import { AppsPage } from './components/AppsPage';
import { AppsTeaser } from './components/AppsTeaser';
import { DownloadSection } from './components/DownloadSection';
import { EditionsShowcase } from './components/EditionsShowcase';
import { Features } from './components/Features';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import type { AppRoute } from './components/RouteLink';
import type { EditionId } from './config/releases';
import { useIsoMetadata } from './hooks/useIsoMetadata';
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
      document.title = `${TRANSLATIONS[lang].apps.title} | Kōon OS`;
    } else if (route === '/404') {
      document.title = `${TRANSLATIONS[lang].notFound.title} | Kōon OS`;
    } else {
      document.title = `Kōon OS | ${TRANSLATIONS[lang].hero.headline.replace(/\.$/, '')}`;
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
      window.scrollTo({ top: 0, behavior: switchingRoute ? 'instant' : 'auto' });
      return;
    }

    window.setTimeout(
      () => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ block: 'start' });
        }
      },
      switchingRoute ? 50 : 0,
    );
  }

  return (
    <>
      <Navbar
        currentPath={route}
        onNavigate={handleNavigate}
        lang={lang}
        onChangeLang={setLang}
        t={t.nav}
      />

      {route === '/404' ? (
        <NotFound t={t.notFound} onNavigate={handleNavigate} />
      ) : route === '/apps' ? (
        <AppsPage t={t.apps} lang={lang} onNavigate={handleNavigate} />
      ) : (
        <main>
          <Hero t={t.hero} release={release} onNavigate={handleNavigate} />
          <EditionsShowcase
            t={t.editions}
            lightboxCopy={t.lightbox}
            selectedEdition={selectedEdition}
            onSelectEdition={setSelectedEdition}
            onJumpToDownload={() => handleNavigate('/', 'download')}
          />
          <Features t={t.features} />
          <AppsTeaser
            t={t.appsTeaser}
            appCopy={t.apps}
            screenshotAlt={t.editions.screenshots['shell-audio'].caption}
            onNavigate={handleNavigate}
          />
          <DownloadSection
            t={t.download}
            editionCopy={t.editions.items}
            selectedEdition={selectedEdition}
            onSelectEdition={setSelectedEdition}
            release={release}
            isoMeta={isoMetadata.editions}
          />
        </main>
      )}

      <Footer t={t.footer} version={release.version} onNavigate={handleNavigate} />
    </>
  );
}

export default App;
