import { toHtml } from '../content';
import text from '../content/text.json';
import { asset, mailto, SITE } from '../site';

export const About = () => (
  <>
    <section className="wrap about-top">
      <img src={asset('/images/site/nook.webp')} alt="Comfortable reading nook" />
      <h1>About Us</h1>
    </section>
    <section className="wrap about">
      <h2>Who Are We?</h2>
      <div dangerouslySetInnerHTML={{ __html: toHtml(text.about) }} />
      <h2>Contact Us</h2>
      <p>Let us know what you think.</p>
      <p>Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.</p>
      <a className="button light" href={mailto('Message from your website')}>Send us an email</a>
    </section>
  </>
);
