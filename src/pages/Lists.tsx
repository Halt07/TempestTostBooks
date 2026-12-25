import { CardGrid } from '../components/CardGrid';
import { authors, books } from '../content';
import text from '../content/text.json';
import { SITE } from '../site';

export const BookList = () => <CardGrid title={SITE.name} intro={text.books} folder="books" cards={books} />;

export const FeaturedList = () => (
  <CardGrid title="Featured Books" intro={text.featured} folder="books" cards={books.filter((b) => b.featured)} />
);

export const AuthorList = () => <CardGrid title="Our Authors" intro={text.authors} folder="authors" cards={authors} />;
