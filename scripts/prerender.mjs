// Writes one HTML file per page, so GitHub Pages can open any address directly and search engines
// and link previews see each page's own title, description and text.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const { asset, NOT_FOUND, pages, render, SITE } = await import('../dist-ssr/entry-server.js');
const template = readFileSync('dist/index.html', 'utf8');
const escape = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const address = (path) => SITE.url + (path === '/' ? '/' : `${path}/`);

function write(file, page, indexed) {
  const head = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<link rel="icon" href="${asset('/favicon.png')}" />`,
    ...(indexed
      ? [
          `<link rel="canonical" href="${address(page.path)}" />`,
          `<meta property="og:title" content="${escape(page.title)}" />`,
          `<meta property="og:description" content="${escape(page.description)}" />`,
          `<meta property="og:url" content="${address(page.path)}" />`,
          `<meta property="og:image" content="${SITE.url}${page.image ?? '/images/site/nook.webp'}" />`,
        ]
      : ['<meta name="robots" content="noindex" />']),
  ].join('\n    ');
  mkdirSync(dirname(file), { recursive: true });
  // Functions, so a "$" in the text isn't treated as a replacement pattern
  writeFileSync(file, template.replace('<!--head-->', () => head).replace('<!--app-->', () => render(page.path)));
}

for (const page of pages) write(join('dist', page.path, 'index.html'), page, true);
write('dist/404.html', NOT_FOUND, false);

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${address(p.path)}</loc></url>`)
    .join('\n')}\n</urlset>\n`,
);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE.url}/sitemap.xml\n`);
rmSync('dist-ssr', { recursive: true });
console.log(`Wrote ${pages.length} pages`);
