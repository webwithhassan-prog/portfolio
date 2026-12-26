# Creative Sites

The website of Creative Sites: a home page, a page for each project, a page for each kind of business, and a contact form.
Vite, React and GSAP. Every page is written as plain HTML while building.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # the finished site in dist/
npm run lint
```

## Where to change things

| What | File |
|---|---|
| Name, address of the site, email, WhatsApp, form key | `src/site/site.js` |
| Projects: name, short text, colours, cut-out parts | `src/site/projects.js` |
| Projects: points, parts, tools. Also services, skills, questions | `src/site/details.js` |
| Pages for restaurants, travel agencies, fitness, factories, shops | `src/site/trades.js` |
| The big lines that light up while scrolling | `src/site/Site.jsx` |
| Titles, descriptions, share card, sitemap, robots, llms.txt | `src/site/head.js` |
| Movement, one file each with a comment on top | `src/site/motion/` |
| The set (hero and projects) | `src/site/set.css` |
| Everything below the set | `src/site/page.css` |
| What answers when you point at it: lines, buttons, arrows, pictures | `src/site/point.css` |
| The end of the page and its giant name | `src/site/Foot.jsx`, `motion/sign.js` |

**A new domain:** change `url` in `src/site/site.js` and build. Then send the old domain to the new one with 301 redirects and use Change of Address in Search Console.

**A new project:** put a 1440 × 900 screenshot (`screen-x.webp`), a 720 wide copy (`screen-x-small.webp`) a phone picture (`phone-x.webp`, 585 × 1200) and the cut-out parts in `src/site/assets/`, then add it to `projects.js` and `details.js`. Its page, its place in the list and the sitemap follow by themselves; only the share picture (`public/share/<id>.jpg`, 1200 × 630) has to be made by hand. The same goes for a new page in `trades.js`. The first five in `projects.js` are in the scrolling show, the first four are the main ones: they get the big cards and are named at the end of every page. No text on the site says how many projects there are.

## Good to know

- `pages.plugin.js` turns `src/site/render.jsx` into one HTML file per page. `robots.txt`, `sitemap.xml`, `llms.txt` and `404.html` are made there too, so they are not in `public/`.
- `vercel.json` lets browsers keep everything in `/assets/` for a year. Their names change with their content, so nobody sees an old file. It also sends `www` to the address without it and sets the security headers.
- The opening film plays on a first visit or a reload, but not on a slow connection. With "reduce motion" on, nothing moves and all sets stand one under another.
- Only the big lines (`motion/speak.js`) and the end of the page, which slides out from under the page above it, follow the scroll in both directions.
- The form keeps what is written in the tab until it is sent. `/?like=<id>#contact` tells it which project or trade the visitor comes from. Before the script is there the form sends by itself, straight to Web3Forms, which brings the visitor back to `/#sent`. `botcheck` is a hidden box that only spam programs tick.
- The fonts, Playfair and Instrument Sans, are served from the site itself. Both are free under the SIL Open Font License. `src/site/fonts/playfair.woff2` is cut down to the normal letter width: the giant words are measured with it, so another file or width needs new `em` numbers in `projects.js`.
- Widths: under 700 px is the phone layout, 700 to 860 px the tablet, both at the end of `page.css`. On a phone the main cards lie on each other like a deck, and the screen in “What you can ask for” follows the line being read.
- The room and its sunlight were drawn by a script; there are no AI-made pictures. All project pictures are taken from the real sites.
