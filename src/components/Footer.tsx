import { RELEASE_CONFIG } from '../config/releases';
import type { Translations } from '../i18n/translations';
import { KoonLogo } from './KoonLogo';
import { RouteLink, type Navigate } from './RouteLink';

interface FooterProps {
  t: Translations['footer'];
  version: string;
  onNavigate: Navigate;
}

const LINK_CLASS =
  'inline-flex min-h-9 items-center text-[15px] text-on-surface-variant hover:text-on-surface hover:underline underline-offset-4';

export function Footer({ t, version, onNavigate }: FooterProps) {
  const externalGroups = [
    {
      heading: t.resourcesHeading,
      links: [
        { label: t.links.repo, href: RELEASE_CONFIG.repoUrl },
        { label: t.links.koonShell, href: RELEASE_CONFIG.koonShellUrl },
        { label: t.links.releases, href: RELEASE_CONFIG.releasesUrl },
      ],
    },
    {
      heading: t.supportHeading,
      links: [
        { label: t.links.kofi, href: RELEASE_CONFIG.kofiUrl },
        { label: t.links.kreosus, href: RELEASE_CONFIG.kreosusUrl },
      ],
    },
  ];

  return (
    <footer className="bg-surface-container-low">
      <div className="container-page grid grid-cols-2 gap-x-8 gap-y-10 py-12 md:grid-cols-[2fr_1fr_1fr_1fr] sm:py-16">
        <div className="col-span-2 md:col-span-1">
          <p className="flex items-center gap-2.5 text-lg font-bold tracking-tight">
            <KoonLogo size={28} />
            Kōon OS
          </p>
          <p className="mt-3 max-w-[36ch] text-[15px] leading-relaxed text-on-surface-variant">
            {t.tagline}
          </p>
          <p className="mt-3 text-[15px] text-on-surface-variant tabular-nums">
            {version}. {t.license}{' '}
            <a
              href={RELEASE_CONFIG.authorUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-on-surface underline-offset-4 hover:underline"
            >
              {RELEASE_CONFIG.authorHandle}
            </a>
          </p>
        </div>

        <div>
          <h2 className="mb-2 text-[15px] font-semibold">{t.projectHeading}</h2>
          <ul>
            <li>
              <RouteLink to="/" hash="editions" onNavigate={onNavigate} className={LINK_CLASS}>
                {t.links.editions}
              </RouteLink>
            </li>
            <li>
              <RouteLink to="/" hash="features" onNavigate={onNavigate} className={LINK_CLASS}>
                {t.links.features}
              </RouteLink>
            </li>
            <li>
              <RouteLink to="/apps" onNavigate={onNavigate} className={LINK_CLASS}>
                {t.links.apps}
              </RouteLink>
            </li>
            <li>
              <RouteLink to="/" hash="download" onNavigate={onNavigate} className={LINK_CLASS}>
                {t.links.download}
              </RouteLink>
            </li>
          </ul>
        </div>

        {externalGroups.map((group) => (
          <div key={group.heading}>
            <h2 className="mb-2 text-[15px] font-semibold">{group.heading}</h2>
            <ul>
              {group.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={LINK_CLASS}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
