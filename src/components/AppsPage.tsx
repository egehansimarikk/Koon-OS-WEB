import { useState } from 'react';
import { ArrowLeft, ChevronDown, Download } from 'lucide-react';
import { APP_CATALOG, type AppCatalogItem, type PackageFormat } from '../config/apps';
import { useAppsManifest, type AppReleaseEntry } from '../hooks/useAppsManifest';
import type { Language, Translations } from '../i18n/translations';
import { RouteLink, type Navigate } from './RouteLink';

interface AppsPageProps {
  t: Translations['apps'];
  lang: Language;
  onNavigate: Navigate;
}

const FORMAT_PRIORITY: Record<PackageFormat, number> = {
  'tar.gz': 0,
  appimage: 1,
  rpm: 2,
  deb: 3,
  'pkg.tar.zst': 4,
  pkgbuild: 5,
  exe: 6,
  msi: 7,
  dmg: 8,
  other: 9,
};

function formatDate(
  value: string | undefined,
  lang: Language,
  options: Intl.DateTimeFormatOptions,
): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', options).format(parsed);
}

function AppSkeleton() {
  return (
    <div className="h-[420px] rounded-card bg-surface-container-low p-5 sm:p-8" aria-hidden="true">
      <div className="flex gap-5">
        <div className="size-16 rounded-inner bg-surface-container-high" />
        <div className="space-y-3 pt-2">
          <div className="h-5 w-32 rounded-full bg-surface-container-high" />
          <div className="h-4 w-44 rounded-full bg-surface-container-high" />
        </div>
      </div>
    </div>
  );
}

interface AppCardProps {
  app: AppCatalogItem;
  entry: AppReleaseEntry | undefined;
  t: Translations['apps'];
  lang: Language;
}

