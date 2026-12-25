// What search engines and shared links see: titles, descriptions, share cards
// and structured data. All of it is made from site.js, projects.js and details.js.
import { projects } from './projects';
import { alsoUsed, details, services, tools } from './details';
import { pageOf, site } from './site';

const safe = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const full = (path) => new URL(path, site.url).href;
const data = (graph) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c')}</script>`;

const business = {
  '@type': 'Organization',
  '@id': full('/#business'),
  name: site.name,
  url: full('/'),
  logo: full('/icon-512.png'),
  description: site.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Lahore', addressCountry: 'PK' },
  knowsAbout: [...tools.map(([t]) => t), ...alsoUsed.slice(0, 6)],
  makesOffer: services.map(([name, text]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description: text } })),
};
const website = { '@type': 'WebSite', '@id': full('/#website'), name: site.name, url: full('/'), inLanguage: 'en', publisher: { '@id': full('/#business') } };

// The opening film plays on a first visit or a reload, not on every way back home.
const film = `<script>try{var n=performance.getEntriesByType('navigation')[0];if((!location.hash||location.hash==='#top')&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&(!sessionStorage.seen||(n&&n.type==='reload')))document.documentElement.classList.add('film');sessionStorage.seen=1}catch(e){}</script>`;

export function headOf(page) {
  if (page === '404') return `<title>Page not found | ${site.name}</title>\n    <meta name="robots" content="noindex" />`;
  const home = page === 'home';
  const project = projects.find((p) => p.id === page);
  const path = home ? '/' : pageOf(page);
  const name = home ? site.title : details[page].title;
  const title = home || `${name} | ${site.name}`.length > 65 ? name : `${name} | ${site.name}`;
  const text = home ? site.description : details[page].description;
  const graph = home
    ? [website, business, { '@type': 'ItemList', name: 'Projects', itemListElement: projects.map((p, i) => ({ '@type': 'ListItem', position: i + 1, name: p.name, url: full(pageOf(p.id)) })) }]
    : [
      { '@type': 'WebPage', '@id': full(path), url: full(path), name, description: text, inLanguage: 'en', isPartOf: { '@id': full('/#website') }, about: { '@type': 'CreativeWork', name: project.name, description: project.text, ...(project.url && { url: project.url }) } },
      website,
      { '@type': 'BreadcrumbList', itemListElement: [[site.name, '/'], [project.name, path]].map(([n, to], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: full(to) })) },
    ];
  return [
    `<title>${safe(title)}</title>`,
    `<meta name="description" content="${safe(text)}" />`,
    `<link rel="canonical" href="${full(path)}" />`,
    '<meta property="og:type" content="website" />',
    `<meta property="og:site_name" content="${site.name}" />`,
    `<meta property="og:url" content="${full(path)}" />`,
    `<meta property="og:title" content="${safe(name)}" />`,
    `<meta property="og:description" content="${safe(text)}" />`,
    `<meta property="og:image" content="${full('/og-image.jpg')}" />`,
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    `<meta property="og:image:alt" content="A sunlit blue room with a screen and cut-out pieces of eight websites, and the words Creative Sites on the wall" />`,
    '<meta name="twitter:card" content="summary_large_image" />',
    data(graph),
    ...(home ? [film] : []),
  ].join('\n    ');
}

// robots.txt, sitemap.xml and llms.txt come from the same lists.
export function files(today) {
  const paths = ['/', ...projects.map((p) => pageOf(p.id))];
  return {
    'robots.txt': `User-agent: *\nAllow: /\n\nSitemap: ${full('/sitemap.xml')}\n`,
    'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map((p) => `  <url><loc>${full(p)}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`,
    'llms.txt': [
      `# ${site.name}`, '', `> ${site.description} Based in ${site.place}.`, '',
      '## Services', '', ...services.map(([name, text]) => `- ${name}: ${text}`), '',
      '## Projects', '', ...projects.map((p) => `- [${p.name}](${full(pageOf(p.id))}): ${details[p.id].kind}. ${p.text}${details[p.id].built ? ` Built with ${details[p.id].built.join(', ')}.` : ''}`), '',
      '## Tools', '', `${[...tools.map(([t]) => t), ...alsoUsed].join(', ')}.`, '',
      '## Contact', '', `- [Contact form](${full('/#contact')})`, ...(site.email ? [`- ${site.email}`] : []), '',
    ].join('\n'),
  };
}
