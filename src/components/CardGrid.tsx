import { ReactNode } from 'react';
import { Link } from 'react-router';
import { Cover } from './Cover';

export interface Card { slug: string; title: string; image?: string; audience?: string }

/** A titled page of pictures that link to the pages in `folder`. */
export const CardGrid = ({ title, intro, folder, cards, children }: {
  title: string; intro: string; folder: string; cards: Card[];
  /** Shown between the introduction and the pictures. */
  children?: ReactNode;
}) => (
  <section className="wide list-page">
    <h1>{title}</h1>
    <p className="intro">{intro}</p>
    {children}
    <div className="cards">
      {cards.map((card) => (
        <Link key={card.slug} to={`/${folder}/${card.slug}`} className="card">
          <Cover image={card.image} alt="" title={card.title} />
          <span>{card.title}{card.audience && <small>{card.audience}</small>}</span>
        </Link>
      ))}
    </div>
  </section>
);
