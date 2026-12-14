import { useEffect, useState } from 'react';
import { BentoFeatures } from './components/BentoFeatures';
import { DownloadSection } from './components/DownloadSection';
import { EditionsShowcase } from './components/EditionsShowcase';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import type { EditionId } from './config/releases';
import { useIsoMetadata } from './hooks/useIsoMetadata';
import { useLatestRelease } from './hooks/useLatestRelease';
import { TRANSLATIONS, type Language } from './i18n/translations';

const LANG_STORAGE_KEY = 'koon_os_lang';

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

  const [selectedEdition, setSelectedEdition] = useState<EditionId>('kde');
  const githubRelease = useLatestRelease();
  const isoMetadata = useIsoMetadata();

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
        <Navbar lang={lang} onChangeLang={setLang} t={t.nav} />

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

          <DownloadSection
            t={t.download}
            editionNames={t.editions.items}
            selectedEdition={selectedEdition}
            onSelectEdition={setSelectedEdition}
            release={release}
            isoMeta={isoMetadata.editions}
          />
        </main>

        <Footer t={t.footer} version={release.version} />
      </div>
    </div>
  );
}

export default App;
