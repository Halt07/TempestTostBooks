// Used only by scripts/prerender.mjs, to turn each page into HTML during the build
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import { App } from './App';

export { NOT_FOUND, pages } from './pageInfo';
export { asset, SITE } from './site';

export const render = (path: string) => {
  const base = import.meta.env.BASE_URL;
  return renderToString(
    <StaticRouter basename={base} location={base.replace(/\/$/, '') + path}>
      <App />
    </StaticRouter>,
  );
};
