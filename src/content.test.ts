// Catches mistakes in the content files before the site is published. Run with: yarn test
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { authors, books, excerpt, parse, series, seriesFiles } from './content';
import collectionData from './content/collections.json';
import text from './content/text.json';
import { pageInfo, pages } from './pageInfo';
import { newReleases, releaseDate } from './releases';
import { MENU } from './site';

const entries = [...books, ...authors];
const noPage = (path: string) => pageInfo(path).path !== path;

describe('content', () => {
  it('has pictures that exist', () => {
    expect(entries.flatMap((e) => e.image ?? []).filter((path) => !existsSync(`public${path}`))).toEqual([]);
  });
  it('has text for every page', () => {
    expect(entries.filter((e) => !e.body).map((e) => e.slug)).toEqual([]);
  });
  it('gives every book and author a number for its order', () => {
    expect(entries.filter((e) => !Number.isFinite(e.order)).map((e) => e.slug)).toEqual([]);
  });
  it('has release dates that can be read, or "Coming soon"', () => {
    const wrong = books.filter((b) => b.released !== 'Coming soon' && !releaseDate(b.released));
    expect(wrong.map((b) => `${b.slug}: ${b.released}`)).toEqual([]);
  });
  it('only puts books in collections that exist', () => {
    const known = collectionData.map((c) => c.slug);
    expect(books.flatMap((b) => b.collections).filter((name) => !known.includes(name))).toEqual([]);
  });
  it('gives every book in a series its own whole number', () => {
    const wrong = series.filter(({ books: list }) => list.some((b) => !Number.isInteger(b.bookNumber))
      || new Set(list.map((b) => b.bookNumber)).size !== list.length);
    expect(wrong.map((s) => s.title)).toEqual([]);
    // A number without a series is probably a missing or mistyped "series:" line
    expect(books.filter((b) => b.bookNumber !== undefined && !b.series).map((b) => b.slug)).toEqual([]);
  });
  it('names each series description after a series', () => {
    expect(Object.keys(seriesFiles).filter((slug) => !series.some((s) => s.slug === slug))).toEqual([]);
  });
  it('names an author file for every book', () => {
    expect(books.filter((b) => noPage(`/authors/${b.author}`)).map((b) => b.slug)).toEqual([]);
  });
  it('names a book file for every popular book', () => {
    expect(authors.filter((a) => a.popular && noPage(`/books/${a.popular}`)).map((a) => a.slug)).toEqual([]);
  });
});

describe('pages', () => {
  it('each have their own address', () => {
    expect(new Set(pages.map((p) => p.path)).size).toBe(pages.length);
  });
  it('include everything in the menu and home page highlights', () => {
    expect([...MENU, ...text.highlights].map((link) => link.to).filter(noPage)).toEqual([]);
  });
});

describe('helpers', () => {
  it('split settings from text, keeping colons in values', () => {
    expect(parse('x.md', '---\ntitle: One: Two\n---\n\nText')).toEqual({ fields: { title: 'One: Two' }, body: 'Text' });
  });
  it('read release dates', () => {
    expect(['October 3, 2026', 'Scheduled for January 1, 2027', 'June 2025', 'Coming soon', 'Octobr 3, 2026'].map(releaseDate))
      .toEqual(['2026-10-03', '2027-01-01', '2025-06-01', undefined, undefined]);
  });
  it('list the books from the past 6 months, newest first', () => {
    const list = ['June 25, 2026', 'June 26, 2026', 'December 26, 2026', 'December 27, 2026', 'Coming soon'].map((released) => ({ released }));
    expect(newReleases(list, '2026-12-26').map((b) => b.released)).toEqual(['December 26, 2026', 'June 26, 2026']);
    expect(newReleases(list, '2027-01-31').map((b) => b.released)).toEqual(['December 27, 2026', 'December 26, 2026']);
  });
  it('make plain previews', () => {
    expect(excerpt('Some *slanted* [link](/a) text')).toBe('Some slanted link text');
  });
});
