import type { AppId, PackageFormat } from '../config/apps';
import { RELEASE_CONFIG, type EditionId, type ScreenshotId } from '../config/releases';

export type Language = 'en' | 'tr';

export interface EditionCopy {
  name: string;
  shortName: string;
  /** Tab label on narrow screens. */
  tabName: string;
  description: string;
  highlights: string[];
}

export interface FeatureCopy {
  title: string;
  description: string;
  facts: Array<{ label: string; value: string }>;
}

export interface Translations {
  nav: {
    primaryLabel: string;
    languageLabel: string;
    features: string;
    editions: string;
    apps: string;
    download: string;
    github: string;
    openMenu: string;
    closeMenu: string;
  };
  lightbox: {
    enlarge: string;
    close: string;
    previous: string;
    next: string;
  };
  hero: {
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    screenshotAlt: string;
  };
  editions: {
    title: string;
    subtitle: string;
    downloadCta: string;
    earlyTag: string;
    screenshotsLabel: string;
    noScreenshots: string;
    screenshots: Record<ScreenshotId, { label: string; caption: string }>;
    items: Record<EditionId, EditionCopy>;
  };
  features: {
    title: string;
    subtitle: string;
    items: FeatureCopy[];
  };
  download: {
    title: string;
    subtitle: string;
    recommendedBadge: string;
    earlyBadge: string;
    checkingStatus: string;
    unavailableStatus: string;
    unavailableNote: string;
    sizeLabel: string;
    fileLabel: string;
    releaseLabel: string;
    downloadBtn: string;
    githubFallbackBtn: string;
    copySha: string;
    shaLabel: string;
    shaPending: string;
    switchLabel: string;
    switchNote: string;
    copy: string;
    copied: string;
    guideTitle: string;
    steps: {
      verify: {
        title: string;
        desc: string;
      };
      flash: {
        title: string;
        desc: string;
        tabsLabel: string;
        tabs: {
          fmw: string;
          rufus: string;
          dd: string;
        };
        fmwFlatpakLabel: string;
        fmwSteps: string[];
        rufusWarning: string;
        rufusSteps: string[];
        ddWarning: string;
        ddNote: string;
      };
      boot: {
        title: string;
        desc: string;
        mokNote: string;
        commandsNote: string;
        commands: Array<{
          cmd: string;
          label: string;
        }>;
      };
    };
  };
  apps: {
    title: string;
    subtitle: string;
    backToHome: string;
    packagesLabel: string;
    viewGithub: string;
    openRelease: string;
    releaseNotesShow: string;
    releaseNotesHide: string;
    publishedLabel: string;
    syncedLabel: string;
    loadingLabel: string;
    retryBtn: string;
    errorTitle: string;
    errorDesc: string;
    fallbackReleasesBtn: string;
    cachedNotice: string;
    noAssetsNote: string;
    formats: Record<PackageFormat, { badge: string; label: string }>;
    items: Record<AppId, { category: string; description: string }>;
  };
  appsTeaser: {
    title: string;
    summary: string;
    cta: string;
    releases: string;
  };
  notFound: {
    title: string;
    description: string;
    cta: string;
  };
  footer: {
    tagline: string;
    projectHeading: string;
    resourcesHeading: string;
    supportHeading: string;
    links: {
      features: string;
      editions: string;
      apps: string;
      download: string;
      repo: string;
      koonShell: string;
      releases: string;
      kofi: string;
      kreosus: string;
    };
    license: string;
  };
}

