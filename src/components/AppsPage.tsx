import { useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  ChevronDown,
  Clock,
  Cpu,
  Disc3,
  Download,
  FileText,
  Globe,
  Layers,
  Loader2,
  Music,
  Package,
  RefreshCw,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  APP_CATALOG,
  type AppAccent,
  type AppCatalogItem,
  type AppIconType,
  type AppId,
  type PackageFormat,
} from '../config/apps';
import { useAppsManifest, type AppReleaseAsset, type AppReleaseEntry } from '../hooks/useAppsManifest';
import type { Language, Translations } from '../i18n/translations';

interface AppsPageProps {
  t: Translations['apps'];
  lang: Language;
  onBackHome: () => void;
}

const ACCENT_CARD_BORDER: Record<AppAccent, string> = {
  indigo: 'hover:border-indigo-400/45',
  violet: 'hover:border-violet-400/45',
  emerald: 'hover:border-emerald-400/45',
  cyan: 'hover:border-cyan-400/45',
  sky: 'hover:border-sky-400/45',
  amber: 'hover:border-amber-400/45',
};

const ACCENT_GLOW_ORB: Record<AppAccent, string> = {
  indigo: 'bg-indigo-500/14',
  violet: 'bg-violet-500/14',
  emerald: 'bg-emerald-500/14',
  cyan: 'bg-cyan-500/14',
  sky: 'bg-sky-500/14',
  amber: 'bg-amber-500/14',
};

const ACCENT_ICON_BOX: Record<AppAccent, string> = {
  indigo: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-300',
  violet: 'border-violet-400/35 bg-violet-500/15 text-violet-300',
  emerald: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  cyan: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
  sky: 'border-sky-400/35 bg-sky-500/15 text-sky-300',
  amber: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
};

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

const FORMAT_BADGE_CLASSES: Record<PackageFormat, string> = {
  rpm: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-200',
  deb: 'border-amber-400/35 bg-amber-500/15 text-amber-200',
  'pkg.tar.zst': 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  pkgbuild: 'border-cyan-400/30 bg-cyan-500/10 text-cyan-300',
  appimage: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-200',
  'tar.gz': 'border-cyan-400/35 bg-cyan-500/15 text-cyan-200',
  exe: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
  msi: 'border-sky-400/35 bg-sky-500/15 text-sky-200',
  dmg: 'border-violet-400/35 bg-violet-500/15 text-violet-200',
  other: 'border-white/15 bg-white/[0.06] text-zinc-300',
};

function renderAppIcon(icon: AppIconType) {
  switch (icon) {
    case 'music':
      return <Music className="h-5 w-5" />;
    case 'disc':
      return <Disc3 className="h-5 w-5" />;
    case 'sliders':
      return <SlidersHorizontal className="h-5 w-5" />;
    case 'globe':
      return <Globe className="h-5 w-5" />;
    case 'file-text':
      return <FileText className="h-5 w-5" />;
    case 'shopping-bag':
      return <ShoppingBag className="h-5 w-5" />;
  }
}

function formatIsoDate(value: string | undefined, lang: Language): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  try {
    return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(parsed);
  } catch {
    return null;
  }
}

function formatSyncTimestamp(value: string | undefined, lang: Language): string | null {
  if (!value) return null;
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;
  try {
    return new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(parsed);
  } catch {
    return null;
  }
}

