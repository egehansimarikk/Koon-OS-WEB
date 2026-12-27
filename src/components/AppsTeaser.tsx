import { APP_CATALOG, FEATURED_APP_IDS } from '../config/apps';
import type { Translations } from '../i18n/translations';
import { RouteLink, type Navigate } from './RouteLink';
import { ScreenshotFrame } from './ScreenshotFrame';

interface AppsTeaserProps {
  t: Translations['appsTeaser'];
  appCopy: Translations['apps'];
  screenshotAlt: string;
  onNavigate: Navigate;
}

export function AppsTeaser({ t, appCopy, screenshotAlt, onNavigate }: AppsTeaserProps) {
  const apps = FEATURED_APP_IDS.flatMap((id) => APP_CATALOG.find((app) => app.id === id) ?? []);

  return (
    <section id="apps" className="container-page pb-20 sm:pb-28">
      <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-[2.75rem] sm:leading-tight">
        {t.title}
      </h2>
      <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-on-surface-variant">
        {t.summary}
      </p>

      <ScreenshotFrame
        src="/screenshots/koon-shell-audio.webp"
        alt={screenshotAlt}
        className="mt-8"
      />
      <p className="mt-3 text-[15px] text-on-surface-variant">{screenshotAlt}</p>

      <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:gap-5">
        {apps.map((app) => (
          <li key={app.id} className="flex gap-4 rounded-card bg-surface-container-low p-5 sm:gap-5 sm:p-6">
            <img
              src={app.iconUrl}
              alt=""
              width={56}
              height={56}
              loading="lazy"
              className="size-14 shrink-0 object-contain"
            />
            <div className="flex min-w-0 flex-col">
              <h3 className="text-lg leading-snug font-bold">{app.name}</h3>
              <p className="text-[15px] text-on-surface-variant">{appCopy.items[app.id].category}</p>
              <p className="mt-2 mb-2 text-[15px] leading-relaxed">{appCopy.items[app.id].description}</p>
              <div className="mt-auto flex gap-6 text-[15px]">
                <a
                  href={app.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${app.name}: GitHub`}
                  className="text-link inline-flex min-h-9 items-center"
                >
                  GitHub
                </a>
                <a
                  href={app.releasesUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${app.name}: ${t.releases}`}
                  className="text-link inline-flex min-h-9 items-center"
                >
                  {t.releases}
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>

      <RouteLink to="/apps" onNavigate={onNavigate} className="btn btn-outlined mt-6">
        {t.cta}
      </RouteLink>
    </section>
  );
}
