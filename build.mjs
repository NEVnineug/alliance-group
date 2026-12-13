// Static site generator: node build.mjs  →  dist/
// Optional: BASE=/sub/path/ node build.mjs  (for hosting under a sub-path)
import { readdirSync, mkdirSync, writeFileSync, rmSync, cpSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createHash } from 'node:crypto';
import { layout } from './src/layout.mjs';
import { site } from './src/data.mjs';
import { u } from './src/lib.mjs';

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, 'dist');
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, 'src/static'), out, { recursive: true, filter: (p) => !p.endsWith('meta.json') });

// cache-busting version from css+js content
const h = createHash('md5');
for (const f of ['css/main.css', 'js/main.js', 'js/config.js']) h.update(String(statSync(join(out, f)).mtimeMs) + f);
const v = h.digest('hex').slice(0, 8);

const pagesDir = join(root, 'src/pages');
const pages = [];
for (const f of readdirSync(pagesDir).filter((f) => f.endsWith('.mjs')).sort()) {
  const mod = await import(pathToFileURL(join(pagesDir, f)).href);
  const list = Array.isArray(mod.default) ? mod.default : [mod.default];
  pages.push(...list);
}

const sitemap = [];
for (const p of pages) {
  const html = p.raw ? p.raw : layout({ ...p, v });
  const file = p.file || (p.path === '/' ? 'index.html' : join(p.path.replace(/^\//, ''), 'index.html'));
  const dest = join(out, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  if (!p.noindex && !p.raw && !p.file) sitemap.push(p.path);
  console.log('  ✓', p.path || file);
}

const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : '0.8'}</priority></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
writeFileSync(join(out, 'site.webmanifest'), JSON.stringify({
  name: site.name, short_name: 'Альянс', lang: 'uk', start_url: u('/'), display: 'standalone', background_color: '#ffffff', theme_color: '#0f1013',
  icons: [{ src: u('/apple-touch-icon.png'), sizes: '180x180', type: 'image/png' }, { src: u('/icon-512.png'), sizes: '512x512', type: 'image/png' }],
}, null, 2));
writeFileSync(join(out, '.nojekyll'), '');
console.log(`Built ${pages.length} pages → dist/ (v=${v})`);
