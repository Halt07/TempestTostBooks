// Catches mistakes in the content files before the site is published. Run with: yarn test
import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { authors, books, excerpt, parse } from './content';
import collectionData from './content/collections.json';
import text from './content/text.json';
import { pageInfo, pages } from './pageInfo';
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
  it('only puts books in collections that exist', () => {
    const known = collectionData.map((c) => c.slug);
    expect(books.flatMap((b) => b.collections).filter((name) => !known.includes(name))).toEqual([]);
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
  it('make plain previews', () => {
    expect(excerpt('Some *slanted* [link](/a) text')).toBe('Some slanted link text');
  });
});
