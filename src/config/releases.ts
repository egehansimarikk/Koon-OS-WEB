export type EditionId = 'kde' | 'koon-shell' | 'gnome' | 'cosmic';

export type ScreenshotId =
  | 'shell-desktop'
  | 'shell-settings'
  | 'shell-audio'
  | 'shell-store'
  | 'kde-dark'
  | 'kde-deepin'
  | 'kde-macos-dark'
  | 'kde-macos-light';

export interface Screenshot {
  id: ScreenshotId;
  src: string;
}

export interface EditionDownload {
  id: EditionId;
  filename: string;
  downloadUrl: string;
  size: string | null;
  sha256: string | null;
  arch: 'x86_64';
  recommended?: boolean;
  imageRef: string;
}

export const RELEASE_CONFIG = {
  version: 'v1.2.3.1',
  fedoraBase: 'Fedora 45 bootc',
  kernelVersion: '7.3.9',
  koonShellVersion: '0.1.12',
  githubOwner: 'egehansimarikk',
  githubRepo: 'koon-os',
  authorHandle: 'egehansimarikk',
  authorUrl: 'https://github.com/egehansimarikk',
  repoUrl: 'https://github.com/egehansimarikk/koon-os',
  koonShellUrl: 'https://github.com/egehansimarikk/koon-shell',
  releasesUrl: 'https://github.com/egehansimarikk/koon-os/releases',
  latestReleaseApiUrl: 'https://api.github.com/repos/egehansimarikk/koon-os/releases/latest',
  downloadsBaseUrl: 'https://koon-os.duckdns.org/downloads',
  manifestUrl: 'https://koon-os.duckdns.org/downloads/manifest.json',
  kofiUrl: 'https://ko-fi.com/egehansimarikk',
  kreosusUrl: 'https://kreosus.com/egehansimarikk',
} as const;

export const HERO_SCREENSHOT: Screenshot = {
  id: 'shell-desktop',
  src: '/screenshots/koon-shell-desktop.webp',
};

/** Screenshots per edition, all 1920x1080. An edition without any shows text only. */
export const EDITION_SCREENSHOTS: Record<EditionId, Screenshot[]> = {
  kde: [
    { id: 'kde-dark', src: '/screenshots/koon-os-dark.png' },
    { id: 'kde-deepin', src: '/screenshots/koon-os-deepin.png' },
    { id: 'kde-macos-dark', src: '/screenshots/koon-os-macos26dark.png' },
    { id: 'kde-macos-light', src: '/screenshots/koon-os-macoslight.png' },
  ],
  'koon-shell': [
    HERO_SCREENSHOT,
    { id: 'shell-settings', src: '/screenshots/koon-shell-settings.webp' },
    { id: 'shell-audio', src: '/screenshots/koon-shell-audio.webp' },
    { id: 'shell-store', src: '/screenshots/koon-shell-store.webp' },
  ],
  gnome: [],
  cosmic: [],
};

/**
 * Central download manifest for all Kōon OS single-ISO images.
 * File sizes and SHA256 hashes are automatically synced at runtime from
 * Nginx HEAD responses and optional `/downloads/manifest.json`.
 */
export const EDITION_DOWNLOADS: EditionDownload[] = [
  {
    id: 'kde',
    filename: 'koon-os-kde-x86_64.iso',
    downloadUrl: `${RELEASE_CONFIG.downloadsBaseUrl}/koon-os-kde-x86_64.iso`,
    size: null,
    sha256: null,
    arch: 'x86_64',
    recommended: true,
    imageRef: 'ghcr.io/egehansimarikk/koon-os-kde:latest',
  },
  {
    id: 'koon-shell',
    filename: 'koon-os-koon-shell-x86_64.iso',
    downloadUrl: `${RELEASE_CONFIG.downloadsBaseUrl}/koon-os-koon-shell-x86_64.iso`,
    size: null,
    sha256: null,
    arch: 'x86_64',
    imageRef: 'ghcr.io/egehansimarikk/koon-os-shell:latest',
  },
  {
    id: 'gnome',
    filename: 'koon-os-gnome-x86_64.iso',
    downloadUrl: `${RELEASE_CONFIG.downloadsBaseUrl}/koon-os-gnome-x86_64.iso`,
    size: null,
    sha256: null,
    arch: 'x86_64',
    imageRef: 'ghcr.io/egehansimarikk/koon-os-gnome:latest',
  },
  {
    id: 'cosmic',
    filename: 'koon-os-cosmic-x86_64.iso',
    downloadUrl: `${RELEASE_CONFIG.downloadsBaseUrl}/koon-os-cosmic-x86_64.iso`,
    size: null,
    sha256: null,
    arch: 'x86_64',
    imageRef: 'ghcr.io/egehansimarikk/koon-os-cosmic:latest',
  },
];

export function getEditionDownload(id: EditionId): EditionDownload {
  return EDITION_DOWNLOADS.find((edition) => edition.id === id) ?? EDITION_DOWNLOADS[0];
}
