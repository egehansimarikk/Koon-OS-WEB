export type AppId =
  | 'Neiro'
  | 'Nocturne'
  | 'koondsp'
  | 'Prism'
  | 'Koon_Notes'
  | 'Koon-Store';

export type AppAccent = 'indigo' | 'violet' | 'emerald' | 'cyan' | 'sky' | 'amber';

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

export type AppIconType = 'music' | 'disc' | 'sliders' | 'globe' | 'file-text' | 'shopping-bag';

export interface AppCatalogItem {
  id: AppId;
  name: string;
  repoUrl: string;
  releasesUrl: string;
  accent: AppAccent;
  icon: AppIconType;
  iconUrl: string;
  koonNative: boolean;
  techTags: string[];
}

export const APPS_MANIFEST_URL = '/apps-manifest.json';

export const APP_CATALOG: AppCatalogItem[] = [
  {
    id: 'Neiro',
    name: 'Neiro',
    repoUrl: 'https://github.com/egehansimarikk/Neiro',
    releasesUrl: 'https://github.com/egehansimarikk/Neiro/releases/latest',
    accent: 'indigo',
    icon: 'music',
    iconUrl: '/apps/neiro.svg',
    koonNative: true,
    techTags: ['Rust', 'PipeWire', 'Material You'],
  },
  {
    id: 'Nocturne',
    name: 'Nocturne',
    repoUrl: 'https://github.com/egehansimarikk/Nocturne',
    releasesUrl: 'https://github.com/egehansimarikk/Nocturne/releases/latest',
    accent: 'violet',
    icon: 'disc',
    iconUrl: '/apps/nocturne.png',
    koonNative: true,
    techTags: ['Rust', 'GPUI', 'HiFi', '10-Band EQ'],
  },
  {
    id: 'koondsp',
    name: 'koondsp',
    repoUrl: 'https://github.com/egehansimarikk/koondsp',
    releasesUrl: 'https://github.com/egehansimarikk/koondsp/releases/latest',
    accent: 'emerald',
    icon: 'sliders',
    iconUrl: '/apps/koondsp.svg',
    koonNative: true,
    techTags: ['Rust', 'Slint', 'PipeWire', 'AutoEQ'],
  },
  {
    id: 'Prism',
    name: 'Prism',
    repoUrl: 'https://github.com/egehansimarikk/Prism',
    releasesUrl: 'https://github.com/egehansimarikk/Prism/releases/latest',
    accent: 'cyan',
    icon: 'globe',
    iconUrl: '/apps/prism.svg',
    koonNative: true,
    techTags: ['Rust', 'CEF', 'Slint', '144Hz'],
  },
  {
    id: 'Koon_Notes',
    name: 'Kōon Notes',
    repoUrl: 'https://github.com/egehansimarikk/Koon_Notes',
    releasesUrl: 'https://github.com/egehansimarikk/Koon_Notes/releases/latest',
    accent: 'sky',
    icon: 'file-text',
    iconUrl: '/apps/koon-notes.svg',
    koonNative: true,
    techTags: ['Rust', 'Slint', 'Markdown', 'Material You'],
  },
  {
    id: 'Koon-Store',
    name: 'Kōon Store',
    repoUrl: 'https://github.com/egehansimarikk/Koon-Store',
    releasesUrl: 'https://github.com/egehansimarikk/Koon-Store/releases/latest',
    accent: 'amber',
    icon: 'shopping-bag',
    iconUrl: '/apps/koon-store.svg',
    koonNative: true,
    techTags: ['Rust', 'Slint', 'Flathub', 'Material You'],
  },
];
