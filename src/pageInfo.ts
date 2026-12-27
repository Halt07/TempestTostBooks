// Every page's address, title and description, for browser tabs, search engines and shared links.
// The build makes one HTML file for each.
import { authors, books, collections, excerpt, series, standalone } from './content';
import text from './content/text.json';
import { SITE } from './site';

export interface PageInfo { path: string; title: string; description: string; image?: string }

const page = (path: string, title: string, description: string, image?: string): PageInfo => ({
  path, title: `${title} | ${SITE.name}`, description, image,
});

export const pages: PageInfo[] = [
  { path: '/', title: `${SITE.name} | Book Publisher`, description: SITE.description },
  page('/about', 'About Us', excerpt(text.about)),
  page('/authors', 'Our Authors', text.authors),
  page('/new-releases', 'New Releases', text.newReleases),
  page('/featured', 'Featured Books', text.featured),
  page('/books', 'All Books', text.books),
  page('/privacy', 'Privacy Policy', `Privacy policy for visitors to ${SITE.name}.`),
  page('/series', 'Series', text.series),
  ...series.map((s) => page(`/series/${s.slug}`, s.title, excerpt(s.body), s.books[0].image)),
  ...(standalone.length ? [page('/series/standalone', 'Standalone Books', text.standalone)] : []),
  ...collections.map((c) => page(`/collections/${c.slug}`, c.title, c.intro)),
  ...books.map((b) => page(`/books/${b.slug}`, b.title, excerpt(b.body), b.image)),
  ...authors.map((a) => page(`/authors/${a.slug}`, a.title, excerpt(a.body), a.image)),
];

export const NOT_FOUND = page('/404', 'Page not found', 'This page could not be found.');

export const pageInfo = (path: string): PageInfo =>
  pages.find((p) => p.path === (path.replace(/\/+$/, '') || '/')) ?? NOT_FOUND;