const { kernelVersion, koonShellVersion } = RELEASE_CONFIG;

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      primaryLabel: 'Main',
      languageLabel: 'Language',
      features: 'What’s inside',
      editions: 'Editions',
      apps: 'Apps',
      download: 'Download',
      github: 'GitHub',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    lightbox: {
      enlarge: 'View full size',
      close: 'Close',
      previous: 'Previous screenshot',
      next: 'Next screenshot',
    },
    hero: {
      headline: 'A Fedora bootc desktop built for daily use.',
      subheadline:
        'Atomic updates, a custom 7.3+ kernel, PipeWire DSP out of the box, and native Rust apps dressed in Material You 3.',
      primaryCta: 'Download',
      secondaryCta: 'GitHub',
      screenshotAlt: 'Kōon Shell desktop with the panel, the dock and the default wallpaper',
    },
    editions: {
      title: 'Pick a desktop',
      subtitle:
        'All four editions share the same base image, kernel, audio setup and maintenance tools. Only the desktop changes.',
      downloadCta: 'Download {edition}',
      earlyTag: 'Early development',
      screenshotsLabel: 'Screenshots',
      noScreenshots: 'No screenshots of this edition yet.',
      screenshots: {
        'shell-desktop': {
          label: 'Desktop',
          caption: 'The panel and dock on the default wallpaper.',
        },
        'shell-settings': {
          label: 'Settings',
          caption: 'Kōon Settings, open on the About page.',
        },
        'shell-audio': {
          label: 'Audio',
          caption: 'Kōon DSP next to Neiro, the YouTube Music client.',
        },
        'shell-store': {
          label: 'Store',
          caption: 'Kōon Store lists Kōon apps and Flathub in one place.',
        },
        'kde-dark': {
          label: 'Kōon Dark',
          caption: 'The default theme, with a floating panel and Konsole.',
        },
        'kde-deepin': {
          label: 'Deepin Dark',
          caption: 'A translucent dock and a compact menu.',
        },
        'kde-macos-dark': {
          label: 'macOS 26 Dark',
          caption: 'Top menu bar, floating dock and MacTahoe widgets.',
        },
        'kde-macos-light': {
          label: 'macOS 26 Light',
          caption: 'The same layout with light MacTahoe widgets.',
        },
      },
      items: {
        kde: {
          name: 'KDE Plasma 6',
          shortName: 'KDE',
          tabName: 'KDE',
          description:
            'Plasma 6 on Wayland, built on Fedora Kinoite. This is the most complete edition and the one to start with.',
          highlights: [
            'Four global themes you can switch in System Settings',
            'Plasma Login Manager and KRunner on Meta+Space',
            'Kōon Hub, Kōon Store, Kōon DSP and Prism included',
          ],
        },
        'koon-shell': {
          name: 'Kōon Shell',
          shortName: 'Kōon Shell',
          tabName: 'Shell',
          description:
            'Our own desktop, written in Rust and Slint on the Wayfire compositor. Its colours follow your wallpaper.',
          highlights: [
            'Panel, dock, launcher, notifications, lock and login screen',
            'Instant replay saves the last 15, 30 or 60 seconds',
            'No Plasma or GNOME session underneath',
          ],
        },
        gnome: {
          name: 'GNOME',
          shortName: 'GNOME',
          tabName: 'GNOME',
          description:
            'GNOME as Fedora Silverblue ships it, on the Kōon base. We leave the desktop itself alone.',
          highlights: [
            'Wayland session with GDM as the login screen',
            'GNOME Initial Setup creates your account at first boot',
            'Kōon Hub, Kōon Store, Kōon DSP and Prism included',
          ],
        },
        cosmic: {
          name: 'COSMIC',
          shortName: 'COSMIC',
          tabName: 'COSMIC',
          description:
            'System76’s Rust desktop, installed from Fedora’s own packages on the Kōon base.',
          highlights: [
            'Automatic tiling per workspace',
            'COSMIC Files, Terminal, Text Editor and Settings',
            'Kōon Hub, Kōon Store, Kōon DSP and Prism included',
          ],
        },
      },
    },
    features: {
      title: 'What’s inside',
      subtitle: 'The parts that differ from a stock Fedora install.',
      items: [
        {
          title: 'Immutable base',
          description:
            'The system is one signed image. Updates download in the background and apply when you restart. If one goes wrong, boot the previous image.',
          facts: [
            { label: 'Base', value: 'Fedora 45 bootc' },
            { label: 'Update', value: 'Kōon Hub or ujust koon-update' },
            { label: 'Roll back', value: 'Kōon Hub, boot menu or ujust koon-rollback' },
          ],
        },
        {
          title: 'koon-kernel',
          description:
            'Fedora’s kernel, tuned for low latency on the desktop, in games and in audio work. Signed for Secure Boot.',
          facts: [
            { label: 'Version', value: kernelVersion },
            { label: 'Scheduler', value: 'BORE, with sched_ext available' },
            { label: 'Timing', value: '1000 Hz tick, full preemption' },
            { label: 'Wine and Proton', value: 'NTSYNC built in' },
          ],
        },
        {
          title: 'Kōon DSP',
          description:
            'An equalizer for everything you play, running as a PipeWire filter. Each output keeps its own profile.',
          facts: [
            { label: 'Equalizer', value: 'Parametric and graphic' },
            { label: 'Headphones', value: 'AutoEQ correction' },
            { label: 'Sample rate', value: '48 kHz, switches from 44.1 to 192' },
          ],
        },
        {
          title: 'Kōon Shell',
          description:
            'A panel, dock, launcher and lock screen written for this system. They react to events instead of polling.',
          facts: [
            { label: 'Version', value: koonShellVersion },
            { label: 'Compositor', value: 'Wayfire' },
            { label: 'Capture', value: 'Screenshots and instant replay' },
          ],
        },
        {
          title: 'Native apps',
          description:
            'Written in Rust, without Electron. Most use Slint and share one Material You 3 component library.',
          facts: [
            { label: 'System', value: 'Kōon Store, Kōon Settings, Kōon Hub' },
            { label: 'Music', value: 'Neiro, Nocturne' },
            { label: 'Web', value: 'Prism' },
          ],
        },
        {
          title: 'Graphics and games',
          description:
            'Drivers are part of the image, so there is nothing to build after an update. One command adds Steam, Heroic and ProtonPlus.',
          facts: [
            { label: 'NVIDIA', value: 'Open modules, GTX 16 and newer' },
            { label: 'Older NVIDIA', value: 'nouveau, set up at first boot' },
            { label: 'AMD and Intel', value: 'Mesa' },
          ],
        },
      ],
    },
    download: {
      title: 'Download',
      subtitle: 'One ISO per edition, for x86_64. You need a USB drive of 8 GB or more.',
      recommendedBadge: 'Recommended',
      earlyBadge: 'Early development',
      checkingStatus: 'Checking…',
      unavailableStatus: 'Not available',
      unavailableNote:
        'The download server did not answer for this ISO. Try again later, or see the releases on GitHub.',
      sizeLabel: 'Size',
      fileLabel: 'File',
      releaseLabel: 'Release',
      downloadBtn: 'Download ISO',
      githubFallbackBtn: 'GitHub releases',
      copySha: 'Copy checksum',
      shaLabel: 'SHA-256',
      shaPending: 'No checksum published yet.',
      switchLabel: 'Already on Fedora Atomic?',
      switchNote: 'Switch to this edition without reinstalling, then restart.',
      copy: 'Copy',
      copied: 'Copied',
      guideTitle: 'Install it',
      steps: {
        verify: {
          title: 'Check the file',
          desc: 'Run this in the folder you downloaded the ISO to. It should print OK.',
        },
        flash: {
          title: 'Write it to a USB drive',
          desc: 'Everything on the drive will be erased.',
          tabsLabel: 'Tool',
          tabs: {
            fmw: 'Media Writer',
            rufus: 'Rufus',
            dd: 'dd',
          },
          fmwFlatpakLabel: 'Fedora Media Writer runs on Windows, macOS and Linux. On Linux:',
          fmwSteps: [
            'Open Fedora Media Writer and choose “Select .iso file”.',
            'Pick the Kōon OS ISO, then your USB drive.',
            'Click “Write” and wait for it to finish.',
          ],
          rufusWarning:
            'Choose “Write in DD Image mode” when Rufus asks. The installer does not boot in ISO mode.',
          rufusSteps: [
            'Open Rufus and select the Kōon OS ISO.',
            'Click “Start” and choose DD Image mode.',
            'Wait for it to finish, then eject the drive.',
          ],
          ddWarning: 'dd overwrites the whole disk. Check the device name with lsblk first.',
          ddNote: 'Replace /dev/sdX with your drive, such as /dev/sdb. Do not use a partition like /dev/sdb1.',
        },
        boot: {
          title: 'Install and restart',
          desc: 'Boot from the USB drive and follow the installer. Updates, rollbacks and setup are in Kōon Hub.',
          mokNote: 'If a blue screen asks you to enrol a Secure Boot key, the password is koonos.',
          commandsNote: 'The same tasks from a terminal:',
          commands: [
            { cmd: 'ujust koon-secureboot', label: 'Enrol the Secure Boot key' },
            { cmd: 'ujust koon-kargs', label: 'Apply the recommended kernel arguments' },
            { cmd: 'ujust setup-gaming', label: 'Install Steam, Heroic and ProtonPlus' },
          ],
        },
      },
    },
    apps: {
      title: 'Apps',
      subtitle:
        'The apps we write for Kōon OS. They also run on other Linux distributions, and packages come straight from each project’s GitHub releases.',
      backToHome: 'Home',
      packagesLabel: 'Packages',
      viewGithub: 'Source',
      openRelease: 'Release page',
      releaseNotesShow: 'Release notes',
      releaseNotesHide: 'Hide notes',
      publishedLabel: 'Released',
      syncedLabel: 'Updated',
      loadingLabel: 'Loading releases…',
      retryBtn: 'Try again',
      errorTitle: 'Could not load the package list',
      errorDesc: 'You can still get every app from its GitHub releases page below.',
      fallbackReleasesBtn: 'GitHub releases',
      cachedNotice: 'This is a saved copy. A newer release may exist.',
      noAssetsNote: 'This release has no packages attached.',
      formats: {
        rpm: { badge: '.rpm', label: 'Fedora' },
        deb: { badge: '.deb', label: 'Debian, Ubuntu' },
        'pkg.tar.zst': { badge: '.pkg.tar.zst', label: 'Arch Linux' },
        pkgbuild: { badge: 'PKGBUILD', label: 'Arch Linux, from source' },
        appimage: { badge: '.AppImage', label: 'Any distribution' },
        'tar.gz': { badge: '.tar.gz', label: 'Any distribution' },
        exe: { badge: '.exe', label: 'Windows' },
        msi: { badge: '.msi', label: 'Windows' },
        dmg: { badge: '.dmg', label: 'macOS' },
        other: { badge: 'File', label: 'Other' },
      },
      items: {
        Neiro: {
          category: 'YouTube Music client',
          description:
            'Plays your YouTube Music library through PipeWire. It has a parametric equalizer and shares profiles with Kōon DSP. Unofficial.',
        },
        Nocturne: {
          category: 'Deezer client',
          description:
            'A Deezer client with a 10-band equalizer and an encrypted cache for offline listening. Also runs on Windows.',
        },
        koondsp: {
          category: 'System equalizer',
          description:
            'Processes all sound on the system: parametric and graphic EQ, AutoEQ headphone correction and a profile for each output.',
        },
        Prism: {
          category: 'Web browser',
          description:
            'The default browser in every edition. Chromium underneath, with a built-in ad and tracker blocker, extensions and WebHID.',
        },
        Koon_Notes: {
          category: 'Markdown notes',
          description:
            'Notes as plain .md files in a folder. Saves while you type and needs no account.',
        },
        'Koon-Store': {
          category: 'Software center',
          description:
            'Installs and updates Kōon apps and Flathub packages. Included in every edition.',
        },
      },
    },
    appsTeaser: {
      title: 'Apps we make',
      summary: 'Open source, and packaged for other distributions too.',
      cta: 'All apps and packages',
      releases: 'Releases',
    },
    notFound: {
      title: 'Page not found',
      description: 'There is nothing at this address.',
      cta: 'Go to the home page',
    },
    footer: {
      tagline: 'A Fedora bootc desktop with four editions.',
      projectHeading: 'Kōon OS',
      resourcesHeading: 'Source',
      supportHeading: 'Support',
      links: {
        features: 'What’s inside',
        editions: 'Editions',
        apps: 'Apps',
        download: 'Download',
        repo: 'koon-os',
        koonShell: 'koon-shell',
        releases: 'Releases',
        kofi: 'Ko-fi',
        kreosus: 'Kreosus',
      },
      license: 'Made by',
    },
  },
  tr: {
    nav: {
      primaryLabel: 'Ana menü',
      languageLabel: 'Dil',
      features: 'İçinde ne var',
      editions: 'Sürümler',
      apps: 'Uygulamalar',
      download: 'İndir',
      github: 'GitHub',
      openMenu: 'Menüyü aç',
      closeMenu: 'Menüyü kapat',
    },
    lightbox: {
      enlarge: 'Tam boyutta aç',
      close: 'Kapat',
      previous: 'Önceki ekran görüntüsü',
      next: 'Sonraki ekran görüntüsü',
    },
    hero: {
      headline: 'Günlük kullanım için hazırlanmış Fedora bootc masaüstü.',
      subheadline:
        'Atomik güncellemeler, özel 7.3+ çekirdek, kutudan çıkan PipeWire DSP ve Material You 3 çizgisinde yerel Rust uygulamaları.',
      primaryCta: 'İndir',
      secondaryCta: 'GitHub',
      screenshotAlt: 'Panel, dock ve varsayılan duvar kâğıdıyla Kōon Shell masaüstü',
    },
    editions: {
      title: 'Masaüstünüzü seçin',
      subtitle:
        'Dört sürüm de aynı temel imajı, çekirdeği, ses ayarlarını ve bakım araçlarını kullanır. Değişen yalnızca masaüstüdür.',
      downloadCta: '{edition} sürümünü indir',
      earlyTag: 'Erken geliştirme',
      screenshotsLabel: 'Ekran görüntüleri',
      noScreenshots: 'Bu sürümün ekran görüntüsü henüz yok.',
      screenshots: {
        'shell-desktop': {
          label: 'Masaüstü',
          caption: 'Varsayılan duvar kâğıdında panel ve dock.',
        },
        'shell-settings': {
          label: 'Ayarlar',
          caption: 'Kōon Ayarları, Hakkında sayfası.',
        },
        'shell-audio': {
          label: 'Ses',
          caption: 'Kōon DSP ve YouTube Music istemcisi Neiro yan yana.',
        },
        'shell-store': {
          label: 'Mağaza',
          caption: 'Kōon Store, Kōon uygulamalarını ve Flathub’ı bir arada listeler.',
        },
        'kde-dark': {
          label: 'Kōon Dark',
          caption: 'Varsayılan tema: yüzen panel ve Konsole.',
        },
        'kde-deepin': {
          label: 'Deepin Dark',
          caption: 'Yarı saydam dock ve küçük bir menü.',
        },
        'kde-macos-dark': {
          label: 'macOS 26 Dark',
          caption: 'Üstte menü çubuğu, yüzen dock ve MacTahoe bileşenleri.',
        },
        'kde-macos-light': {
          label: 'macOS 26 Light',
          caption: 'Aynı düzenin açık renkli MacTahoe hâli.',
        },
      },
      items: {
        kde: {
          name: 'KDE Plasma 6',
          shortName: 'KDE',
          tabName: 'KDE',
          description:
            'Fedora Kinoite üzerinde, Wayland ile çalışan Plasma 6. En olgun sürüm budur; başlamak için bunu öneriyoruz.',
          highlights: [
            'Sistem Ayarları’ndan değiştirilebilen dört genel tema',
            'Plasma Login Manager ve Meta+Space ile KRunner',
            'Kōon Hub, Kōon Store, Kōon DSP ve Prism hazır gelir',
          ],
        },
        'koon-shell': {
          name: 'Kōon Shell',
          shortName: 'Kōon Shell',
          tabName: 'Shell',
          description:
            'Wayfire üzerinde Rust ve Slint ile yazdığımız kendi masaüstümüz. Renklerini duvar kâğıdınızdan alır.',
          highlights: [
            'Panel, dock, başlatıcı, bildirimler, kilit ve giriş ekranı',
            'Anlık tekrar, son 15, 30 veya 60 saniyeyi kaydeder',
            'Altında Plasma ya da GNOME oturumu yoktur',
          ],
        },
        gnome: {
          name: 'GNOME',
          shortName: 'GNOME',
          tabName: 'GNOME',
          description:
            'Fedora Silverblue’daki GNOME, Kōon tabanı üzerinde. Masaüstünün kendisine dokunmuyoruz.',
          highlights: [
            'Wayland oturumu ve giriş ekranı olarak GDM',
            'Hesabınızı ilk açılışta GNOME İlk Kurulum oluşturur',
            'Kōon Hub, Kōon Store, Kōon DSP ve Prism hazır gelir',
          ],
        },
        cosmic: {
          name: 'COSMIC',
          shortName: 'COSMIC',
          tabName: 'COSMIC',
          description:
            'System76’nın Rust ile yazdığı masaüstü. Fedora’nın kendi paketlerinden, Kōon tabanı üzerine kurulur.',
          highlights: [
            'Çalışma alanı bazında otomatik pencere döşeme',
            'COSMIC Dosyalar, Terminal, Metin Düzenleyici ve Ayarlar',
            'Kōon Hub, Kōon Store, Kōon DSP ve Prism hazır gelir',
          ],
        },
      },
    },
    features: {
      title: 'İçinde ne var',
      subtitle: 'Standart bir Fedora kurulumundan farklı olan kısımlar.',
      items: [
        {
          title: 'Değişmez taban',
          description:
            'Sistem tek bir imzalı imajdır. Güncellemeler arka planda iner, yeniden başlatınca uygulanır. Sorun çıkarsa önceki imajla açarsınız.',
          facts: [
            { label: 'Taban', value: 'Fedora 45 bootc' },
            { label: 'Güncelleme', value: 'Kōon Hub veya ujust koon-update' },
            { label: 'Geri alma', value: 'Kōon Hub, açılış menüsü veya ujust koon-rollback' },
          ],
        },
        {
          title: 'koon-kernel',
          description:
            'Masaüstü, oyun ve ses işlerinde düşük gecikme için ayarlanmış Fedora çekirdeği. Secure Boot için imzalıdır.',
          facts: [
            { label: 'Sürüm', value: kernelVersion },
            { label: 'Zamanlayıcı', value: 'BORE, isteğe bağlı sched_ext' },
            { label: 'Zamanlama', value: '1000 Hz, tam preemption' },
            { label: 'Wine ve Proton', value: 'NTSYNC dahili' },
          ],
        },
        {
          title: 'Kōon DSP',
          description:
            'Çaldığınız her şeye uygulanan, PipeWire filtresi olarak çalışan ekolayzer. Her çıkış kendi profilini korur.',
          facts: [
            { label: 'Ekolayzer', value: 'Parametrik ve grafik' },
            { label: 'Kulaklık', value: 'AutoEQ düzeltmesi' },
            { label: 'Örnekleme', value: '48 kHz, 44.1–192 arası geçiş' },
          ],
        },
        {
          title: 'Kōon Shell',
          description:
            'Bu sistem için yazılmış panel, dock, başlatıcı ve kilit ekranı. Sürekli sorgulamak yerine olayları dinler.',
          facts: [
            { label: 'Sürüm', value: koonShellVersion },
            { label: 'Bileştirici', value: 'Wayfire' },
            { label: 'Yakalama', value: 'Ekran görüntüsü ve anlık tekrar' },
          ],
        },
        {
          title: 'Yerel uygulamalar',
          description:
            'Rust ile yazıldı, Electron yok. Çoğu Slint kullanır ve aynı Material You 3 bileşenlerini paylaşır.',
          facts: [
            { label: 'Sistem', value: 'Kōon Store, Kōon Ayarları, Kōon Hub' },
            { label: 'Müzik', value: 'Neiro, Nocturne' },
            { label: 'Web', value: 'Prism' },
          ],
        },
        {
          title: 'Ekran kartı ve oyun',
          description:
            'Sürücüler imajın içindedir; güncellemeden sonra derleme beklemezsiniz. Steam, Heroic ve ProtonPlus tek komutla kurulur.',
          facts: [
            { label: 'NVIDIA', value: 'Açık modüller, GTX 16 ve sonrası' },
            { label: 'Eski NVIDIA', value: 'nouveau, ilk açılışta ayarlanır' },
            { label: 'AMD ve Intel', value: 'Mesa' },
          ],
        },
      ],
    },
    download: {
      title: 'İndir',
      subtitle: 'Her sürüm için x86_64 mimarisinde tek bir ISO. En az 8 GB’lık bir USB bellek gerekir.',
      recommendedBadge: 'Önerilen',
      earlyBadge: 'Erken geliştirme',
      checkingStatus: 'Kontrol ediliyor…',
      unavailableStatus: 'Şu an yok',
      unavailableNote:
        'İndirme sunucusu bu ISO için yanıt vermedi. Daha sonra yeniden deneyin veya GitHub’daki sürümlere bakın.',
      sizeLabel: 'Boyut',
      fileLabel: 'Dosya',
      releaseLabel: 'Sürüm',
      downloadBtn: 'ISO’yu indir',
      githubFallbackBtn: 'GitHub sürümleri',
      copySha: 'Sağlama toplamını kopyala',
      shaLabel: 'SHA-256',
      shaPending: 'Sağlama toplamı henüz yayımlanmadı.',
      switchLabel: 'Zaten Fedora Atomic mi kullanıyorsunuz?',
      switchNote: 'Yeniden kurmadan bu sürüme geçin, ardından yeniden başlatın.',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      guideTitle: 'Kurulum',
      steps: {
        verify: {
          title: 'Dosyayı doğrulayın',
          desc: 'Komutu ISO’yu indirdiğiniz klasörde çalıştırın. Dosya sağlamsa OK (veya TAMAM) yazar.',
        },
        flash: {
          title: 'USB belleğe yazın',
          desc: 'Bellekteki her şey silinir.',
          tabsLabel: 'Araç',
          tabs: {
            fmw: 'Media Writer',
            rufus: 'Rufus',
            dd: 'dd',
          },
          fmwFlatpakLabel: 'Fedora Media Writer; Windows, macOS ve Linux’ta çalışır. Linux’ta:',
          fmwSteps: [
            'Fedora Media Writer’ı açıp “Select .iso file” seçeneğine tıklayın.',
            'Kōon OS ISO’sunu, sonra USB belleğinizi seçin.',
            '“Write” düğmesine basıp bitmesini bekleyin.',
          ],
          rufusWarning:
            'Rufus sorduğunda “DD İmaj modunda yaz” seçeneğini işaretleyin. Kurulum aracı ISO modunda açılmaz.',
          rufusSteps: [
            'Rufus’u açıp Kōon OS ISO’sunu seçin.',
            '“Başlat”a basıp DD İmaj modunu seçin.',
            'Bitince belleği güvenle çıkarın.',
          ],
          ddWarning: 'dd diskin tamamının üzerine yazar. Önce lsblk ile aygıt adını kontrol edin.',
          ddNote:
            '/dev/sdX yerine kendi belleğinizi yazın, örneğin /dev/sdb. /dev/sdb1 gibi bir bölüm kullanmayın.',
        },
        boot: {
          title: 'Kurun ve yeniden başlatın',
          desc: 'USB bellekten açıp kurulum adımlarını izleyin. Güncelleme, geri alma ve ayarlar Kōon Hub’dadır.',
          mokNote: 'Mavi bir ekran Secure Boot anahtarını kaydetmenizi isterse parola koonos.',
          commandsNote: 'Aynı işler terminalden:',
          commands: [
            { cmd: 'ujust koon-secureboot', label: 'Secure Boot anahtarını kaydeder' },
            { cmd: 'ujust koon-kargs', label: 'Önerilen çekirdek parametrelerini uygular' },
            { cmd: 'ujust setup-gaming', label: 'Steam, Heroic ve ProtonPlus’ı kurar' },
          ],
        },
      },
    },
    apps: {
      title: 'Uygulamalar',
      subtitle:
        'Kōon OS için yazdığımız uygulamalar. Diğer Linux dağıtımlarında da çalışırlar; paketler doğrudan projelerin GitHub sürümlerinden gelir.',
      backToHome: 'Ana sayfa',
      packagesLabel: 'Paketler',
      viewGithub: 'Kaynak kodu',
      openRelease: 'Sürüm sayfası',
      releaseNotesShow: 'Sürüm notları',
      releaseNotesHide: 'Notları gizle',
      publishedLabel: 'Yayın tarihi',
      syncedLabel: 'Güncellendi',
      loadingLabel: 'Sürümler yükleniyor…',
      retryBtn: 'Yeniden dene',
      errorTitle: 'Paket listesi yüklenemedi',
      errorDesc: 'Uygulamaları yine de aşağıdaki GitHub sürüm sayfalarından indirebilirsiniz.',
      fallbackReleasesBtn: 'GitHub sürümleri',
      cachedNotice: 'Kayıtlı bir kopya gösteriliyor. Daha yeni bir sürüm olabilir.',
      noAssetsNote: 'Bu sürüme paket eklenmemiş.',
      formats: {
        rpm: { badge: '.rpm', label: 'Fedora' },
        deb: { badge: '.deb', label: 'Debian, Ubuntu' },
        'pkg.tar.zst': { badge: '.pkg.tar.zst', label: 'Arch Linux' },
        pkgbuild: { badge: 'PKGBUILD', label: 'Arch Linux, kaynaktan' },
        appimage: { badge: '.AppImage', label: 'Tüm dağıtımlar' },
        'tar.gz': { badge: '.tar.gz', label: 'Tüm dağıtımlar' },
        exe: { badge: '.exe', label: 'Windows' },
        msi: { badge: '.msi', label: 'Windows' },
        dmg: { badge: '.dmg', label: 'macOS' },
        other: { badge: 'Dosya', label: 'Diğer' },
      },
      items: {
        Neiro: {
          category: 'YouTube Music istemcisi',
          description:
            'YouTube Music kitaplığınızı PipeWire üzerinden çalar. Parametrik ekolayzeri vardır ve profillerini Kōon DSP ile paylaşır. Resmî değildir.',
        },
        Nocturne: {
          category: 'Deezer istemcisi',
          description:
            '10 bantlı ekolayzeri ve çevrimdışı dinleme için şifreli önbelleği olan Deezer istemcisi. Windows’ta da çalışır.',
        },
        koondsp: {
          category: 'Sistem ekolayzeri',
          description:
            'Sistemdeki tüm sesi işler: parametrik ve grafik EQ, AutoEQ kulaklık düzeltmesi ve her çıkışa ayrı profil.',
        },
        Prism: {
          category: 'Web tarayıcısı',
          description:
            'Tüm sürümlerin varsayılan tarayıcısı. Chromium tabanlıdır; reklam ve izleyici engelleyici, eklenti ve WebHID desteğiyle gelir.',
        },
        Koon_Notes: {
          category: 'Markdown notları',
          description:
            'Notlar bir klasörde sade .md dosyaları olarak durur. Siz yazarken kaydeder, hesap istemez.',
        },
        'Koon-Store': {
          category: 'Yazılım merkezi',
          description:
            'Kōon uygulamalarını ve Flathub paketlerini kurar, günceller. Tüm sürümlerde hazır gelir.',
        },
      },
    },
    appsTeaser: {
      title: 'Geliştirdiğimiz uygulamalar',
      summary: 'Açık kaynaklı; diğer dağıtımlar için de paketleniyor.',
      cta: 'Tüm uygulamalar ve paketler',
      releases: 'Sürümler',
    },
    notFound: {
      title: 'Sayfa bulunamadı',
      description: 'Bu adreste bir şey yok.',
      cta: 'Ana sayfaya git',
    },
    footer: {
      tagline: 'Dört sürümü olan bir Fedora bootc masaüstü.',
      projectHeading: 'Kōon OS',
      resourcesHeading: 'Kaynak kodu',
      supportHeading: 'Destek',
      links: {
        features: 'İçinde ne var',
        editions: 'Sürümler',
        apps: 'Uygulamalar',
        download: 'İndir',
        repo: 'koon-os',
        koonShell: 'koon-shell',
        releases: 'Sürüm geçmişi',
        kofi: 'Ko-fi',
        kreosus: 'Kreosus',
      },
      license: 'Geliştiren:',
    },
  },
};
