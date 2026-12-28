import { Link, useParams } from 'react-router';
import { Cover } from '../components/Cover';
import { DetailPage } from '../components/DetailPage';
import { authors, books, seriesPath } from '../content';
import { asset } from '../site';
import { NotFound } from './Simple';

/** Finds the entry for this address, and links to the ones before and after it. */
function useEntry<T extends { slug: string; title: string }>(entries: T[], folder: string) {
  const { slug } = useParams();
  const index = entries.findIndex((e) => e.slug === slug);
  const link = (e?: T) => e && { to: `/${folder}/${e.slug}`, title: e.title };
  return index < 0 ? null : { entry: entries[index], previous: link(entries[index - 1]), next: link(entries[index + 1]) };
}

export function BookPage() {
  const found = useEntry(books, 'books');
  if (!found) return <NotFound />;
  const { entry: book, ...links } = found;
  const author = authors.find((a) => a.slug === book.author)!;
  return (
    <DetailPage
      {...book}
      {...links}
      misty
      facts={[
        ...(book.series ? [{ label: 'Series', value: <Link to={seriesPath(book.series)}>{book.series}, Book {book.bookNumber}</Link> }] : []),
        { label: 'Project type', value: book.type },
        { label: 'Date', value: book.released },
        ...(book.languages ? [{ label: 'Available Languages', value: book.languages }] : []),
        { label: 'Author', value: <Link to={`/authors/${author.slug}`}>{author.title}</Link> },
      ]}
      aside={<Cover image={book.image} alt={book.imageAlt} title={book.title} />}
      // Amazon's official badge. Its rules: don't recolor, crop or change it, and only link it to Amazon
      action={book.buy && (
        <>
          <a href={book.buy} className="amazon-badge">
            <img src={asset('/images/site/available-at-amazon.png')} alt="Available at Amazon" width="1200" height="575" />
          </a>
          <p className="trademark">Amazon’s trademark is used under license from Amazon.com, Inc. or its affiliates.</p>
        </>
      )}
    />
  );
}

export function AuthorPage() {
  const found = useEntry(authors, 'authors');
  if (!found) return <NotFound />;
  const { entry: author, ...links } = found;
  const popular = books.find((b) => b.slug === author.popular);
  return (
    <DetailPage
      {...author}
      {...links}
      facts={[
        ...(author.website ? [{ label: 'More About This Author', value: <a href={author.website}>{author.website.replace(/^https?:\/\//, '')}</a> }] : []),
        ...(popular ? [{ label: 'Most Popular Book', value: <Link to={`/books/${popular.slug}`}>{popular.title}</Link> }] : []),
      ]}
    />
  );
}
