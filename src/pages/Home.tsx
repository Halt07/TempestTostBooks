import { Link } from 'react-router';
import { Icon, IconName } from '../components/Icon';
import text from '../content/text.json';
import { asset } from '../site';

const picture = (name: string, alt: string) => <img src={asset(`/images/site/${name}.webp`)} alt={alt} />;

export const Home = () => (
  <>
    <div className="paper">
      <section className="wrap hero">
        <h1>Embark on Epic Quests</h1>
        <p>{text.homeIntro}</p>
        <Link to="/books" className="button">View Our Collection</Link>
      </section>

      <Link to="/new-releases" className="ticker" aria-label="New releases">
        <span aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => <span key={i}>New Releases <Icon name="book" /> </span>)}
        </span>
      </Link>

      <div className="trio">
        {picture('book', 'Book')}
        {picture('open-book', 'Open book')}
        {picture('desk', 'Writing desk')}
      </div>

      <section className="wrap welcome">
        <h2>Your Gateway to Magic and Mystery</h2>
        <p className="lead">{text.homeWelcome}</p>
        <div className="inset">
          <p>{text.homeFocus}</p>
          <Link to="/about" className="button">Learn More</Link>
          {picture('nook', 'Comfortable reading nook')}
        </div>
      </section>
    </div>

    <section className="featured">
      <svg className="wave" viewBox="0 0 1280 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0H1280V14C1190 8 1130 16 1050 14 970 14 950 34 880 34 760 38 690 28 600 22 520 16 450 12 380 10 320 12 290 26 240 24 180 18 100 18 40 24L0 18Z" />
      </svg>
      <div className="wrap">
        <div className="featured-top">
          <h2>Featured Books</h2>
          <p>{text.homeFeatured}</p>
          <Link to="/featured" className="button light">Explore More</Link>
        </div>
        <div className="highlights">
          {text.highlights.map((item) => (
            <article key={item.title}>
              <Icon name={item.icon as IconName} />
              <h3><Link to={item.to}>{item.title}</Link></h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        <p className="older">Looking for something for older readers? <Link to="/collections/older-readers">Browse our books for older readers</Link></p>
      </div>
    </section>

    <section className="wrap gallery">
      <h2>Gallery</h2>
      <div>
        {picture('gallery-1', 'Authors dressed in medieval attire')}
        {picture('gallery-2', 'Leather bound book')}
        {picture('gallery-3', 'Dragon emerging from book')}
        {picture('gallery-4', 'Book next to computer')}
        {picture('gallery-5', 'Authors at book signing')}
      </div>
    </section>
  </>
);
