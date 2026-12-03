// Después de compilar: guarda cada página como HTML completo y genera sitemap.xml y 404.html.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { PAGES, canonicalOf, render, renderHead } from '../dist-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const SEO = /<!--seo-->[\s\S]*?<!--\/seo-->/;
const ROOT = '<div id="root"></div>';
if (!SEO.test(template) || !template.includes(ROOT)) throw new Error('index.html perdió sus marcas de prerender');

const write = (path, file) => {
  const html = template
    .replace(SEO, () => renderHead(path))
    .replace(ROOT, () => `<div id="root">${render(path)}</div>`);
  writeFileSync(`dist/${file}`, html);
};

for (const path of Object.keys(PAGES)) write(path, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
write('/404', '404.html');

const urls = Object.keys(PAGES).filter((p) => PAGES[p].index);
writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((p) => `  <url><loc>${canonicalOf(p)}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
rmSync('dist-ssr', { recursive: true });
console.log(`Prerender: ${Object.keys(PAGES).length} páginas + 404 + sitemap (${urls.length} URLs)`);
