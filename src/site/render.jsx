// Runs while building (and in the dev server): turns every page into plain
// HTML, so search engines and slow phones have the words before any script.
import { renderToString } from 'react-dom/server';
import Site from './Site.jsx';
import { files, headOf } from './head';
import { projects } from './projects';
import { trades } from './trades';
import { pageOf, tradeOf } from './site';

export const pages = Object.fromEntries([
  ['home', '/'],
  ...projects.map((p) => [p.id, pageOf(p.id)]),
  ...trades.map((t) => [t.id, tradeOf(t.id)]),
  ['404', '/404.html'],
]);

export const render = (page) => ({ page, head: headOf(page), body: renderToString(<Site page={page} />) });
export { files };
