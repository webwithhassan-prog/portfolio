// Writes a real HTML file for every page listed in src/site/render.jsx, both in
// the dev server and in the build, with index.html as the frame.
import { readFile } from 'node:fs/promises';
import react from '@vitejs/plugin-react';
import { createServer } from 'vite';

const RENDER = '/src/site/render.jsx';
const today = () => new Date().toISOString().slice(0, 10);
const fill = (frame, { page, head, body }) => frame
  .replace('<!--head-->', () => head)
  .replace('data-page=""', () => `data-page="${page}"`)
  .replace('<!--body-->', () => body);

export default function pages() {
  let root;
  return {
    name: 'pages',
    enforce: 'post',
    configResolved(config) { root = config.root; },

    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        try {
          const path = new URL(req.url, 'http://x').pathname;
          const isPage = !path.includes('.') && req.headers.accept?.includes('text/html');
          const wanted = path === '/' || isPage || path === '/404.html' || /^\/(robots|llms)\.txt$|^\/sitemap\.xml$/.test(path);
          if (!wanted) { next(); return; }
          const { files, pages: all, render } = await server.ssrLoadModule(RENDER);
          const file = files(today())[path.slice(1)];
          if (file) { res.setHeader('Content-Type', 'text/plain; charset=utf-8'); res.end(file); return; }
          const page = Object.keys(all).find((id) => all[id] === path || all[id] === `${path}/`) ?? '404';
          const frame = await readFile(`${root}/index.html`, 'utf8');
          res.statusCode = page === '404' ? 404 : 200;
          res.setHeader('Content-Type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml('/index.html', fill(frame, render(page))));
        } catch (error) { server.ssrFixStacktrace(error); next(error); }
      });
    },

    generateBundle: {
      order: 'post',
      async handler(_, bundle) {
        const server = await createServer({
          root, configFile: false, logLevel: 'error', appType: 'custom', plugins: [react()],
          server: { middlewareMode: true, hmr: false, ws: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] },
        });
        try {
          const { files, pages: all, render } = await server.ssrLoadModule(RENDER);
          // The rendered pages name pictures by their source path; the build gave them new names.
          const built = new Map(Object.values(bundle).flatMap((f) => (f.type === 'asset' ? (f.originalFileNames ?? []).map((from) => [`/${from}`, `/${f.fileName}`]) : [])));
          const real = (html) => html.replace(/\/src\/site\/assets\/[\w.-]+/g, (path) => {
            if (!built.has(path)) throw new Error(`No built file for ${path}`);
            return built.get(path);
          });
          const frame = String(bundle['index.html'].source);
          for (const [page, path] of Object.entries(all)) {
            const source = real(fill(frame, render(page)));
            if (page === 'home') bundle['index.html'].source = source;
            else this.emitFile({ type: 'asset', fileName: path.endsWith('/') ? `${path.slice(1)}index.html` : path.slice(1), source });
          }
          for (const [fileName, source] of Object.entries(files(today()))) this.emitFile({ type: 'asset', fileName, source });
        } finally { await server.close(); }
      },
    },
  };
}