function AppSkeletonCard() {
  return (
    <div className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-7">
      <div className="animate-pulse space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="h-12 w-12 rounded-xl bg-white/10" />
            <div className="space-y-2">
              <div className="h-5 w-32 rounded-md bg-white/10" />
              <div className="h-3.5 w-28 rounded-md bg-white/[0.06]" />
            </div>
          </div>
          <div className="flex gap-2">
            <div className="h-6 w-24 rounded-full bg-white/10" />
            <div className="h-6 w-16 rounded-full bg-white/10" />
          </div>
        </div>

        <div className="space-y-2">
          <div className="h-3.5 w-full rounded bg-white/[0.07]" />
          <div className="h-3.5 w-5/6 rounded bg-white/[0.07]" />
        </div>

        <div className="flex gap-2">
          <div className="h-6 w-16 rounded-md bg-white/[0.06]" />
          <div className="h-6 w-20 rounded-md bg-white/[0.06]" />
          <div className="h-6 w-24 rounded-md bg-white/[0.06]" />
        </div>

        <div className="space-y-3 rounded-xl border border-white/10 bg-[#080A0F]/90 p-4">
          <div className="h-11 w-full rounded-xl bg-white/10" />
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <div className="h-12 rounded-xl bg-white/[0.06]" />
            <div className="h-12 rounded-xl bg-white/[0.06]" />
            <div className="h-12 rounded-xl bg-white/[0.06]" />
            <div className="h-12 rounded-xl bg-white/[0.06]" />
          </div>
        </div>

        <div className="flex items-center justify-between pt-1">
          <div className="h-4 w-28 rounded bg-white/[0.06]" />
          <div className="h-4 w-32 rounded bg-white/[0.06]" />
        </div>
      </div>
    </div>
  );
}

interface AppEcosystemCardProps {
  app: AppCatalogItem;
  entry: AppReleaseEntry | undefined;
  t: Translations['apps'];
  lang: Language;
  isExpanded: boolean;
  onToggleNotes: (id: AppId) => void;
}

