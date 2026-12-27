import { HERO_SCREENSHOT, RELEASE_CONFIG } from '../config/releases';
import type { ReleaseInfo } from '../hooks/useLatestRelease';
import type { Translations } from '../i18n/translations';
import { RouteLink, type Navigate } from './RouteLink';
import { ScreenshotFrame } from './ScreenshotFrame';

interface HeroProps {
  t: Translations['hero'];
  release: ReleaseInfo;
  onNavigate: Navigate;
}

export function Hero({ t, release, onNavigate }: HeroProps) {
  return (
    <section className="container-page pt-10 pb-20 sm:pt-16 sm:pb-28">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-12 lg:items-end">
        <h1 className="text-[2.375rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-6xl lg:col-span-7 lg:text-[4rem]">
          {t.headline}
        </h1>

        <div className="lg:col-span-5">
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-on-surface-variant sm:text-lg">
            {t.subheadline}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <RouteLink to="/" hash="download" onNavigate={onNavigate} className="btn btn-filled px-8">
              {t.primaryCta}
            </RouteLink>
            <a
              href={RELEASE_CONFIG.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outlined"
            >
              {t.secondaryCta}
            </a>
          </div>
        </div>
      </div>

      <ScreenshotFrame
        src={HERO_SCREENSHOT.src}
        alt={t.screenshotAlt}
        priority
        className="mt-10 sm:mt-14"
      />

      <a
        href={release.releaseUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-9 items-center rounded-full bg-surface-container px-4 text-[13px] font-medium text-on-surface-variant tabular-nums transition-colors duration-140 hover:bg-surface-container-high hover:text-on-surface sm:text-sm"
      >
        {release.version} · {RELEASE_CONFIG.fedoraBase} · koon-kernel {RELEASE_CONFIG.kernelVersion}
      </a>
    </section>
  );
}
