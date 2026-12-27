// Writes route-specific static HTML (title/description/canonical/OG) so crawlers
// and link previews see correct metadata for /apps without executing JS.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const base = 'https://koon-os.duckdns.org';
const html = readFileSync('dist/index.html', 'utf8');

const routes = [
  {
    path: '/apps',
    title: 'Apps | Kōon OS',
    description:
      'The apps we write for Kōon OS: Neiro, Nocturne, Kōon DSP, Prism, Kōon Notes and Kōon Store. Packages for Fedora, Debian, Arch and other distributions.',
  },
];

for (const r of routes) {
  const url = `${base}${r.path}`;
  let out = html
    .replace(/<title>.*?<\/title>/s, `<title>${r.title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/s, `$1${r.description}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${url}$2`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/s, `$1${r.title}$2`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/s, `$1${r.description}$2`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/s, `$1${r.title}$2`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/s, `$1${r.description}$2`);
  mkdirSync(`dist${r.path}`, { recursive: true });
  writeFileSync(`dist${r.path}/index.html`, out);
}
