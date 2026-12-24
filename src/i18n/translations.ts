import type { AppId, PackageFormat } from '../config/apps';
import { RELEASE_CONFIG, type EditionId, type KdeThemeId } from '../config/releases';

export type Language = 'en' | 'tr';

export interface EditionCopy {
  name: string;
  shortName: string;
  badge: string;
  tagline: string;
  description: string;
  highlights: string[];
  hardwareTitle: string;
  hardwareNotes: string;
  ramFootprint: string;
  mockupLabel: string;
}

export interface Translations {
  nav: {
    features: string;
    editions: string;
    apps: string;
    download: string;
    github: string;
    downloadCta: string;
    openMenu: string;
    closeMenu: string;
  };
  lightbox: {
    clickToEnlarge: string;
    close: string;
    previous: string;
    next: string;
  };
  hero: {
    releaseLabel: string;
    headlinePrefix: string;
    headlineAccent: string;
    headlineSuffix: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    metaSpecs: {
      base: string;
      updates: string;
      iso: string;
    };
    specStrip: {
      baseLabel: string;
      baseDetail: string;
      kernelLabel: string;
      kernelDetail: string;
      audioLabel: string;
      audioDetail: string;
      securityLabel: string;
      securityDetail: string;
    };
    preview: {
      terminalTab: string;
      desktopTab: string;
      copyCmd: string;
      copied: string;
      desktopCaption: string;
      desktopHubTitle: string;
      desktopHubSubtitle: string;
      desktopStatusOk: string;
      desktopRollbackReady: string;
      desktopGpuReady: string;
      desktopLangBadge: string;
    };
  };
  editions: {
    eyebrow: string;
    title: string;
    subtitle: string;
    highlightsLabel: string;
    downloadEditionCta: string;
    recommendedTag: string;
    earlyTag: string;
    kdeThemesLabel: string;
    kdeThemes: Record<KdeThemeId, string>;
    items: Record<EditionId, EditionCopy>;
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bootc: {
      badge: string;
      title: string;
      description: string;
      activeSlot: string;
      rollbackSlot: string;
      verifiedLabel: string;
      instantLabel: string;
      stackLayers: {
        desktopTitle: string;
        desktopMeta: string;
        kernelTitle: string;
        kernelMeta: string;
        baseTitle: string;
        baseMeta: string;
        rollbackBadge: string;
      };
    };
    koonHub: {
      badge: string;
      title: string;
      description: string;
      guiTab: string;
      installerTab: string;
      noTerminalNote: string;
      watchErrorsNote: string;
      gamingAppsNote: string;
      fuseFreeNote: string;
      installAction: string;
    };
    ujust: {
      badge: string;
      title: string;
      description: string;
      copied: string;
      terminalTitle: string;
      commands: Array<{
        cmd: string;
        desc: string;
      }>;
      outputs: Record<string, string[]>;
    };
    hardware: {
      badge: string;
      title: string;
      description: string;
      matrix: Array<{
        vendor: string;
        driver: string;
        status: string;
      }>;
    };
    browserAudio: {
      browserBadge: string;
      browserTitle: string;
      browserDescription: string;
      browserChips: string[];
      audioBadge: string;
      audioTitle: string;
      audioDescription: string;
      audioChips: string[];
      dspCurveLabel: string;
      dspLatencyLabel: string;
    };
  };
  download: {
    eyebrow: string;
    title: string;
    subtitle: string;
    singleIsoBannerTitle: string;
    singleIsoBannerDesc: string;
    recommendedBadge: string;
    earlyBadge: string;
    selectedBadge: string;
    checkingStatus: string;
    buildingSoonStatus: string;
    liveSizeLabel: string;
    downloadBtn: string;
    githubFallbackBtn: string;
    copySha: string;
    copiedSha: string;
    shaLabel: string;
    shaPending: string;
    imageLabel: string;
    releasePrefix: string;
    copyOci: string;
    copiedOci: string;
    copyShort: string;
    copiedCmd: string;
    featuredSubtitle: string;
    verificationToggleShow: string;
    verificationToggleHide: string;
    bootcSwitchLabel: string;
    guideTitle: string;
    guideSubtitle: string;
    guideEditionPrompt: string;
    steps: {
      verify: {
        title: string;
        desc: string;
        copyCmd: string;
      };
      flash: {
        title: string;
        desc: string;
        tabs: {
          fmw: string;
          rufus: string;
          dd: string;
        };
        fmwBadge: string;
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
        hubNote: string;
        commands: Array<{
          cmd: string;
          label: string;
        }>;
      };
    };
  };
  apps: {
    eyebrow: string;
    title: string;
    subtitle: string;
    backToHome: string;
    koonNativeBadge: string;
    downloadPrimary: string;
    allPackagesLabel: string;
    primaryBadgePortable: string;
    primaryBadgeUniversal: string;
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
    statsApps: string;
    statsDirect: string;
    statsRust: string;
    formats: Record<PackageFormat, { badge: string; label: string }>;
    items: Record<AppId, { category: string; description: string }>;
  };
  appsTeaser: {
    eyebrow: string;
    title: string;
    summary: string;
    cta: string;
    badge: string;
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
    builtWith: string;
    copyrightSuffix: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      features: 'Features',
      editions: 'Editions',
      apps: 'Apps',
      download: 'Download',
      github: 'GitHub',
      downloadCta: 'Download',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    lightbox: {
      clickToEnlarge: 'Click to enlarge',
      close: 'Close preview',
      previous: 'Previous screenshot',
      next: 'Next screenshot',
    },
    hero: {
      releaseLabel: 'Immutable Fedora bootc',
      headlinePrefix: 'Atomic Linux speed,',
      headlineAccent: 'zero-terminal daily control.',
      headlineSuffix: '',
      subheadline:
        'Kōon OS pairs an immutable Fedora bootc core with GUI-first maintenance via Kōon Hub—handling atomic updates, 1-click rollbacks, gaming tools, and curated Wayland desktops while keeping optional ujust power commands one click away.',
      primaryCta: 'Download ISO',
      secondaryCta: 'GitHub Repository',
      metaSpecs: {
        base: 'Fedora 45 bootc',
        updates: 'Kōon Hub GUI',
        iso: 'Single Direct ISO',
      },
      specStrip: {
        baseLabel: 'Fedora 45 bootc',
        baseDetail: 'Immutable OCI Core',
        kernelLabel: `${RELEASE_CONFIG.kernelSeries} Kōon Kernel`,
        kernelDetail: 'BORE · 1000Hz · NTSYNC',
        audioLabel: 'PipeWire · Kōon DSP',
        audioDetail: '48 kHz · 44.1–192 kHz',
        securityLabel: 'MOK Secure Boot',
        securityDetail: 'Signed Kernel & Modules',
      },
      preview: {
        terminalTab: 'Terminal (bootc / ujust)',
        desktopTab: 'Desktop Preview',
        copyCmd: 'Copy',
        copied: 'Copied',
        desktopCaption: 'Kōon OS KDE Edition · Kōon Dark (#0b0e17 + #38bdf8)',
        desktopHubTitle: 'Kōon Hub',
        desktopHubSubtitle: 'All 4 Editions · Rust GUI',
        desktopStatusOk: 'bootc Image Verified · Active',
        desktopRollbackReady: '1-Click Rollback Armed',
        desktopGpuReady: 'GPU & PipeWire 48 kHz Ready',
        desktopLangBadge: 'EN / TR Native',
      },
    },
    editions: {
      eyebrow: 'Desktop Editions',
      title: 'Four curated editions. One unbreakable core.',
      subtitle:
        'Every edition includes the immutable Fedora bootc core, Kōon Hub, Kōon Browser with WebHID support, PipeWire audio tuning, and optional ujust recipes.',
      highlightsLabel: 'Included Highlights',
      downloadEditionCta: 'Download {edition} ISO',
      recommendedTag: 'Flagship',
      earlyTag: 'Early Dev',
      kdeThemesLabel: 'Built-in KDE Themes',
      kdeThemes: {
        'koon-dark': 'Kōon Dark',
        'deepin-dark': 'Deepin Dark',
        'macos-dark': 'macOS 26 Dark',
        'macos-light': 'macOS 26 Light',
      },
      items: {
        kde: {
          name: 'KDE Edition',
          shortName: 'KDE',
          badge: 'Fedora Kinoite Base · 4 Themes',
          tagline:
            'KDE Plasma 6 (Wayland) with Plasma Login Manager, Welcome window & 4 built-in themes.',
          description:
            'Built on a Fedora Kinoite base with Plasma Login Manager and a first-boot Welcome window. Switch seamlessly between 4 curated themes—Kōon Dark (#0b0e17 + #38bdf8), Deepin Dark, macOS 26 Dark, and macOS 26 Light with MacTahoe Kvantum and Crystal Dock.',
          highlights: [
            'Kōon Dark (#0b0e17 + #38bdf8) & Deepin Dark',
            'macOS 26 Dark & Light (MacTahoe Kvantum + Crystal Dock)',
            'Plasma 6 Wayland + Plasma Login Manager',
            'Welcome app, Kōon Hub & Kōon Browser',
          ],
          hardwareTitle: 'Target Hardware',
          hardwareNotes:
            'Ideal for daily desktops, laptops, and multi-monitor setups (4 GB+ RAM, Vulkan/OpenGL 3.3+ GPU).',
          ramFootprint: 'Plasma 6 · Wayland',
          mockupLabel: 'Fedora Kinoite · Plasma 6 · MacTahoe Kvantum',
        },
        'koon-shell': {
          name: 'Shell Edition',
          shortName: 'Kōon Shell',
          badge: 'Rust Desktop · Wayfire',
          tagline:
            'Custom Rust-written Kōon Desktop (koon-shell) on Wayfire with the full koon-apps suite.',
          description:
            'Pure custom Rust desktop experience running koon-shell on the Wayfire Wayland compositor with a greetd kiosk login screen, kitty terminal, and Nautilus—no KDE or GNOME bloat. Ships the complete koon-apps suite out of the box.',
          highlights: [
            'koon-shell (Rust) on Wayfire Wayland + greetd',
            'Full koon-apps: Hub, Performance, Audio, Capture, Clipboard, Wallpapers',
            'kitty terminal, Nautilus & Kōon Browser',
            'Zero KDE or GNOME session overhead',
          ],
          hardwareTitle: 'Target Hardware',
          hardwareNotes:
            'Excels on everything from lightweight laptops and ultrabooks (2 GB+ RAM) to low-latency gaming rigs.',
          ramFootprint: 'Wayfire · greetd',
          mockupLabel: 'koon-shell · Wayfire · koon-apps',
        },
        gnome: {
          name: 'GNOME Edition',
          shortName: 'GNOME',
          badge: 'Fedora Silverblue Base',
          tagline:
            'Clean Fedora Silverblue GNOME (Wayland) + GDM with the full Kōon OS stack.',
          description:
            'Distraction-free Fedora Silverblue GNOME Wayland workflow paired with GDM, Kōon OS’s immutable bootc core, NVIDIA/audio/gaming stack, Kōon Hub, and Kōon Browser.',
          highlights: [
            'Fedora Silverblue GNOME (Wayland) + GDM',
            'Pre-wired NVIDIA, PipeWire & gaming stack',
            'Kōon Hub & Kōon Browser included',
            '1:1 touchpad gestures & Flatpak ready',
          ],
          hardwareTitle: 'Target Hardware',
          hardwareNotes:
            'Great for laptops, 2-in-1 convertibles, and gesture-driven desktop workflows (4 GB+ RAM).',
          ramFootprint: 'Silverblue · GDM',
          mockupLabel: 'GNOME Wayland · GDM · Kōon Core',
        },
        cosmic: {
          name: 'COSMIC Edition',
          shortName: 'COSMIC',
          badge: 'System76 Rust DE',
          tagline:
            'System76’s Rust-based COSMIC desktop (Wayland) + cosmic-greeter on Kōon Core.',
          description:
            'Memory-safe Rust desktop environment powered by System76’s COSMIC Wayland session and cosmic-greeter, backed by Kōon OS’s immutable core, Kōon Hub, and Kōon Browser.',
          highlights: [
            'COSMIC Wayland desktop + cosmic-greeter',
            'Per-workspace auto-tiling in Rust/iced',
            'Kōon Hub & Kōon Browser included',
            'Full GPU, PipeWire & gaming readiness',
          ],
          hardwareTitle: 'Target Hardware',
          hardwareNotes:
            'Optimized for modern x86_64 laptops and developer workstations seeking native auto-tiling (4 GB+ RAM).',
          ramFootprint: 'COSMIC · cosmic-greeter',
          mockupLabel: 'COSMIC Wayland · cosmic-greeter',
        },
      },
    },
    features: {
      eyebrow: 'Architecture & Tooling',
      title: 'No terminal required. Unbreakable by design.',
      subtitle:
        'Manage updates, rollbacks, Secure Boot, gaming tools, and apps visually with Kōon Hub—while optional ujust recipes stand by for power users.',
      bootc: {
        badge: 'Immutable Core',
        title: 'Immutable Fedora bootc Core',
        description:
          'Your OS root is delivered as a signed, read-only OCI image. Updates stage cleanly with ujust koon-update or Kōon Hub, and ujust koon-rollback reverts instantly on reboot.',
        activeSlot: 'Active Deployment',
        rollbackSlot: 'Rollback Deployment',
        verifiedLabel: 'Signed OCI',
        instantLabel: 'ujust koon-rollback',
        stackLayers: {
          desktopTitle: 'Desktop Layer',
          desktopMeta: 'KDE · Kōon Shell · GNOME · COSMIC',
          kernelTitle: 'Kōon Kernel',
          kernelMeta: `${RELEASE_CONFIG.kernelSeries} · BORE · 1000Hz · NTSYNC`,
          baseTitle: 'Fedora 45 Base',
          baseMeta: 'Signed Read-Only OCI Root',
          rollbackBadge: 'Instant Rollback',
        },
      },
      koonHub: {
        badge: 'GUI-First · All 4 Editions',
        title: 'Kōon Hub (Built in Rust)',
        description:
          'Zero terminal needed for daily maintenance. Built in Rust and pre-installed across all four editions—plus background hardware & service error monitoring (koon-hub --watch-errors).',
        guiTab: 'System & Gaming',
        installerTab: 'AppImage / Tar',
        noTerminalNote: 'bootc updates, 1-click rollbacks & Secure Boot (koonos)',
        watchErrorsNote: 'koon-hub --watch-errors background alerts',
        gamingAppsNote: '1-click Steam, Heroic, ProtonUp-Qt & Widevine toggle',
        fuseFreeNote: 'FUSE-free .AppImage & .tar.* extraction & menu integration',
        installAction: 'Install App',
      },
      ujust: {
        badge: 'Optional Power CLI',
        title: 'ujust Power Commands',
        description:
          'Prefer the terminal? Run curated single-command recipes for updates, Secure Boot (password: koonos), PipeWire audio, NVIDIA/GPU setup, gaming, and dev toolboxes.',
        copied: 'Copied',
        terminalTitle: 'Interactive Recipe Preview',
        commands: [
          {
            cmd: 'ujust koon-update',
            desc: 'Stage atomic bootc update (ujust koon-rollback to revert)',
          },
          {
            cmd: 'ujust koon-secureboot',
            desc: 'Enroll Secure Boot MOK key (password: koonos)',
          },
          {
            cmd: 'ujust setup-audio',
            desc: 'PipeWire 48 kHz + dynamic 44.1–192 kHz (also koon-audio-eq)',
          },
          {
            cmd: 'ujust setup-gaming',
            desc: 'Install Steam, Heroic, MangoHud & ProtonUp-Qt stack',
          },
          {
            cmd: 'ujust setup-gpu',
            desc: 'Configure NVIDIA open kernel modules (GTX 16 / RTX 20–50)',
          },
          {
            cmd: 'ujust koon-dev',
            desc: 'Provision Rust, .NET/C# & Node.js Distrobox environment',
          },
        ],
        outputs: {
          'ujust koon-update': [
            'Pulling OCI deltas from ghcr.io/egehansimarikk/koon-os-kde:latest',
            `Verifying ostree commit signature & layered kernel ${RELEASE_CONFIG.kernelSeries}...`,
            'Staged deployment slot #0 — previous slot preserved for ujust koon-rollback.',
          ],
          'ujust koon-secureboot': [
            'Staging Kōon OS MOK certificate (/etc/pki/akmods/certs/koon-os.der)...',
            'mokutil --import queued for next reboot.',
            'Enter enrollment password "koonos" in the blue MokManager prompt.',
          ],
          'ujust setup-audio': [
            'Applying PipeWire 48 kHz default + dynamic 44.1–192 kHz clock rates...',
            'Configuring Kōon DSP low-latency quantum (256 / 512 buffer toggle).',
            'Restarting user PipeWire & WirePlumber services... OK.',
          ],
          'ujust setup-gaming': [
            'Installing Steam, Heroic Games Launcher, MangoHud & ProtonUp-Qt...',
            'Enabling NTSYNC kernel support & gamemode optimizations.',
            'Gaming stack ready across all Wayland sessions.',
          ],
          'ujust setup-gpu': [
            'Detecting GPU hardware (NVIDIA GTX 16 / RTX 20–50 / AMD / Intel)...',
            'Enabling signed NVIDIA open kernel modules & Vulkan ICDs.',
            'Reboot required to activate updated initramfs & kargs.',
          ],
          'ujust koon-dev': [
            'Creating koon-dev Distrobox container with rootless Podman...',
            'Provisioning Rustup toolchain, .NET SDK (C#) & Node.js LTS.',
            'Exporting IDE & CLI shims to host PATH... Done.',
          ],
        },
      },
      hardware: {
        badge: 'Hardware Matrix',
        title: 'Multi-GPU & Modern Hardware Ready',
        description:
          'NVIDIA open kernel modules for GTX 16 and RTX 20–50 series via ujust setup-gpu, nouveau guidance for older pre-Turing cards, plus native AMD RADV and Intel Xe/Arc.',
        matrix: [
          {
            vendor: 'NVIDIA GTX 16 / RTX 20–50',
            driver: 'Open Kernel Modules (ujust setup-gpu)',
            status: 'Ready',
          },
          {
            vendor: 'NVIDIA Legacy (Pre-Turing)',
            driver: 'nouveau driver guidance & fallback',
            status: 'Supported',
          },
          {
            vendor: 'AMD Radeon (RDNA / GCN)',
            driver: 'Kernel amdgpu + Mesa RADV',
            status: 'Native',
          },
          {
            vendor: 'Intel Arc / Iris Xe',
            driver: 'Kernel i915 / xe + Vulkan',
            status: 'Native',
          },
        ],
      },
      browserAudio: {
        browserBadge: 'Chromium / CEF · All 4 Editions',
        browserTitle: 'Kōon Browser & Non-Root WebHID Peripherals',
        browserDescription:
          'Included out of the box in all four editions with non-root WebHID permissions pre-configured for web keyboard/mouse configurators, plus a 1-click Widevine DRM toggle inside Kōon Hub.',
        browserChips: [
          'QMK / VIA / Vial WebHID',
          'Wooting, ATK & FGG Mice/Keyboards',
          'Widevine Toggle in Kōon Hub',
        ],
        audioBadge: 'PipeWire · Kōon DSP',
        audioTitle: 'Low-Latency Dynamic Sample-Rate Audio',
        audioDescription:
          'Tuned with ujust setup-audio and ujust koon-audio-eq: 48 kHz studio default with automatic dynamic switching across 44.1–192 kHz and an instant 256 / 512 sample buffer toggle.',
        audioChips: [
          '48 kHz Default',
          'Dynamic 44.1–192 kHz',
          '256 / 512 Buffer Toggle',
        ],
        dspCurveLabel: 'Kōon DSP · Parametric EQ',
        dspLatencyLabel: 'Low-Latency PipeWire Graph',
      },
    },
    download: {
      eyebrow: 'Direct Portal',
      title: 'Download Kōon OS',
      subtitle:
        'Grab a complete, unsplit single-ISO image directly from our portal. Live file size and availability are checked automatically from the download server.',
      singleIsoBannerTitle: 'Direct Single-ISO Downloads',
      singleIsoBannerDesc:
        'Every download is a full, unsplit bootable .iso image with live size and availability verified straight from our download server.',
      recommendedBadge: 'Recommended',
      earlyBadge: 'Early Development',
      selectedBadge: 'Selected',
      checkingStatus: 'Checking...',
      buildingSoonStatus: 'Building / Soon',
      liveSizeLabel: 'Live ISO',
      downloadBtn: 'Download .ISO',
      githubFallbackBtn: 'GitHub Releases',
      copySha: 'Copy SHA256',
      copiedSha: 'SHA256 Copied',
      shaLabel: 'SHA256',
      shaPending: 'Published automatically once the ISO build finishes',
      imageLabel: 'OCI Ref',
      releasePrefix: 'Release',
      copyOci: 'Copy bootc switch command',
      copiedOci: 'Copied',
      copyShort: 'Copy',
      copiedCmd: 'Copied',
      featuredSubtitle: 'Direct single-ISO image verified live from the download portal.',
      verificationToggleShow: 'Show verification command',
      verificationToggleHide: 'Hide verification details',
      bootcSwitchLabel: 'Switch via bootc',
      guideTitle: 'Clean Installation Guide',
      guideSubtitle: 'Three verified steps from single-ISO download to your first atomic boot.',
      guideEditionPrompt: 'Commands tailored for:',
      steps: {
        verify: {
          title: '1. Verify your single ISO',
          desc: 'Confirm integrity before flashing by checking the downloaded .iso against its official SHA256 digest.',
          copyCmd: 'Copy command',
        },
        flash: {
          title: '2. Write ISO to USB (8 GB+)',
          desc: 'Use Fedora Media Writer (recommended across Windows, macOS & Linux) or Rufus in DD Image mode.',
          tabs: {
            fmw: 'Fedora Media Writer',
            rufus: 'Rufus (DD Mode)',
            dd: 'dd (CLI)',
          },
          fmwBadge: 'Recommended · Cross-Platform',
          fmwFlatpakLabel: 'Linux Flatpak:',
          fmwSteps: [
            'Download Fedora Media Writer for Windows, macOS, or Linux (Flatpak: org.fedoraproject.MediaWriter).',
            'Choose "Select .iso file" and pick your downloaded Kōon OS single .iso image.',
            'Select your target USB flash drive and click "Write" to flash cleanly.',
          ],
          rufusWarning:
            'CRITICAL: When Rufus prompts for write mode on Windows, you MUST select "Write in DD Image mode". Hybrid OSTree / bootc installers fail in standard ISO file-copy mode.',
          rufusSteps: [
            'Open Rufus on Windows and select your downloaded Kōon OS .iso file.',
            'Click START and choose "Write in DD Image mode" when the mode prompt appears.',
            'Wait for verification to complete before safely ejecting the USB drive.',
          ],
          ddWarning:
            'Double-check your target block device with lsblk before running dd—it overwrites the entire disk.',
          ddNote:
            'Replace /dev/sdX with your USB drive device path (e.g. /dev/sdb, never a partition like /dev/sdb1).',
        },
        boot: {
          title: '3. First boot, Secure Boot & Kōon Hub',
          desc: 'Complete the graphical installer and reboot. Manage updates, rollbacks, gaming tools, and apps visually in Kōon Hub—no terminal needed.',
          mokNote:
            'Secure Boot MOK enrollment: if prompted on first boot (or after ujust koon-secureboot), enter password koonos.',
          hubNote:
            'Everything is available in Kōon Hub GUI, or via optional ujust commands below:',
          commands: [
            { cmd: 'ujust koon-secureboot', label: 'Enroll Secure Boot MOK key (password: koonos)' },
            { cmd: 'ujust koon-kargs', label: 'Apply recommended kernel arguments' },
            { cmd: 'ujust setup-gaming', label: 'Install Steam, Heroic & ProtonUp-Qt' },
          ],
        },
      },
    },
    apps: {
      eyebrow: 'Kōon Ecosystem',
      title: 'Native Rust Desktop Apps',
      subtitle:
        'Purpose-built audio, DSP, web, productivity, and software center applications engineered in Rust for Kōon OS and modern Linux distributions—with direct release packages synced automatically.',
      backToHome: 'Back to Kōon OS',
      koonNativeBadge: 'Kōon OS Native',
      downloadPrimary: 'Download {format}',
      allPackagesLabel: 'Direct Release Packages',
      primaryBadgePortable: 'Kōon OS / Portable',
      primaryBadgeUniversal: 'Kōon OS / Universal',
      viewGithub: 'GitHub Repository',
      openRelease: 'Release Page',
      releaseNotesShow: 'Release Notes',
      releaseNotesHide: 'Hide Notes',
      publishedLabel: 'Published',
      syncedLabel: 'Manifest synced',
      loadingLabel: 'Loading latest releases...',
      retryBtn: 'Retry',
      errorTitle: 'Live manifest temporarily unavailable',
      errorDesc:
        'Could not load /apps-manifest.json right now. You can retry or download any release directly from GitHub below.',
      fallbackReleasesBtn: 'Download from GitHub Releases',
      cachedNotice: 'Showing cached release snapshot',
      noAssetsNote: 'No packaged binaries attached to this release.',
      statsApps: '6 Native Apps',
      statsDirect: 'Direct Release Binaries',
      statsRust: '100% Rust & PipeWire Ready',
      formats: {
        rpm: { badge: '.rpm', label: 'Fedora / RHEL (RPM)' },
        deb: { badge: '.deb', label: 'Debian / Ubuntu' },
        'pkg.tar.zst': { badge: '.pkg.tar.zst', label: 'Arch Linux' },
        pkgbuild: { badge: 'PKGBUILD', label: 'Arch Build' },
        appimage: { badge: '.AppImage', label: 'AppImage (Kōon OS / Universal)' },
        'tar.gz': { badge: '.tar.gz', label: 'Linux Tarball (Kōon OS / Portable)' },
        exe: { badge: '.exe', label: 'Windows' },
        msi: { badge: '.msi', label: 'Windows MSI' },
        dmg: { badge: '.dmg', label: 'macOS' },
        other: { badge: 'File', label: 'Package' },
      },
      items: {
        Neiro: {
          category: 'YouTube Music Client',
          description:
            'A native, pure-Rust YouTube Music desktop client for Linux featuring a custom low-latency audio engine, autoplay radio queue, Kōon DSP integration, and dynamic Material You UI.',
        },
        Nocturne: {
          category: 'Deezer HiFi Client',
          description:
            'High-performance native Deezer HiFi desktop client built with Rust & GPUI—featuring PipeWire & WASAPI audio, 10-band EQ, encrypted offline cache, Discord RPC, and Last.fm.',
        },
        koondsp: {
          category: 'System Audio DSP & EQ',
          description:
            'System-wide real-time audio DSP and parametric EQ for PipeWire on Linux, built in Rust & Slint with native AutoEQ import and a built-in FR-to-Target curve solver.',
        },
        Prism: {
          category: 'Web Browser · CEF',
          description:
            'High-performance Linux browser built in Rust with Chromium Embedded Framework (CEF) and Slint UI—featuring 144Hz OSR rendering, native WebHID, MPRIS2 controls, ad/tracker shield, and app mode.',
        },
        Koon_Notes: {
          category: 'Markdown Note-Taking',
          description:
            'Fast, lightweight Markdown note-taking app built with Rust, Slint, and Material You 3 for Kōon OS and Linux—crafted for distraction-free writing and instant startup.',
        },
        'Koon-Store': {
          category: 'Software Center · Flathub',
          description:
            'Fast, modern software center for Kōon OS and Linux—browse and install native Kōon apps and Flathub packages in one place, built with Rust, Slint, and Material You 3.',
        },
      },
    },
    appsTeaser: {
      eyebrow: 'Ecosystem & Native Apps',
      title: 'Native Rust desktop apps, ready to run anywhere',
      summary:
        'Explore Neiro, Nocturne, koondsp, Prism, Kōon Notes, and Kōon Store—fast, portable Rust apps crafted for Hi-Res audio, PipeWire DSP, 144Hz browsing, notes, and software discovery.',
      cta: 'Explore & Download Apps',
      badge: 'Portable · Kōon OS Native',
    },
    footer: {
      tagline:
        'An immutable, Fedora bootc-based Linux distribution built for zero-terminal daily control, atomic reliability, and expressive desktop craft.',
      projectHeading: 'Project',
      resourcesHeading: 'Repositories',
      supportHeading: 'Support Kōon OS',
      links: {
        features: 'Architecture & Features',
        editions: 'Desktop Editions',
        apps: 'Apps Ecosystem',
        download: 'Direct ISO Downloads',
        repo: 'koon-os on GitHub',
        koonShell: 'koon-shell on GitHub',
        releases: 'GitHub Releases',
        kofi: 'Support on Ko-fi',
        kreosus: 'Support on Kreosus',
      },
      builtWith: 'Powered by Fedora bootc & OCI containers',
      copyrightSuffix: 'Open Source Linux Distribution',
    },
  },
  tr: {
    nav: {
      features: 'Özellikler',
      editions: 'Sürümler',
      apps: 'Uygulamalar',
      download: 'İndir',
      github: 'GitHub',
      downloadCta: 'İndir',
      openMenu: 'Gezinme menüsünü aç',
      closeMenu: 'Gezinme menüsünü kapat',
    },
    lightbox: {
      clickToEnlarge: 'Büyütmek için tıkla',
      close: 'Önizlemeyi kapat',
      previous: 'Önceki ekran görüntüsü',
      next: 'Sonraki ekran görüntüsü',
    },
    hero: {
      releaseLabel: 'Değişmez Fedora bootc',
      headlinePrefix: 'Atomik Linux hızı,',
      headlineAccent: 'terminalsiz günlük kontrol.',
      headlineSuffix: '',
      subheadline:
        'Kōon OS; değişmez (immutable) Fedora bootc çekirdeğini Kōon Hub ile görsel bakımla birleştirir—atomik güncellemeleri, tek tıkla geri almayı, oyun araçlarını ve Wayland masaüstlerini yönetirken ileri düzey ujust komutlarını isteğe bağlı sunar.',
      primaryCta: 'ISO İndir',
      secondaryCta: 'GitHub Deposu',
      metaSpecs: {
        base: 'Fedora 45 bootc',
        updates: 'Kōon Hub Arayüzü',
        iso: 'Tek Parça Doğrudan ISO',
      },
      specStrip: {
        baseLabel: 'Fedora 45 bootc',
        baseDetail: 'Değişmez OCI Çekirdeği',
        kernelLabel: `${RELEASE_CONFIG.kernelSeries} Kōon Çekirdeği`,
        kernelDetail: 'BORE · 1000Hz · NTSYNC',
        audioLabel: 'PipeWire · Kōon DSP',
        audioDetail: '48 kHz · 44.1–192 kHz',
        securityLabel: 'MOK Secure Boot',
        securityDetail: 'İmzalı Çekirdek ve Modüller',
      },
      preview: {
        terminalTab: 'Terminal (bootc / ujust)',
        desktopTab: 'Masaüstü Önizleme',
        copyCmd: 'Kopyala',
        copied: 'Kopyalandı',
        desktopCaption: 'Kōon OS KDE Sürümü · Kōon Dark (#0b0e17 + #38bdf8)',
        desktopHubTitle: 'Kōon Hub',
        desktopHubSubtitle: '4 Sürümün Tamamında · Rust',
        desktopStatusOk: 'bootc İmajı Doğrulandı · Aktif',
        desktopRollbackReady: 'Tek Tıkla Geri Alma Hazır',
        desktopGpuReady: 'GPU ve PipeWire 48 kHz Hazır',
        desktopLangBadge: 'TR / EN Yerel',
      },
    },
    editions: {
      eyebrow: 'Masaüstü Sürümleri',
      title: 'Dört özenli sürüm. Tek sarsılmaz çekirdek.',
      subtitle:
        'Tüm sürümler aynı değişmez Fedora bootc çekirdeğini, Kōon Hub’ı, WebHID destekli Kōon Browser’ı, PipeWire ses ayarlarını ve isteğe bağlı ujust tariflerini içerir.',
      highlightsLabel: 'Öne Çıkanlar',
      downloadEditionCta: '{edition} ISO İndir',
      recommendedTag: 'Amiral Gemisi',
      earlyTag: 'Erken Geliştirme',
      kdeThemesLabel: 'Dahili KDE Temaları',
      kdeThemes: {
        'koon-dark': 'Kōon Dark',
        'deepin-dark': 'Deepin Dark',
        'macos-dark': 'macOS 26 Dark',
        'macos-light': 'macOS 26 Light',
      },
      items: {
        kde: {
          name: 'KDE Sürümü',
          shortName: 'KDE',
          badge: 'Fedora Kinoite Tabanı · 4 Tema',
          tagline:
            'KDE Plasma 6 (Wayland), Plasma Login Manager, Karşılama penceresi ve 4 dahili tema.',
          description:
            'Fedora Kinoite tabanı üzerine Plasma Login Manager ve ilk açılış Karşılama penceresiyle inşa edildi. Kōon Dark (#0b0e17 + #38bdf8), Deepin Dark, macOS 26 Dark ve MacTahoe Kvantum + Crystal Dock içeren macOS 26 Light temaları arasında anında geçiş yapın.',
          highlights: [
            'Kōon Dark (#0b0e17 + #38bdf8) ve Deepin Dark',
            'macOS 26 Dark ve Light (MacTahoe Kvantum + Crystal Dock)',
            'Plasma 6 Wayland + Plasma Login Manager',
            'Karşılama ekranı, Kōon Hub ve Kōon Browser',
          ],
          hardwareTitle: 'Hedef Donanım',
          hardwareNotes:
            'Günlük masaüstü bilgisayarlar, dizüstüler ve çoklu monitör kurulumları için idealdir (4 GB+ RAM, Vulkan/OpenGL 3.3+ GPU).',
          ramFootprint: 'Plasma 6 · Wayland',
          mockupLabel: 'Fedora Kinoite · Plasma 6 · MacTahoe Kvantum',
        },
        'koon-shell': {
          name: 'Shell Sürümü',
          shortName: 'Kōon Shell',
          badge: 'Rust Masaüstü · Wayfire',
          tagline:
            'Wayfire üzerinde Rust ile yazılmış özel Kōon Desktop (koon-shell) ve tam koon-apps paketi.',
          description:
            'KDE veya GNOME yükü olmadan saf özel masaüstü deneyimi: greetd kiosk giriş ekranı, kitty terminali ve Nautilus ile Wayfire Wayland bileştiricisi üzerinde çalışan Rust tabanlı koon-shell ve tam koon-apps paketiyle gelir.',
          highlights: [
            'Wayfire Wayland + greetd üzerinde koon-shell (Rust)',
            'Tam koon-apps: Hub, Performance, Audio, Capture, Clipboard, Wallpapers',
            'kitty terminal, Nautilus ve Kōon Browser',
            'KDE veya GNOME oturum yükü yok',
          ],
          hardwareTitle: 'Hedef Donanım',
          hardwareNotes:
            'Hafif dizüstüler ve ultrabook’lardan (2 GB+ RAM) düşük gecikmeli oyun sistemlerine kadar her donanımda parlar.',
          ramFootprint: 'Wayfire · greetd',
          mockupLabel: 'koon-shell · Wayfire · koon-apps',
        },
        gnome: {
          name: 'GNOME Sürümü',
          shortName: 'GNOME',
          badge: 'Fedora Silverblue Tabanı',
          tagline:
            'Tam Kōon OS altyapısıyla temiz Fedora Silverblue GNOME (Wayland) + GDM deneyimi.',
          description:
            'GDM ile sunulan yalın Fedora Silverblue GNOME Wayland iş akışı; Kōon OS’in değişmez bootc çekirdeği, NVIDIA/ses/oyun altyapısı, Kōon Hub ve Kōon Browser ile birlikte gelir.',
          highlights: [
            'Fedora Silverblue GNOME (Wayland) + GDM',
            'Hazır NVIDIA, PipeWire ve oyun altyapısı',
            'Kōon Hub ve Kōon Browser dahili',
            '1:1 dokunmatik yüzey hareketleri ve Flatpak hazır',
          ],
          hardwareTitle: 'Hedef Donanım',
          hardwareNotes:
            'Dizüstü bilgisayarlar, 2’si 1 arada cihazlar ve harekete dayalı sade masaüstü akışı için harikadır (4 GB+ RAM).',
          ramFootprint: 'Silverblue · GDM',
          mockupLabel: 'GNOME Wayland · GDM · Kōon Core',
        },
        cosmic: {
          name: 'COSMIC Sürümü',
          shortName: 'COSMIC',
          badge: 'System76 Rust DE',
          tagline:
            'Kōon Core üzerinde System76’nın Rust tabanlı COSMIC masaüstü (Wayland) + cosmic-greeter.',
          description:
            'System76’nın bellek güvenli Rust tabanlı COSMIC Wayland oturumu ve cosmic-greeter giriş yöneticisi; Kōon OS’in değişmez çekirdeği, Kōon Hub ve Kōon Browser ile güçlendirildi.',
          highlights: [
            'COSMIC Wayland masaüstü + cosmic-greeter',
            'Rust/iced ile çalışma alanı bazlı oto-döşeme',
            'Kōon Hub ve Kōon Browser dahili',
            'Tam GPU, PipeWire ve oyun hazırlığı',
          ],
          hardwareTitle: 'Hedef Donanım',
          hardwareNotes:
            'Yerleşik otomatik döşeme arayan modern x86_64 dizüstü ve geliştirici iş istasyonları için optimize edilmiştir (4 GB+ RAM).',
          ramFootprint: 'COSMIC · cosmic-greeter',
          mockupLabel: 'COSMIC Wayland · cosmic-greeter',
        },
      },
    },
    features: {
      eyebrow: 'Mimari ve Araçlar',
      title: 'Terminal gerekmez. Bozulmayacak şekilde tasarlandı.',
      subtitle:
        'Güncellemeleri, geri almaları, Secure Boot’u, oyun araçlarını ve uygulamaları Kōon Hub üzerinden görsel olarak yönetin—isteğe bağlı ujust tarifleri ise güç kullanıcıları için hazır bekler.',
      bootc: {
        badge: 'Değişmez Çekirdek',
        title: 'Değişmez Fedora bootc Çekirdeği',
        description:
          'İşletim sistemi kökünüz imzalı, salt okunur bir OCI imajı olarak gelir. Güncellemeler ujust koon-update veya Kōon Hub ile hazırlanır; ujust koon-rollback yeniden başlatmada anında geri döner.',
        activeSlot: 'Aktif Dağıtım',
        rollbackSlot: 'Geri Alma Yuvası',
        verifiedLabel: 'İmzalı OCI',
        instantLabel: 'ujust koon-rollback',
        stackLayers: {
          desktopTitle: 'Masaüstü Katmanı',
          desktopMeta: 'KDE · Kōon Shell · GNOME · COSMIC',
          kernelTitle: 'Kōon Çekirdeği',
          kernelMeta: `${RELEASE_CONFIG.kernelSeries} · BORE · 1000Hz · NTSYNC`,
          baseTitle: 'Fedora 45 Tabanı',
          baseMeta: 'İmzalı Salt Okunur OCI Kök',
          rollbackBadge: 'Anında Geri Alma',
        },
      },
      koonHub: {
        badge: 'Görsel Öncelikli · 4 Sürümde',
        title: 'Kōon Hub (Rust ile Geliştirildi)',
        description:
          'Günlük bakım için terminal gerekmez. Rust ile yazılan ve dört sürümün tamamında hazır gelen Kōon Hub; arka planda donanım ve servis hata uyarılarını da (koon-hub --watch-errors) takip eder.',
        guiTab: 'Sistem ve Oyun',
        installerTab: 'AppImage / Tar',
        noTerminalNote: 'bootc güncellemeleri, tek tıkla geri alma ve Secure Boot (koonos)',
        watchErrorsNote: 'koon-hub --watch-errors arka plan hata uyarıları',
        gamingAppsNote: 'Tek tıkla Steam, Heroic, ProtonUp-Qt ve Widevine anahtarı',
        fuseFreeNote: 'FUSE gerektirmeyen .AppImage ve .tar.* çıkarma & menü ekleme',
        installAction: 'Uygulamayı Kur',
      },
      ujust: {
        badge: 'İsteğe Bağlı Güç CLI',
        title: 'ujust Güç Komutları',
        description:
          'Terminali tercih ediyorsanız güncelleme, Secure Boot (parola: koonos), PipeWire ses, NVIDIA/GPU kurulumu, oyun ve geliştirici ortamları için tek komutluk tarifleri kullanabilirsiniz.',
        copied: 'Kopyalandı',
        terminalTitle: 'Etkileşimli Tarif Önizleme',
        commands: [
          {
            cmd: 'ujust koon-update',
            desc: 'Atomik bootc güncellemesini hazırla (geri almak için ujust koon-rollback)',
          },
          {
            cmd: 'ujust koon-secureboot',
            desc: 'Secure Boot MOK anahtarını kaydet (parola: koonos)',
          },
          {
            cmd: 'ujust setup-audio',
            desc: 'PipeWire 48 kHz + dinamik 44.1–192 kHz (ve koon-audio-eq)',
          },
          {
            cmd: 'ujust setup-gaming',
            desc: 'Steam, Heroic, MangoHud ve ProtonUp-Qt kurulumunu yap',
          },
          {
            cmd: 'ujust setup-gpu',
            desc: 'NVIDIA açık çekirdek modüllerini ayarla (GTX 16 / RTX 20–50)',
          },
          {
            cmd: 'ujust koon-dev',
            desc: 'Rust, .NET/C# ve Node.js Distrobox geliştirici ortamını kur',
          },
        ],
        outputs: {
          'ujust koon-update': [
            'ghcr.io/egehansimarikk/koon-os-kde:latest adresinden OCI farkları çekiliyor',
            `ostree imzası ve katmanlı ${RELEASE_CONFIG.kernelSeries} çekirdeği doğrulanıyor...`,
            'Yuva #0 hazırlandı — önceki yuva ujust koon-rollback için korundu.',
          ],
          'ujust koon-secureboot': [
            'Kōon OS MOK sertifikası (/etc/pki/akmods/certs/koon-os.der) hazırlanıyor...',
            'Sonraki yeniden başlatma için mokutil --import kuyruğa alındı.',
            'Mavi MokManager ekranında "koonos" parolasını girin.',
          ],
          'ujust setup-audio': [
            'PipeWire 48 kHz varsayılan + dinamik 44.1–192 kHz örnekleme uygulanıyor...',
            'Kōon DSP düşük gecikmeli arabellek (256 / 512 geçişi) yapılandırılıyor.',
            'Kullanıcı PipeWire ve WirePlumber servisleri yenileniyor... TAMAM.',
          ],
          'ujust setup-gaming': [
            'Steam, Heroic Games Launcher, MangoHud ve ProtonUp-Qt kuruluyor...',
            'NTSYNC çekirdek desteği ve gamemode iyileştirmeleri etkinleştiriliyor.',
            'Oyun altyapısı tüm Wayland oturumlarında kullanıma hazır.',
          ],
          'ujust setup-gpu': [
            'GPU donanımı algılanıyor (NVIDIA GTX 16 / RTX 20–50 / AMD / Intel)...',
            'İmzalı NVIDIA açık çekirdek modülleri ve Vulkan ICD yapılandırılıyor.',
            'Yeni initramfs ve çekirdek parametreleri için yeniden başlatma gerekir.',
          ],
          'ujust koon-dev': [
            'Root yetkisiz Podman ile koon-dev Distrobox konteyneri oluşturuluyor...',
            'Rustup araç zinciri, .NET SDK (C#) ve Node.js LTS hazırlanıyor.',
            'IDE ve CLI kısayolları ana sistem PATH dizinine aktarıldı.',
          ],
        },
      },
      hardware: {
        badge: 'Donanım Matrisi',
        title: 'Çoklu GPU ve Modern Donanıma Hazır',
        description:
          'ujust setup-gpu ile GTX 16 ve RTX 20–50 serileri için NVIDIA açık çekirdek modülleri, eski Turing öncesi kartlar için nouveau yönergeleri ve yerel AMD RADV / Intel Xe desteği.',
        matrix: [
          {
            vendor: 'NVIDIA GTX 16 / RTX 20–50',
            driver: 'Açık Çekirdek Modülleri (ujust setup-gpu)',
            status: 'Hazır',
          },
          {
            vendor: 'NVIDIA Eski Nesil (Turing Öncesi)',
            driver: 'nouveau sürücü yönergesi ve desteği',
            status: 'Destekli',
          },
          {
            vendor: 'AMD Radeon (RDNA / GCN)',
            driver: 'Çekirdek amdgpu + Mesa RADV',
            status: 'Yerel',
          },
          {
            vendor: 'Intel Arc / Iris Xe',
            driver: 'Çekirdek i915 / xe + Vulkan',
            status: 'Yerel',
          },
        ],
      },
      browserAudio: {
        browserBadge: 'Chromium / CEF · 4 Sürümde',
        browserTitle: 'Kōon Browser ve Root Yetkisiz WebHID Çevre Birimleri',
        browserDescription:
          'Dört sürümün tamamında yerleşik olarak gelir. Web tabanlı klavye ve fare yapılandırıcıları için root yetkisi gerektirmeyen WebHID izinleri ve Kōon Hub içinde tek tıkla Widevine DRM anahtarı sunar.',
        browserChips: [
          'QMK / VIA / Vial WebHID',
          'Wooting, ATK ve FGG Klavye/Fare',
          'Kōon Hub’da Widevine Anahtarı',
        ],
        audioBadge: 'PipeWire · Kōon DSP',
        audioTitle: 'Düşük Gecikmeli Dinamik Örnekleme Hızı',
        audioDescription:
          'ujust setup-audio ve ujust koon-audio-eq ile ayarlanır: 48 kHz varsayılan, 44.1–192 kHz arası otomatik dinamik geçiş ve anlık 256 / 512 örnek arabellek (buffer) anahtarı.',
        audioChips: [
          '48 kHz Varsayılan',
          'Dinamik 44.1–192 kHz',
          '256 / 512 Buffer Geçişi',
        ],
        dspCurveLabel: 'Kōon DSP · Parametrik EQ',
        dspLatencyLabel: 'Düşük Gecikmeli PipeWire Grafiği',
      },
    },
    download: {
      eyebrow: 'Doğrudan İndirme Portalı',
      title: 'Kōon OS İndir',
      subtitle:
        'Bölünmemiş, tam ve tek parça .iso kalıbını doğrudan portalımızdan indirin. Dosya boyutu ve erişilebilirlik indirme sunucusundan canlı olarak kontrol edilir.',
      singleIsoBannerTitle: 'Doğrudan Tek Parça ISO İndirmeleri',
      singleIsoBannerDesc:
        'Her indirme bağlantısı eksiksiz, bölünmemiş ve doğrudan önyüklenebilir bir .iso dosyasıdır; dosya boyutu ve erişilebilirlik sunucudan canlı doğrulanır.',
      recommendedBadge: 'Önerilen',
      earlyBadge: 'Erken Geliştirme',
      selectedBadge: 'Seçili',
      checkingStatus: 'Kontrol ediliyor...',
      buildingSoonStatus: 'Derleniyor / Yakında',
      liveSizeLabel: 'Canlı ISO',
      downloadBtn: '.ISO İndir',
      githubFallbackBtn: 'GitHub Sürümleri',
      copySha: 'SHA256 Kopyala',
      copiedSha: 'SHA256 Kopyalandı',
      shaLabel: 'SHA256',
      shaPending: 'ISO derlemesi tamamlandığında otomatik olarak yayımlanır',
      imageLabel: 'OCI İmaj',
      releasePrefix: 'Sürüm',
      copyOci: 'bootc switch komutunu kopyala',
      copiedOci: 'Kopyalandı',
      copyShort: 'Kopyala',
      copiedCmd: 'Kopyalandı',
      featuredSubtitle: 'İndirme portalından canlı doğrulanan tek parça ISO kalıbı.',
      verificationToggleShow: 'Doğrulama komutunu göster',
      verificationToggleHide: 'Doğrulama ayrıntılarını gizle',
      bootcSwitchLabel: 'bootc ile geç',
      guideTitle: 'Temiz Kurulum Rehberi',
      guideSubtitle: 'Tek parça ISO indirmeden ilk atomik açılışa kadar üç doğrulanmış adım.',
      guideEditionPrompt: 'Komutların uyarlandığı sürüm:',
      steps: {
        verify: {
          title: '1. Tek parça ISO dosyasını doğrulayın',
          desc: 'USB’ye yazmadan önce indirdiğiniz .iso dosyasının resmi SHA256 özetiyle eşleştiğini doğrulayın.',
          copyCmd: 'Komutu kopyala',
        },
        flash: {
          title: '2. ISO kalıbını USB belleğe yazdırın (8 GB+)',
          desc: 'Windows, macOS ve Linux için önerilen Fedora Media Writer’ı veya DD İmaj modunda Rufus’u kullanın.',
          tabs: {
            fmw: 'Fedora Media Writer',
            rufus: 'Rufus (DD Modu)',
            dd: 'dd (Terminal)',
          },
          fmwBadge: 'Önerilen · Çoklu Platform',
          fmwFlatpakLabel: 'Linux Flatpak:',
          fmwSteps: [
            'Windows, macOS veya Linux için Fedora Media Writer’ı indirin (Flatpak: org.fedoraproject.MediaWriter).',
            '"Select .iso file" (.iso dosyası seç) seçeneğinden indirdiğiniz tek parça Kōon OS .iso kalıbını seçin.',
            'Hedef USB belleği işaretleyip "Write" düğmesine tıklayarak temiz şekilde yazdırın.',
          ],
          rufusWarning:
            'KRİTİK UYARI: Windows’ta Rufus yazma modu sorduğunda mutlaka "DD İmaj modunda yaz" (Write in DD Image mode) seçeneğini seçmelisiniz. Hibrit OSTree / bootc kurucuları standart dosya kopyalama (ISO) modunda başarısız olur.',
          rufusSteps: [
            'Windows’ta Rufus’u açın ve indirdiğiniz Kōon OS .iso dosyasını seçin.',
            'BAŞLAT’a tıklayın ve mod penceresi çıktığında "DD İmaj modunda yaz" seçeneğini işaretleyin.',
            'Doğrulama tamamlanana kadar bekleyip USB belleği güvenle çıkarın.',
          ],
          ddWarning:
            'dd komutunu çalıştırmadan önce lsblk ile hedef diski mutlaka kontrol edin—seçilen diskin tüm içeriğini siler.',
          ddNote:
            '/dev/sdX yerine kendi USB sürücü yolunuzu yazın (ör. /dev/sdb; /dev/sdb1 gibi bölüm adı değil).',
        },
        boot: {
          title: '3. İlk açılış, Secure Boot ve Kōon Hub',
          desc: 'Grafik kurulumu tamamlayıp yeniden başlatın. Güncellemeleri, geri almaları, oyun araçlarını ve uygulamaları terminal gerekmeden Kōon Hub üzerinden yönetin.',
          mokNote:
            'Secure Boot MOK kaydı: İlk açılışta (veya ujust koon-secureboot sonrası) parola sorulursa koonos parolasını girin.',
          hubNote:
            'Tüm işlemler Kōon Hub arayüzünde hazırdır; isterseniz aşağıdaki isteğe bağlı ujust komutlarını da kullanabilirsiniz:',
          commands: [
            { cmd: 'ujust koon-secureboot', label: 'Secure Boot MOK anahtarını kaydet (parola: koonos)' },
            { cmd: 'ujust koon-kargs', label: 'Önerilen çekirdek parametrelerini uygula' },
            { cmd: 'ujust setup-gaming', label: 'Steam, Heroic ve ProtonUp-Qt kur' },
          ],
        },
      },
    },
    apps: {
      eyebrow: 'Kōon Ekosistemi',
      title: 'Yerel Rust Masaüstü Uygulamaları',
      subtitle:
        'Kōon OS ve modern Linux dağıtımları için Rust ile geliştirilmiş ses, DSP, web, not ve yazılım merkezi uygulamaları—en güncel sürüm paketlerini doğrudan buradan indirin.',
      backToHome: 'Kōon OS Ana Sayfası',
      koonNativeBadge: 'Kōon OS Yerel',
      downloadPrimary: '{format} İndir',
      allPackagesLabel: 'Doğrudan Sürüm Paketleri',
      primaryBadgePortable: 'Kōon OS / Taşınabilir',
      primaryBadgeUniversal: 'Kōon OS / Evrensel',
      viewGithub: 'GitHub Deposu',
      openRelease: 'Sürüm Sayfası',
      releaseNotesShow: 'Sürüm Notları',
      releaseNotesHide: 'Notları Gizle',
      publishedLabel: 'Yayımlanma',
      syncedLabel: 'Manifest güncel',
      loadingLabel: 'Güncel sürümler yükleniyor...',
      retryBtn: 'Tekrar Dene',
      errorTitle: 'Canlı manifest şu an yüklenemedi',
      errorDesc:
        '/apps-manifest.json dosyasına şu anda ulaşılamıyor. Yeniden deneyebilir veya sürümleri doğrudan GitHub üzerinden indirebilirsiniz.',
      fallbackReleasesBtn: 'GitHub Sürümlerinden İndir',
      cachedNotice: 'Önbelleğe alınmış sürüm bilgisi gösteriliyor',
      noAssetsNote: 'Bu sürümde paket dosyası bulunamadı.',
      statsApps: '6 Yerel Uygulama',
      statsDirect: 'Doğrudan Paket İndirme',
      statsRust: '%100 Rust ve PipeWire Hazır',
      formats: {
        rpm: { badge: '.rpm', label: 'Fedora / RHEL (RPM)' },
        deb: { badge: '.deb', label: 'Debian / Ubuntu' },
        'pkg.tar.zst': { badge: '.pkg.tar.zst', label: 'Arch Linux' },
        pkgbuild: { badge: 'PKGBUILD', label: 'Arch Derleme' },
        appimage: { badge: '.AppImage', label: 'AppImage (Kōon OS / Evrensel)' },
        'tar.gz': { badge: '.tar.gz', label: 'Linux Tarball (Kōon OS / Taşınabilir)' },
        exe: { badge: '.exe', label: 'Windows' },
        msi: { badge: '.msi', label: 'Windows MSI' },
        dmg: { badge: '.dmg', label: 'macOS' },
        other: { badge: 'Dosya', label: 'Paket' },
      },
      items: {
        Neiro: {
          category: 'YouTube Music İstemcisi',
          description:
            'Özel düşük gecikmeli ses motoru, otomatik radyo kuyruğu, Kōon DSP entegrasyonu ve dinamik Material You arayüzüyle Linux için saf Rust tabanlı YouTube Music masaüstü istemcisi.',
        },
        Nocturne: {
          category: 'Deezer HiFi İstemcisi',
          description:
            'Rust ve GPUI ile geliştirilmiş yüksek performanslı yerel Deezer HiFi masaüstü istemcisi; PipeWire/WASAPI ses çıkışı, 10 bant EQ, şifreli çevrimdışı önbellek, Discord RPC ve Last.fm sunar.',
        },
        koondsp: {
          category: 'Sistem Geneli Ses DSP ve EQ',
          description:
            'Linux PipeWire için sistem geneli gerçek zamanlı ses DSP ve parametrik ekolayzer; Rust ve Slint ile geliştirilmiş yerel AutoEQ içe aktarma ve FR-hedef eğri çözücüsü içerir.',
        },
        Prism: {
          category: 'Web Tarayıcı · CEF',
          description:
            'Rust, Chromium Embedded Framework (CEF) ve Slint UI ile geliştirilmiş yüksek performanslı Linux tarayıcısı; 144Hz OSR işleme, yerel WebHID, MPRIS2 medya kontrolleri, reklam/izleyici kalkanı ve uygulama modu sunar.',
        },
        Koon_Notes: {
          category: 'Markdown Not Uygulaması',
          description:
            'Kōon OS ve Linux için Rust, Slint ve Material You 3 ile geliştirilmiş hızlı, hafif Markdown not alma uygulaması; sade arayüz ve anlık açılışla odaklanmış yazma deneyimi sunar.',
        },
        'Koon-Store': {
          category: 'Yazılım Merkezi · Flathub',
          description:
            'Kōon OS ve Linux için Rust, Slint ve Material You 3 ile geliştirilmiş hızlı ve modern yazılım merkezi; yerel Kōon uygulamalarını ve Flathub paketlerini tek yerden keşfedip kurun.',
        },
      },
    },
    appsTeaser: {
      eyebrow: 'Ekosistem ve Yerel Uygulamalar',
      title: 'Her yerde çalışmaya hazır yerel Rust masaüstü uygulamaları',
      summary:
        'Neiro, Nocturne, koondsp, Prism, Kōon Notes ve Kōon Store’u keşfedin—Hi-Res ses, PipeWire DSP, 144Hz web, not alma ve yazılım keşfi için hızlı ve taşınabilir Rust uygulamaları.',
      cta: 'Uygulamaları Keşfet ve İndir',
      badge: 'Taşınabilir · Kōon OS Yerel',
    },
    footer: {
      tagline:
        'Terminalsiz günlük kontrol, atomik güvenilirlik ve özenli masaüstü tasarımı için geliştirilmiş değişmez, Fedora bootc tabanlı Linux dağıtımı.',
      projectHeading: 'Proje',
      resourcesHeading: 'Depolar',
      supportHeading: 'Kōon OS’e Destek Ol',
      links: {
        features: 'Mimari ve Özellikler',
        editions: 'Masaüstü Sürümleri',
        apps: 'Uygulamalar',
        download: 'Doğrudan ISO İndirmeleri',
        repo: 'GitHub’da koon-os',
        koonShell: 'GitHub’da koon-shell',
        releases: 'GitHub Sürümleri',
        kofi: 'Ko-fi üzerinden destekle',
        kreosus: 'Kreosus üzerinden destekle',
      },
      builtWith: 'Fedora bootc ve OCI konteynerleri ile güçlendirilmiştir',
      copyrightSuffix: 'Açık Kaynak Linux Dağıtımı',
    },
  },
};
