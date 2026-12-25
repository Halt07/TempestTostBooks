import { ReactNode } from 'react';
import { Link } from 'react-router';
import { toHtml } from '../content';
import { asset } from '../site';

interface Neighbor { to: string; title: string }
interface DetailPageProps {
  title: string; image?: string; crop: string; body: string;
  facts: { label: string; value: ReactNode }[];
  /** Shown beside the text, such as the whole cover. */
  aside?: ReactNode;
  /** Shown under the text, such as a link to buy the book. */
  action?: ReactNode;
  previous?: Neighbor; next?: Neighbor;
}

/** A picture fading into the page, then facts and text: the layout of every book and author page. */
export const DetailPage = ({ title, image, crop, body, facts, aside, action, previous, next }: DetailPageProps) => (
  <>
    <header className={image ? 'detail-top' : 'detail-top no-picture'}>
      {image && <img src={asset(image)} alt="" style={{ objectPosition: `center ${crop}` }} />}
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
