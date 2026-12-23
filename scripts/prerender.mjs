import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const { render, paths, siteUrl, gscToken } = await import('../dist-ssr/entry-server.js');
const template = await readFile('dist/index.html', 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

async function page(path, file) {
  const { html, meta, ld } = render(path);
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    meta.noindex && '<meta name="robots" content="noindex" />',
    siteUrl && !meta.noindex && `<link rel="canonical" href="${esc(siteUrl + path)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Excelsior Studio" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    siteUrl && `<meta property="og:url" content="${esc(siteUrl + path)}" />`,
    siteUrl && `<meta property="og:image" content="${esc(siteUrl)}/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    gscToken && `<meta name="google-site-verification" content="${esc(gscToken)}" />`,
    `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');
  const out = template.replace('<!--head-->', () => head).replace('<!--app-->', () => html);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, out);
}

for (const p of paths) await page(p, p === '/' ? 'dist/index.html' : `dist${p}.html`);
await page('/404', 'dist/404.html');

// A sitemap needs absolute addresses, so it is only written once VITE_SITE_URL is set
if (siteUrl) {
  const urls = paths.map((p) => `  <url><loc>${esc(siteUrl + p)}</loc></url>`).join('\n');
  await writeFile('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
} else {
  console.warn('VITE_SITE_URL is not set: sitemap.xml, canonical links and social preview image tags were skipped.');
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ''}`);
await rm('dist-ssr', { recursive: true, force: true });
console.log(`Pre-rendered ${paths.length + 1} pages.`);
