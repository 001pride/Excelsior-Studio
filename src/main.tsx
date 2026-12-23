import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/instrument-sans';
import './styles/index.css';
import App from './App';
import { site } from './config';

if (site.gaId) {
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(site.gaId)}`;
  document.head.appendChild(s);
  const w = window as unknown as { dataLayer: unknown[] };
  w.dataLayer = w.dataLayer || [];
  function gtag(..._args: unknown[]) { w.dataLayer.push(arguments); } // gtag expects the arguments object
  gtag('js', new Date());
  gtag('config', site.gaId);
}

const root = document.getElementById('root')!;
const app = <StrictMode><BrowserRouter><App /></BrowserRouter></StrictMode>;
// Built pages arrive pre-rendered; the dev server starts empty
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