function AppCard({ app, entry, t, lang }: AppCardProps) {
  const [notesOpen, setNotesOpen] = useState(false);
  const copy = t.items[app.id];
  const assets = [...(entry?.assets ?? [])].sort(
    (a, b) =>
      (FORMAT_PRIORITY[a.format] ?? 99) - (FORMAT_PRIORITY[b.format] ?? 99) ||
      a.name.localeCompare(b.name),
  );
  const published = formatDate(entry?.published_at, lang, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
  const notes = entry?.body?.trim() ?? '';
  const notesId = `notes-${app.id}`;

  return (
    <article className="flex min-w-0 flex-col rounded-card bg-surface-container-low p-5 sm:p-8">
      <div className="flex items-center gap-4 sm:gap-5">
        <img src={app.iconUrl} alt="" width={64} height={64} className="size-16 shrink-0 object-contain" />
        <div className="min-w-0">
          <h2 className="text-xl font-bold tracking-[-0.01em]">{app.name}</h2>
          <p className="text-[15px] text-on-surface-variant">{copy.category}</p>
        </div>
        {entry?.tag_name && (
          <span className="ml-auto shrink-0 rounded-full bg-surface-container-high px-3 py-1 text-[13px] font-medium tabular-nums">
            {entry.tag_name}
          </span>
        )}
      </div>

      <p className="mt-5 max-w-[60ch] leading-relaxed">{copy.description}</p>
      <p className="mt-3 text-sm text-on-surface-variant tabular-nums">
        {app.techTags.join(', ')}
        {published && `. ${t.publishedLabel}: ${published}`}
      </p>
      {entry?.stale && <p className="mt-2 text-sm text-primary">{t.cachedNotice}</p>}

      <div className="mt-6 mb-5">
        {assets.length > 0 ? (
          <>
            <h3 className="mb-2 text-[15px] font-semibold">{t.packagesLabel}</h3>
            <ul className="overflow-hidden rounded-inner bg-surface-container">
              {assets.map((asset) => {
                const format = t.formats[asset.format] ?? t.formats.other;
                return (
                  <li key={asset.name} className="border-b border-outline-variant last:border-b-0">
                    <a
                      href={asset.download_url}
                      rel="noopener noreferrer"
                      title={asset.name}
                      className="flex min-h-12 items-center gap-3 px-4 py-2 text-[15px] transition-colors duration-140 hover:bg-surface-container-high focus-visible:-outline-offset-2"
                    >
                      <span className="font-semibold">{format.badge}</span>
                      <span className="min-w-0 flex-1 truncate text-on-surface-variant">
                        {format.label}
                      </span>
                      <span className="shrink-0 text-on-surface-variant tabular-nums">
                        {asset.size_human}
                      </span>
                      <Download className="size-4 shrink-0 text-primary" aria-hidden="true" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </>
        ) : (
          <>
            {entry && <p className="mb-3 text-[15px] text-on-surface-variant">{t.noAssetsNote}</p>}
            <a
              href={entry?.release_url || app.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-tonal"
            >
              {t.fallbackReleasesBtn}
            </a>
          </>
        )}
      </div>

      <div className="mt-auto flex flex-wrap items-center gap-x-6 text-[15px]">
        <a
          href={app.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link inline-flex min-h-10 items-center"
        >
          {t.viewGithub}
        </a>
        {entry?.release_url && (
          <a
            href={entry.release_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link inline-flex min-h-10 items-center"
          >
            {t.openRelease}
          </a>
        )}
        {notes && (
          <button
            type="button"
            onClick={() => setNotesOpen((open) => !open)}
            aria-expanded={notesOpen}
            aria-controls={notesId}
            className="text-link inline-flex min-h-10 items-center gap-1.5"
          >
            {notesOpen ? t.releaseNotesHide : t.releaseNotesShow}
            <ChevronDown
              className={`size-4 transition-transform duration-180 ${notesOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
        )}
      </div>

      {notesOpen && (
        <pre
          id={notesId}
          tabIndex={0}
          className="animate-swap mt-3 max-h-80 overflow-y-auto rounded-inner bg-surface-container p-4 font-sans text-sm leading-relaxed break-words whitespace-pre-wrap text-on-surface-variant"
        >
          {notes}
        </pre>
      )}
    </article>
  );
}

export function AppsPage({ t, lang, onNavigate }: AppsPageProps) {
  const { status, manifest, errorMessage, retry } = useAppsManifest();
  const syncedAt = formatDate(manifest?.generated_at, lang, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <main className="container-page pt-6 pb-20 sm:pb-28">
      <RouteLink
        to="/"
        onNavigate={onNavigate}
        className="text-link inline-flex min-h-11 items-center gap-2 text-[15px]"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        {t.backToHome}
      </RouteLink>

      <h1 className="mt-4 text-4xl font-bold tracking-[-0.03em] sm:text-6xl">{t.title}</h1>
      <p className="mt-4 max-w-[60ch] text-[17px] leading-relaxed text-on-surface-variant sm:text-lg">
        {t.subtitle}
      </p>
      <p className="mt-3 min-h-6 text-[15px] text-on-surface-variant tabular-nums" role="status">
        {status === 'loading' && t.loadingLabel}
        {status === 'ready' && syncedAt && `${t.syncedLabel}: ${syncedAt}`}
      </p>

      {status === 'error' && (
        <div
          role="alert"
          className="mt-4 flex flex-col items-start gap-4 rounded-card bg-secondary-container p-6 text-on-secondary-container sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <h2 className="font-bold">{t.errorTitle}</h2>
            <p className="mt-1 text-[15px]">
              {t.errorDesc}
              {errorMessage ? ` (${errorMessage})` : ''}
            </p>
          </div>
          <button type="button" onClick={retry} className="btn btn-filled shrink-0">
            {t.retryBtn}
          </button>
        </div>
      )}

      <div className="mt-8 grid items-start gap-4 lg:grid-cols-2 lg:gap-5">
        {APP_CATALOG.map((app) =>
          status === 'loading' ? (
            <AppSkeleton key={app.id} />
          ) : (
            <AppCard key={app.id} app={app} entry={manifest?.apps?.[app.id]} t={t} lang={lang} />
          ),
        )}
      </div>
    </main>
  );
}
