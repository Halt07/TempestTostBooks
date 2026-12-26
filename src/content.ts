// Loads the Markdown files in src/content. Each file's name is its web address:
// books/the-con-speare-acy.md is shown at /books/the-con-speare-acy
import { marked } from 'marked';
import collectionData from './content/collections.json';

interface Entry {
  slug: string; title: string; order: number; body: string; image?: string; imageAlt: string;
  /** Which part of the picture to keep when it's cropped: top, center, bottom, or a height like 20%. */
  crop: string;
}
export interface Book extends Entry {
  type: string; released: string; author: string; languages?: string; buy?: string; featured: boolean;
  /** The slugs of the collections it belongs to. */
  collections: string[];
  /** Who the book is for, shown under its title in lists. */
  audience?: string;
  /** Books with the same series name share a page. */
  series?: string;
  /** Which book in the series it is. */
  bookNumber?: number;
}
export interface Author extends Entry { website?: string; popular?: string }

/** Splits a file into its settings (the "key: value" lines between the --- lines) and its text. */
export function parse(file: string, source: string): { fields: Record<string, string>; body: string } {
  const match = source.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) throw new Error(`${file} must start with settings between two --- lines`);
  const fields: Record<string, string> = {};
  for (const line of match[1].split('\n')) {
    const colon = line.indexOf(':');
    if (colon > 0) fields[line.slice(0, colon).trim()] = line.slice(colon + 1).trim();
  }
  return { fields, body: match[2].trim() };
}

function load<T extends Entry>(files: Record<string, string>, extra: (fields: Record<string, string>, need: (key: string) => string) => Omit<T, keyof Entry>) {
  return Object.entries(files).map(([file, source]) => {
    const { fields, body } = parse(file, source);
    const need = (key: string) => {
      if (!fields[key]) throw new Error(`${file} is missing "${key}:"`);
      return fields[key];
    };
    const entry: Entry = {
      slug: file.split('/').pop()!.replace('.md', ''), title: need('title'), order: Number(need('order')), body,
      image: fields.image, imageAlt: fields.imageAlt ?? fields.title, crop: fields.crop ?? 'center',
    };
    return { ...entry, ...extra(fields, need) } as T;
  }).sort((a, b) => a.order - b.order);
}

export const books = load<Book>(
  import.meta.glob<string>('./content/books/*.md', { query: '?raw', import: 'default', eager: true }),
  (fields, need) => ({
    type: need('type'), released: need('released'), author: need('author'), languages: fields.languages, audience: fields.audience,
    series: fields.series, bookNumber: fields.bookNumber ? Number(fields.bookNumber) : undefined,
    collections: fields.collections?.split(',').map((name) => name.trim()) ?? [], buy: fields.buy, featured: fields.featured === 'yes',
  }),
);
export const authors = load<Author>(
  import.meta.glob<string>('./content/authors/*.md', { query: '?raw', import: 'default', eager: true }),
  (fields) => ({ website: fields.website, popular: fields.popular }),
);

const slugify = (name: string) => name.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const seriesPath = (name: string) => `/series/${slugify(name)}`;

/** Optional files for series: content/series/the-stormfire-divide.md is for The Stormfire Divide. */
export const seriesFiles = Object.fromEntries(
  Object.entries(import.meta.glob<string>('./content/series/*.md', { query: '?raw', import: 'default', eager: true }))
    .map(([file, source]) => [
      file.split('/').pop()!.replace('.md', ''),
      // The settings can be left out
      source.startsWith('---') ? parse(file, source) : { fields: {} as Record<string, string>, body: source.trim() },
    ]),
);

/** Every series named in a book's file, with its books in order. Without its own description, it uses its first book's. */
export const series = [...new Set(books.flatMap((b) => b.series ?? []))].map((name) => {
  const inSeries = books.filter((b) => b.series === name).sort((a, b) => (a.bookNumber ?? Infinity) - (b.bookNumber ?? Infinity));
  const slug = slugify(name);
  const file = seriesFiles[slug] as typeof seriesFiles[string] | undefined;
  return {
    slug, name, books: inSeries,
    title: file?.fields.title ?? name,
    body: file?.body || inSeries[0].body,
  };
});
export const standalone = books.filter((b) => !b.series);

/** Groups of books, each with its own page. One without any books yet is left out. */
export const collections = collectionData
  .map((c) => ({ ...c, books: books.filter((b) => b.collections.includes(c.slug)) }))
  .filter((c) => c.books.length > 0);

export const toHtml = (markdown: string) => marked.parse(markdown, { async: false });

/** The text without Markdown marks, cut at a word, for search results and shared links. */
export function excerpt(markdown: string, length = 160): string {
  const text = markdown.replace(/&emsp;/g, ' ').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/[*_#]/g, '').replace(/\s+/g, ' ').trim();
  return text.length <= length ? text : `${text.slice(0, length).replace(/\s+\S*$/, '')}…`;
}