function AppEcosystemCard({
  app,
  entry,
  t,
  lang,
  isExpanded,
  onToggleNotes,
}: AppEcosystemCardProps) {
  const [imgError, setImgError] = useState(false);
  const copy = t.items[app.id];
  const assets: AppReleaseAsset[] = [...(entry?.assets ?? [])].sort(
    (a, b) =>
      (FORMAT_PRIORITY[a.format] ?? 99) - (FORMAT_PRIORITY[b.format] ?? 99) ||
      a.name.localeCompare(b.name),
  );
  const primaryAsset = assets[0] ?? null;
  const primaryPillLabel = !primaryAsset
    ? null
    : primaryAsset.format === 'tar.gz'
      ? t.primaryBadgePortable
      : primaryAsset.format === 'appimage'
        ? t.primaryBadgeUniversal
        : (t.formats[primaryAsset.format]?.label ?? primaryAsset.format);
  const isPortablePrimary =
    primaryAsset?.format === 'tar.gz' || primaryAsset?.format === 'appimage';
  const publishedDate = formatIsoDate(entry?.published_at, lang);
  const releaseNotes = entry?.body?.trim() ?? '';

  return (
    <article
      className={`glass-card glass-card-interactive relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-7 ${ACCENT_CARD_BORDER[app.accent]}`}
    >
      {/* Corner Accent Glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-20 -right-20 h-52 w-52 rounded-full blur-3xl ${ACCENT_GLOW_ORB[app.accent]}`}
      />

      <div className="relative">
        {/* Card Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3.5">
            {!imgError ? (
              <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                <img
                  src={app.iconUrl}
                  alt={`${app.name} logo`}
                  width={48}
                  height={48}
                  decoding="async"
                  onError={() => setImgError(true)}
                  className="h-full w-full rounded-[10px] object-contain"
                />
              </div>
            ) : (
              <div
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] ${ACCENT_ICON_BOX[app.accent]}`}
              >
                {renderAppIcon(app.icon)}
              </div>
            )}
            <div className="min-w-0">
              <h2 className="truncate font-display text-xl font-bold tracking-tight text-white sm:text-2xl">
                {app.name}
              </h2>
              <p className="text-xs font-medium text-zinc-400 sm:text-sm">{copy.category}</p>
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 whitespace-nowrap">
            {app.koonNative && (
              <span className="inline-flex items-center gap-1 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-200 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
                <Sparkles className="h-3 w-3 text-indigo-300" />
                <span>{t.koonNativeBadge}</span>
              </span>
            )}
            {entry?.tag_name && (
              <a
                href={entry.release_url || app.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-300 transition-colors hover:border-emerald-400/50 hover:bg-emerald-500/20"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
                <span>{entry.tag_name}</span>
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="mt-4 text-sm leading-relaxed text-zinc-300">{copy.description}</p>

        {/* Tech Tags & Published Date */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {app.techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {publishedDate && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
              <Clock className="h-3 w-3 text-zinc-500" />
              <span>
                {t.publishedLabel}: {publishedDate}
              </span>
            </span>
          )}
        </div>

        {entry?.stale && (
          <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-amber-500/10 px-2.5 py-1 font-mono text-[11px] text-amber-200">
            <AlertTriangle className="h-3 w-3 text-amber-300" />
            <span>{t.cachedNotice}</span>
          </div>
        )}

        {/* Direct Package Downloads Tray */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#080A0F]/90 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
          <div className="mb-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold tracking-wider text-zinc-400 uppercase">
              <Package className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t.allPackagesLabel}</span>
            </span>
            {primaryPillLabel && (
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${
                  isPortablePrimary
                    ? 'border-emerald-400/30 bg-emerald-500/10 text-emerald-200'
                    : 'border-indigo-400/30 bg-indigo-500/10 text-indigo-200'
                }`}
              >
                {primaryPillLabel}
              </span>
            )}
          </div>

          {assets.length > 0 ? (
            <div className="space-y-2.5">
              {primaryAsset && (
                <a
                  href={primaryAsset.download_url}
                  rel="noopener noreferrer"
                  title={primaryAsset.name}
                  className="inline-flex min-h-[46px] w-full items-center justify-between gap-3 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-4 py-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_26px_-8px_rgba(99,102,241,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
                >
                  <span className="flex min-w-0 items-center gap-2">
                    <Download className="h-4 w-4 shrink-0" />
                    <span className="truncate">
                      {t.downloadPrimary.replace(
                        '{format}',
                        t.formats[primaryAsset.format]?.badge ?? primaryAsset.format,
                      )}
                    </span>
                    <span className="hidden rounded-md bg-black/25 px-1.5 py-0.5 font-mono text-[10.5px] text-white/90 sm:inline">
                      {t.formats[primaryAsset.format]?.label}
                    </span>
                  </span>
                  <span className="shrink-0 font-mono text-xs text-white/95">
                    {primaryAsset.size_human}
                  </span>
                </a>
              )}

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {assets.map((asset) => {
                  const fmtMeta = t.formats[asset.format] ?? t.formats.other;
                  const badgeStyle = FORMAT_BADGE_CLASSES[asset.format] ?? FORMAT_BADGE_CLASSES.other;

                  return (
                    <a
                      key={asset.name}
                      href={asset.download_url}
                      rel="noopener noreferrer"
                      title={asset.name}
                      className="group flex min-h-[46px] min-w-0 items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-left transition-all duration-150 hover:border-cyan-400/40 hover:bg-white/[0.07]"
                    >
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10.5px] font-semibold ${badgeStyle}`}
                        >
                          {fmtMeta.badge}
                        </span>
                        <span className="truncate text-xs font-medium text-zinc-300 group-hover:text-white">
                          {fmtMeta.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="font-mono text-[11px] text-zinc-400 group-hover:text-zinc-200">
                          {asset.size_human}
                        </span>
                        <Download className="h-3.5 w-3.5 text-zinc-500 transition-colors group-hover:text-cyan-300" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {entry && (
                <p className="text-xs text-zinc-400">{t.noAssetsNote}</p>
              )}
              <a
                href={entry?.release_url || app.releasesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-zinc-100 transition-all hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.11]"
              >
                <Download className="h-4 w-4 text-cyan-300" />
                <span>{t.fallbackReleasesBtn}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Card Footer */}
      <div className="relative mt-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          {releaseNotes ? (
            <button
              type="button"
              onClick={() => onToggleNotes(app.id)}
              aria-expanded={isExpanded}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-200 cursor-pointer"
            >
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  isExpanded ? 'rotate-180' : ''
                }`}
              />
              <span>{isExpanded ? t.releaseNotesHide : t.releaseNotesShow}</span>
            </button>
          ) : (
            <span />
          )}

          <div className="flex items-center gap-3">
            {entry?.release_url && (
              <a
                href={entry.release_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition-colors hover:text-cyan-300"
              >
                <span>{t.openRelease}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={app.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-300 transition-colors hover:text-white"
            >
              <span>{t.viewGithub}</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" />
            </a>
          </div>
        </div>

        {isExpanded && releaseNotes && (
          <div className="animate-fade-swap mt-3 max-h-56 overflow-y-auto rounded-xl border border-white/10 bg-black/70 p-3.5">
            <pre className="font-mono text-[11px] leading-relaxed whitespace-pre-wrap text-zinc-300">
              {releaseNotes}
            </pre>
          </div>
        )}
      </div>
    </article>
  );
}

export function AppsPage({ t, lang, onBackHome }: AppsPageProps) {
  const { status, manifest, errorMessage, retry } = useAppsManifest();
  const [expandedNotes, setExpandedNotes] = useState<Partial<Record<AppId, boolean>>>({});

  const syncedAt = formatSyncTimestamp(manifest?.generated_at, lang);

  function handleToggleNotes(id: AppId) {
    setExpandedNotes((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <main className="relative overflow-x-clip pb-20 sm:pb-24">
      {/* Subtle Top Grid & Spotlight */}
      <div aria-hidden="true" className="bg-grid-subtle pointer-events-none absolute inset-x-0 top-0 h-[420px] opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        {/* Top Breadcrumb + Sync Status */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <a
            href="/"
            onClick={(e) => {
              if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                e.preventDefault();
                onBackHome();
              }
            }}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{t.backToHome}</span>
          </a>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/10 bg-[#0D1117]/80 px-3.5 py-1.5 font-mono text-[11px] text-zinc-300 backdrop-blur-md sm:self-auto">
            {status === 'loading' && (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-indigo-400" />
                <span>{t.loadingLabel}</span>
              </>
            )}
            {status === 'ready' && (
              <>
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]" />
                <span>
                  {t.syncedLabel}
                  {syncedAt ? ` · ${syncedAt}` : ''}
                </span>
              </>
            )}
            {status === 'error' && (
              <>
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                <span className="text-amber-200">{t.errorTitle}</span>
              </>
            )}
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="mt-8 max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-300 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            <Layers className="h-3.5 w-3.5" />
            <span>{t.eyebrow}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {t.title}
          </h1>

          <p className="mt-4 text-sm leading-relaxed text-zinc-400 sm:text-base">{t.subtitle}</p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-300">
              <Cpu className="h-3.5 w-3.5 text-indigo-400" />
              <span>{t.statsApps}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-300">
              <Package className="h-3.5 w-3.5 text-cyan-400" />
              <span>{t.statsDirect}</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-300">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              <span>{t.statsRust}</span>
            </span>
          </div>
        </div>

        {/* Error Banner (Graceful Fallback) */}
        {status === 'error' && (
          <div className="glass-card mt-8 flex flex-col justify-between gap-4 rounded-2xl border-amber-400/35 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-500/15 text-amber-300">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-base font-bold text-white">{t.errorTitle}</h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {t.errorDesc}
                  {errorMessage ? ` (${errorMessage})` : ''}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={retry}
              className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold text-white transition-colors hover:border-cyan-400/40 hover:bg-white/[0.12] cursor-pointer"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{t.retryBtn}</span>
            </button>
          </div>
        )}

        {/* Apps Grid */}
        <section className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2" aria-label={t.title}>
          {status === 'loading'
            ? APP_CATALOG.map((app) => <AppSkeletonCard key={app.id} />)
            : APP_CATALOG.map((app) => (
                <AppEcosystemCard
                  key={app.id}
                  app={app}
                  entry={manifest?.apps?.[app.id]}
                  t={t}
                  lang={lang}
                  isExpanded={Boolean(expandedNotes[app.id])}
                  onToggleNotes={handleToggleNotes}
                />
              ))}
        </section>
      </div>
    </main>
  );
}
