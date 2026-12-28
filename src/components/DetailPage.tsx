import { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router';
import { toHtml } from '../content';
import { asset } from '../site';

interface Neighbor { to: string; title: string }
interface DetailPageProps {
  title: string; image?: string; crop: string; body: string;
  facts: { label: string; value: ReactNode }[];
  /** Whether mist clears from the picture as the page opens. */
  misty?: boolean;
  /** Shown beside the text, such as the whole cover. */
  aside?: ReactNode;
  /** Shown under the text, such as a link to buy the book. */
  action?: ReactNode;
  previous?: Neighbor; next?: Neighbor;
}

const MIST = { '--mist': `url(${asset('/images/site/mist.webp')})`, '--spray': `url(${asset('/images/site/spray.webp')})` } as CSSProperties;

/** Starts the mist again once a slow picture arrives, so it isn't over before there's something to see. */
const restart = (top: HTMLElement) => top.getAnimations({ subtree: true }).forEach((mist) => { mist.currentTime = 0; });

/** A picture fading into the page, then facts and text: the layout of every book and author page. */
export const DetailPage = ({ title, image, crop, misty, body, facts, aside, action, previous, next }: DetailPageProps) => (
  <>
    {/* The key gives each book fresh mist when moving between them */}
    <header key={title} className={`detail-top${image ? '' : ' no-picture'}${image && misty ? ' misty' : ''}`}>
      {image && <img src={asset(image)} alt="" style={{ objectPosition: `center ${crop}` }} onLoad={(e) => restart(e.currentTarget.parentElement!)} />}
      {image && misty && (
        <div className="mist" aria-hidden="true" style={MIST}>{[1, 2, 3, 4, 5, 6].map((layer) => <i key={layer} />)}</div>
      )}
      <h1 className="wide">{title}</h1>
    </header>
    <div className={aside ? 'wide detail with-aside' : 'wide detail'}>
      <div>
        <dl className="facts">
          {facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}
        </dl>
        <div className="prose" dangerouslySetInnerHTML={{ __html: toHtml(body) }} />
        {action}
      </div>
      {aside}
    </div>
    {(previous || next) && (
      <nav className="wide neighbors" aria-label="More">
        {previous ? <Link to={previous.to} title={previous.title}>‹ Previous</Link> : <span />}
        {next && <Link to={next.to} title={next.title}>Next ›</Link>}
      </nav>
    )}
  </>
);
