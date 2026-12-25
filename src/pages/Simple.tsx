import { Link } from 'react-router';

export const Privacy = () => (
  <section className="wrap simple">
    <h1>Privacy Policy</h1>
    <p>We do not collect any data of visitors to this site.</p>
  </section>
);

export const NotFound = () => (
  <section className="wrap simple">
    <h1>Page not found</h1>
    <p>That page doesn’t exist. <Link to="/">Go to the home page</Link></p>
  </section>
);
