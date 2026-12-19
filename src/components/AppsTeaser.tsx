import { useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Disc3,
  FileText,
  Globe,
  Layers,
  Music,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
} from 'lucide-react';
import {
  APP_CATALOG,
  type AppAccent,
  type AppCatalogItem,
  type AppIconType,
} from '../config/apps';
import type { Translations } from '../i18n/translations';

interface AppsTeaserProps {
  t: Translations['appsTeaser'];
  appItems: Translations['apps']['items'];
  onNavigateApps: () => void;
}

const ACCENT_ICON_BOX: Record<AppAccent, string> = {
  indigo: 'border-indigo-400/35 bg-indigo-500/15 text-indigo-300',
  violet: 'border-violet-400/35 bg-violet-500/15 text-violet-300',
  emerald: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
  cyan: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
  sky: 'border-sky-400/35 bg-sky-500/15 text-sky-300',
  amber: 'border-amber-400/35 bg-amber-500/15 text-amber-300',
};

function renderFallbackIcon(icon: AppIconType) {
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

function TeaserAppTile({
  app,
  category,
  onOpenApps,
}: {
  app: AppCatalogItem;
  category: string;
  onOpenApps: (event: MouseEvent<HTMLAnchorElement>) => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <a
      href="/apps"
      onClick={onOpenApps}
      className="group flex min-w-0 items-center gap-3.5 rounded-xl border border-white/10 bg-[#080A0F]/85 p-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/[0.05]"
    >
      {!imgError ? (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-0.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]">
          <img
            src={app.iconUrl}
            alt={`${app.name} logo`}
            width={44}
            height={44}
            decoding="async"
            onError={() => setImgError(true)}
            className="h-full w-full rounded-[9px] object-contain"
          />
        </div>
      ) : (
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${ACCENT_ICON_BOX[app.accent]}`}
        >
          {renderFallbackIcon(app.icon)}
        </div>
      )}

      <div className="min-w-0 flex-1">
        <div className="truncate font-display text-sm font-bold text-white transition-colors group-hover:text-cyan-200">
          {app.name}
        </div>
        <div className="break-words text-xs text-zinc-400">{category}</div>
      </div>

      <ArrowRight className="h-4 w-4 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-cyan-300" />
    </a>
  );
}

export function AppsTeaser({ t, appItems, onNavigateApps }: AppsTeaserProps) {
  function handleOpenApps(event: MouseEvent<HTMLAnchorElement>) {
    if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.button === 0) {
      event.preventDefault();
      onNavigateApps();
    }
  }

  return (
    <section aria-labelledby="apps-teaser-heading" className="relative overflow-x-clip py-12 sm:py-16">
      <div aria-hidden="true" className="section-divider absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-indigo-500/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl"
          />

          <div className="relative flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/25 bg-indigo-500/10 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-300 uppercase shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
                  <Layers className="h-3.5 w-3.5" />
                  <span>{t.eyebrow}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  <span>{t.badge}</span>
                </span>
              </div>

              <h2
                id="apps-teaser-heading"
                className="mt-4 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {t.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-400 sm:text-base">
                {t.summary}
              </p>
            </div>

            <a
              href="/apps"
              onClick={handleOpenApps}
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_12px_28px_-8px_rgba(99,102,241,0.58)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110"
            >
              <span>{t.cta}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </a>
          </div>

          <div className="relative mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {APP_CATALOG.map((app) => (
              <TeaserAppTile
                key={app.id}
                app={app}
                category={appItems[app.id].category}
                onOpenApps={handleOpenApps}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
