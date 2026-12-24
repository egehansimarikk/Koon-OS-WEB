export type EditionId = 'kde' | 'koon-shell' | 'gnome' | 'cosmic';

export type EditionAccent = 'indigo' | 'cyan' | 'emerald' | 'violet';

export type KdeThemeId = 'koon-dark' | 'deepin-dark' | 'macos-dark' | 'macos-light';

export interface KdeThemeOption {
  id: KdeThemeId;
  screenshotPath: string;
}

export interface EditionDownload {
  id: EditionId;
  filename: string;
  downloadUrl: string;
  size: string | null;
  sha256: string | null;
  arch: 'x86_64';
  recommended?: boolean;
  accent: EditionAccent;
  imageRef: string;
}

const KERNEL_SERIES = '7.3';

export const RELEASE_CONFIG = {
  version: 'v1.2.2.9',
  fedoraBase: 'Fedora 45 bootc',
  kernelSeries: KERNEL_SERIES,
  kernel: `${KERNEL_SERIES}+`,
  kernelRelease: '7.3.8-300.koon.fc45.x86_64',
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

export const KDE_THEMES: KdeThemeOption[] = [
  { id: 'koon-dark', screenshotPath: 'screenshots/koon-os-dark.png' },
  { id: 'deepin-dark', screenshotPath: 'screenshots/koon-os-deepin.png' },
  { id: 'macos-dark', screenshotPath: 'screenshots/koon-os-macos26dark.png' },
  { id: 'macos-light', screenshotPath: 'screenshots/koon-os-macoslight.png' },
];

export const EDITION_SCREENSHOTS: Partial<Record<EditionId, string>> = {
  'koon-shell': 'screenshots/koon-shell.png',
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
    accent: 'indigo',
    imageRef: 'ghcr.io/egehansimarikk/koon-os-kde:latest',
  },
  {
    id: 'koon-shell',
    filename: 'koon-os-koon-shell-x86_64.iso',
    downloadUrl: `${RELEASE_CONFIG.downloadsBaseUrl}/koon-os-koon-shell-x86_64.iso`,
    size: null,
    sha256: null,
    arch: 'x86_64',
    accent: 'cyan',
    imageRef: 'ghcr.io/egehansimarikk/koon-os-shell:latest',
  },
  {
    id: 'gnome',
    filename: 'koon-os-gnome-x86_64.iso',
    downloadUrl: `${RELEASE_CONFIG.downloadsBaseUrl}/koon-os-gnome-x86_64.iso`,
    size: null,
    sha256: null,
    arch: 'x86_64',
    accent: 'emerald',
    imageRef: 'ghcr.io/egehansimarikk/koon-os-gnome:latest',
  },
  {
    id: 'cosmic',
    filename: 'koon-os-cosmic-x86_64.iso',
    downloadUrl: `${RELEASE_CONFIG.downloadsBaseUrl}/koon-os-cosmic-x86_64.iso`,
    size: null,
    sha256: null,
    arch: 'x86_64',
    accent: 'violet',
    imageRef: 'ghcr.io/egehansimarikk/koon-os-cosmic:latest',
  },
];

export function getEditionDownload(id: EditionId): EditionDownload {
  return EDITION_DOWNLOADS.find((edition) => edition.id === id) ?? EDITION_DOWNLOADS[0];
}
