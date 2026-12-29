import { Link } from 'react-router';
import { Icon, IconName } from '../components/Icon';
import text from '../content/text.json';
import { asset, mailto } from '../site';

const picture = (name: string, alt: string) => <img src={asset(`/images/site/${name}.webp`)} alt={alt} />;

// The far wave, then the near one. Each shape is drawn twice, 1280 wide and ending as it began, so it can drift without a seam
const wave = (height: number, shape: string) => `M0 ${height}${shape}${shape}V90H0Z`;
const WAVES = [
  wave(24, 'c100 18 210 20 330 6s190-24 300-15s220 28 330 16s220-25 320-7'),
  wave(38, 'c110-20 200-22 320-10s200 26 320 16s200-28 320-19s210 33 320 13'),
];

// Each picture leads to its book or series. The order sets where it goes: see .gallery in styles.css
const GALLERY = [
  { name: 'echo', alt: 'A young dinosaur with a glowing crest and sail, eating berries', title: 'Echo’s Song', to: '/books/echos-song' },
  { name: 'castle', alt: 'A snow encrusted city floating in the clouds', title: 'The Stormfire Divide', to: '/series/the-stormfire-divide' },
  { name: 'friends', alt: 'Three friends, one holding a silver compass', title: 'The Con-Speare-acy', to: '/series/the-con-speare-acy' },
  { name: 'blooming-death', alt: 'A book on a desk beside a computer', title: 'Blooming Death', to: '/books/blooming-death' },
  { name: 'london', alt: 'A foggy street lit by lamps', title: 'Of Hooks And Hands', to: '/books/of-hooks-and-hands' },
];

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
      <div className="waves" aria-hidden="true">
        {WAVES.map((d) => <svg key={d} viewBox="0 0 2560 90" preserveAspectRatio="none"><path d={d} /></svg>)}
      </div>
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
        {GALLERY.map(({ name, alt, title, to }) => (
          <Link key={name} to={to}>{picture(`gallery-${name}`, alt)}<span>{title}</span></Link>
        ))}
      </div>
    </section>

    <section className="wrap school">
      <h2>Want an author to visit your school?</h2>
      <p>{text.schoolVisits}</p>
      <a className="button" href={mailto('School visit')}>Ask about a visit</a>
    </section>
  </>
);
