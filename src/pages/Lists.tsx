import { Link, useParams } from 'react-router';
import { Card, CardGrid } from '../components/CardGrid';
import { authors, Book, books, collections, series, standalone, toHtml } from '../content';
import text from '../content/text.json';
import { newReleases } from '../releases';
import { SITE } from '../site';
import { NotFound } from './Simple';

const bookCount = (count: number) => (count === 1 ? '1 book' : `${count} books`);
const seriesCard = (s: typeof series[number]): Card => ({
  slug: s.slug, title: s.title, image: s.books[0].image, note: bookCount(s.books.length), folder: 'series',
});

/** Shows one card for a series when the list has two or more of its books. */
function groupSeries(list: Book[]): Card[] {
  const grouped = series.filter((s) => list.filter((b) => b.series === s.name).length > 1);
  const cards = list.map((book): Card => {
    const group = grouped.find((s) => s.name === book.series);
    return group ? seriesCard(group) : book;
  });
  return cards.filter((card, i) => cards.findIndex((c) => c.slug === card.slug && c.folder === card.folder) === i);
}

export const BookList = () => (
  <CardGrid title={SITE.name} intro={text.books} folder="books" cards={books}>
    <nav className="collection-links" aria-label="Collections">
      {collections.map((c) => <Link key={c.slug} to={`/collections/${c.slug}`}>{c.title}</Link>)}
    </nav>
  </CardGrid>
);

export function NewReleases() {
  const cards = newReleases(books, __BUILD_DATE__).map((b): Card => ({ ...b, note: b.released.replace(/^Scheduled for /, '') }));
  return (
    <CardGrid title="New Releases" intro={text.newReleases} folder="books" cards={cards}>
      {cards.length === 0 && <p>Our next book is on its way. Until then, <Link to="/books">browse all of our books</Link>.</p>}
    </CardGrid>
  );
}

export const FeaturedList = () => (
  <CardGrid title="Featured Books" intro={text.featured} folder="books" cards={books.filter((b) => b.featured)} />
);

export function CollectionPage() {
  const { slug } = useParams();
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return <NotFound />;
  return <CardGrid title={collection.title} intro={collection.intro} folder="books" cards={groupSeries(collection.books)} />;
}

export const SeriesList = () => (
  <CardGrid
    title="Series"
    intro={text.series}
    folder="series"
    cards={[
      ...series.map(seriesCard),
      ...(standalone.length
        ? [{ slug: 'standalone', title: 'Standalone Books', image: standalone[0].image, note: bookCount(standalone.length) }]
        : []),
    ]}
  />
);

export const StandaloneList = () => (
  <CardGrid title="Standalone Books" intro={text.standalone} folder="books" cards={standalone} />
);

export function SeriesPage() {
  const { slug } = useParams();
  const found = series.find((s) => s.slug === slug);
  if (!found) return <NotFound />;
  return (
    <CardGrid title={found.title} folder="books" cards={found.books.map((b) => ({ ...b, note: `Book ${b.bookNumber}` }))}>
      <div className="prose series-text" dangerouslySetInnerHTML={{ __html: toHtml(found.body) }} />
    </CardGrid>
  );
}

export const AuthorList = () => <CardGrid title="Our Authors" intro={text.authors} folder="authors" cards={authors} />;
