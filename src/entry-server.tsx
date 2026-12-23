import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { jsonLd, metaFor, routes } from './lib/seo';
import { site } from './config';

export const paths = Object.keys(routes);
export const siteUrl = site.url;
export const gscToken = (import.meta.env.VITE_GSC_VERIFICATION ?? '').trim();

export function render(path: string) {
  return {
    html: renderToString(<StaticRouter location={path}><App /></StaticRouter>),
    meta: metaFor(path),
    ld: jsonLd(path),
  };
}
