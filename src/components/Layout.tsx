import { ReactNode, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router';
import { asset, mailto, MENU, SITE } from '../site';

/** The header, slide-out menu and footer around every page. */
export function Layout({ children }: { children: ReactNode }) {
  const menu = useRef<HTMLDialogElement>(null);
  const { pathname } = useLocation();
  useEffect(() => menu.current?.close(), [pathname]);

  return (
    <>
      <a className="skip" href="#main">Skip to main content</a>
      <header className="header">
        <div className="wrap">
          <Link to="/" className="header-name">
            <img src={asset('/images/site/logo.webp')} alt="" width="82" height="82" />
            <span>{SITE.name}</span>
          </Link>
          <button type="button" className="oval" onClick={() => menu.current?.showModal()}>Menu</button>
        </div>
      </header>

      <dialog ref={menu} className="menu" aria-label="Menu" onClick={(e) => e.target === e.currentTarget && menu.current?.close()}>
        <div className="menu-panel">
          <div className="menu-top">
            <span>{SITE.name}</span>
            <button type="button" className="oval" onClick={() => menu.current?.close()}>Close</button>
          </div>
          <nav>
            {MENU.map((item) => (
              <NavLink key={item.to} to={item.to} end onClick={() => menu.current?.close()}>{item.label}</NavLink>
            ))}
          </nav>
        </div>
      </dialog>

      <main id="main">{children}</main>

      <footer className="wrap footer">
        <div>
          <p className="footer-title">{SITE.name}</p>
          <blockquote>
            “Though his [book] cannot be lost,<br />Yet it shall be tempest-tost.”
            <cite>- Macbeth (Act 1, Scene 3)</cite>
          </blockquote>
        </div>
        <address>
          <p>
            <a href={`tel:${SITE.phone.replace(/\D/g, '')}`}>{SITE.phone}</a><br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
        </address>
        <div>
          <p><Link to="/privacy">Privacy Policy</Link></p>
          <p>© {new Date().getFullYear()} by {SITE.name}.</p>
        </div>
        <div className='footer-newsletter'>
          <p className="footer-title">Your Literary Escape</p>
          <div className="newsletter-prompt">
            <p>Subscribe to our newsletter.<br />Parents and readers 13 and up.</p>
            <a className="button light" href={mailto('Newsletter: please sign me up')}>Sign up by email</a>
          </div>
        </div>
      </footer>
    </>
  );
}
