export type AppId =
  | 'Neiro'
  | 'Nocturne'
  | 'koondsp'
  | 'Prism'
  | 'Koon_Notes'
  | 'Koon-Store';

export type PackageFormat =
  | 'rpm'
  | 'deb'
  | 'pkg.tar.zst'
  | 'pkgbuild'
  | 'appimage'
  | 'tar.gz'
  | 'exe'
  | 'msi'
  | 'dmg'
  | 'other';

export type PackagePlatform = 'linux' | 'windows' | 'macos' | 'other';

export interface AppCatalogItem {
  id: AppId;
  name: string;
  repoUrl: string;
  releasesUrl: string;
  iconUrl: string;
  techTags: string[];
}

export const APPS_MANIFEST_URL = '/apps-manifest.json';

export const APP_CATALOG: AppCatalogItem[] = [
  {
    id: 'Neiro',
    name: 'Neiro',
    repoUrl: 'https://github.com/egehansimarikk/Neiro',
    releasesUrl: 'https://github.com/egehansimarikk/Neiro/releases/latest',
    iconUrl: '/apps/neiro.svg',
    techTags: ['Rust', 'Slint', 'PipeWire'],
  },
  {
    id: 'Nocturne',
    name: 'Nocturne',
    repoUrl: 'https://github.com/egehansimarikk/Nocturne',
    releasesUrl: 'https://github.com/egehansimarikk/Nocturne/releases/latest',
    iconUrl: '/apps/nocturne.png',
    techTags: ['Rust', 'GPUI', 'PipeWire'],
  },
  {
    id: 'koondsp',
    name: 'Kōon DSP',
    repoUrl: 'https://github.com/egehansimarikk/koondsp',
    releasesUrl: 'https://github.com/egehansimarikk/koondsp/releases/latest',
    iconUrl: '/apps/koondsp.svg',
    techTags: ['Rust', 'Slint', 'PipeWire'],
  },
  {
    id: 'Prism',
    name: 'Prism',
    repoUrl: 'https://github.com/egehansimarikk/Prism',
    releasesUrl: 'https://github.com/egehansimarikk/Prism/releases/latest',
    iconUrl: '/apps/prism.svg',
    techTags: ['Rust', 'Slint', 'CEF'],
  },
  {
    id: 'Koon_Notes',
    name: 'Kōon Notes',
    repoUrl: 'https://github.com/egehansimarikk/Koon_Notes',
    releasesUrl: 'https://github.com/egehansimarikk/Koon_Notes/releases/latest',
    iconUrl: '/apps/koon-notes.svg',
    techTags: ['Rust', 'Slint', 'Markdown'],
  },
  {
    id: 'Koon-Store',
    name: 'Kōon Store',
    repoUrl: 'https://github.com/egehansimarikk/Koon-Store',
    releasesUrl: 'https://github.com/egehansimarikk/Koon-Store/releases/latest',
    iconUrl: '/apps/koon-store.svg',
    techTags: ['Rust', 'Slint', 'Flathub'],
  },
];

/** Apps shown on the home page. The full catalog is on /apps. */
export const FEATURED_APP_IDS: AppId[] = ['Neiro', 'Nocturne', 'Prism', 'koondsp'];
