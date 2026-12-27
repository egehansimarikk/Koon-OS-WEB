# Koon-OS-WEB

Official landing page and direct ISO download portal for **Kōon OS** — an immutable, Fedora 45 `bootc`-based Linux distribution (`x86_64`).

- **Live Website:** [https://koon-os.duckdns.org/](https://koon-os.duckdns.org/)
- **Main OS Repository:** [https://github.com/egehansimarikk/koon-os](https://github.com/egehansimarikk/koon-os)
- **Kōon Shell Repository:** [https://github.com/egehansimarikk/koon-shell](https://github.com/egehansimarikk/koon-shell)

## Features

- **Bilingual Localization (EN / TR):** Full English and Turkish translations defined in `src/i18n/translations.ts`, with language preference persisted in `localStorage`.
- **Dynamic Release & ISO Metadata Sync:**
  - `useLatestRelease` queries the GitHub Releases API (`https://api.github.com/repos/egehansimarikk/koon-os/releases/latest`) with session caching and falls back to `RELEASE_CONFIG.version` in `src/config/releases.ts` or the server manifest.
  - `useIsoMetadata` fetches `https://koon-os.duckdns.org/downloads/manifest.json` and runs HTTP `HEAD` requests against each edition's `.iso` URL to display live availability, file sizes, and SHA-256 checksums.
- **Edition Showcase & Lightbox:** Screenshots per edition, listed in `EDITION_SCREENSHOTS` (`src/config/releases.ts`): four of Kōon Shell and four KDE themes. GNOME and COSMIC show text until screenshots are added there.
- **Feature Overview & Downloads:** What differs from stock Fedora, one ISO per edition with size and SHA-256, and a 3-step install guide (checksum, Fedora Media Writer / Rufus DD Image mode / `dd`, first boot).
- **Design Tokens:** A fixed Material You 3 dark palette in the `@theme` block of `src/index.css`. The redirect page in `egehansimarikk.github.io` repeats the same values.
- **AI Crawler Metadata (`/llms.txt`):** Served from `public/llms.txt` and copied directly to `dist/llms.txt` during production builds.

## Tech Stack

- **Framework:** React 19
- **Language:** TypeScript (`~5.8.3`)
- **Build Tool:** Vite 6 (`@vitejs/plugin-react`)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons:** `lucide-react`

## Repository Layout

```text
.
├── .github/workflows/
│   └── deploy.yml          # CI/CD build and rsync deployment to VDS
├── public/
│   ├── llms.txt            # Structured Markdown summary for LLMs (/llms.txt)
│   ├── logo.png
│   └── screenshots/        # Desktop edition screenshots
├── src/
│   ├── components/         # Navbar, Hero, EditionsShowcase, Features, DownloadSection, Footer, etc.
│   ├── config/releases.ts  # Release defaults, edition metadata, and download URLs
│   ├── hooks/              # useLatestRelease.ts, useIsoMetadata.ts
│   ├── i18n/translations.ts# EN / TR copy dictionary
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Local Development

```bash
# Install dependencies
npm install

# Start the local Vite development server
npm run dev

# Type-check and build production assets into dist/
npm run build

# Preview the production build locally
npm run preview
```

## Deployment

Production deployments are automated via `.github/workflows/deploy.yml`:

1. Triggers on pushes to `main` or manual `workflow_dispatch`.
2. Sets up Node.js 22 with `npm` caching, installs dependencies via `npm ci`, and runs `npm run build`.
3. Syncs `dist/` (including `dist/llms.txt`) to `/var/www/koon-os/` on the VDS (`87.121.104.87`, user `runner`) over SSH + `rsync -avz` using `secrets.DEPLOY_SSH_KEY` (with fallback to `secrets.VDS_SSH_KEY`).
4. Preserves server-managed files by excluding `robots.txt`, `sitemap.xml`, `downloads/`, `manifest.json`, `*.iso`, and `*.sha256*` (without `--delete`).
5. Verifies live delivery of `https://koon-os.duckdns.org/llms.txt` with `curl`.

## License

Copyright (C) 2026 Egehan Şımarık

This project is licensed under the **GNU General Public License v3.0 (GPL-3.0)**. See the [LICENSE](./LICENSE) file for the full license text.
