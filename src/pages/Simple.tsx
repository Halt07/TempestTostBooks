import { Link } from 'react-router';

export const Privacy = () => (
  <section className="wrap simple">
    <h1>Privacy Policy</h1>
    <p>We don’t use cookies, ads or analytics, and we don’t collect information about visitors to this site.</p>
    <p>
      This site is hosted by GitHub, which logs visitors’ IP addresses for security. Links to other sites, such as Amazon,
      have their own privacy policies.
    </p>
    <p>
      If you email us, we use your address only to reply. If you join our newsletter, we use it only to send the newsletter, and you can ask to be removed at any time.
      {' '}We never sell or share it.
    </p>
    <p>Children under 13: please ask a parent or guardian to email us for you.</p>
    <p>Last updated December 26, 2026.</p>
  </section>
);

export const NotFound = () => (
  <section className="wrap simple">
    <h1>Page not found</h1>
    <p>That page doesn’t exist. <Link to="/">Go to the home page</Link></p>
  </section>
);
