import { Link, useParams } from 'react-router';
import { CardGrid } from '../components/CardGrid';
import { authors, books, collections } from '../content';
import text from '../content/text.json';
import { SITE } from '../site';
import { NotFound } from './Simple';

export const BookList = () => (
  <CardGrid title={SITE.name} intro={text.books} folder="books" cards={books}>
    <nav className="collection-links" aria-label="Collections">
      {collections.map((c) => <Link key={c.slug} to={`/collections/${c.slug}`}>{c.title}</Link>)}
    </nav>
  </CardGrid>
);

export const FeaturedList = () => (
  <CardGrid title="Featured Books" intro={text.featured} folder="books" cards={books.filter((b) => b.featured)} />
);

export function CollectionPage() {
  const { slug } = useParams();
  const collection = collections.find((c) => c.slug === slug);
  if (!collection) return <NotFound />;
  return <CardGrid title={collection.title} intro={collection.intro} folder="books" cards={collection.books} />;
}

export const AuthorList = () => <CardGrid title="Our Authors" intro={text.authors} folder="authors" cards={authors} />;
