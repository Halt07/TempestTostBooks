import { ReactNode } from 'react';
import { Link } from 'react-router';
import { Cover } from './Cover';

export interface Card {
  slug: string; title: string; image?: string; audience?: string;
  /** Shown under the title, such as "Book 2". */
  note?: string;
  /** Where its page is, if it isn't the same as the rest of the list. */
  folder?: string;
}

/** A titled page of pictures that link to the pages in `folder`. */
export const CardGrid = ({ title, intro, folder, cards, children }: {
  title: string; intro?: string; folder: string; cards: Card[];
  /** Shown between the introduction and the pictures. */
  children?: ReactNode;
}) => (
  <section className="wide list-page">
    <h1>{title}</h1>
    {intro && <p className="intro">{intro}</p>}
    {children}
    <div className={folder === 'authors' ? 'cards' : 'cards swirl'}>
      {cards.map((card) => (
        <Link key={card.slug} to={`/${card.folder ?? folder}/${card.slug}`} className="card">
          <Cover image={card.image} alt="" title={card.title} />
          <span>{card.title}{card.note && <small>{card.note}</small>}{card.audience && <small>{card.audience}</small>}</span>
        </Link>
      ))}
    </div>
  </section>
);
