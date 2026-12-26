// The one list every scene reads from: project -> its real parts.
// Every part is a piece of the live site, cut out of a screenshot. To add a
// project, add it here and put its pictures in ./assets.
//
// wide: [middle x %, middle y %, width %] of the set on a wide window.
// tall: the same on an upright phone. No `tall` = not shown on phones.
//
// wall: the giant word, one entry per line on phones. On wide windows the lines
// join into one. em: how wide that is, as a multiple of the font size: joined, and the widest line.
// `short` shows only the first, `space` puts a gap between them.
// `phone` is the same site on a phone, for the list and the project's own page.
// No `url` = the site is not public yet, so it gets no link and no address.
import sizes from './assets/sizes.json';

const files = import.meta.glob('./assets/*.{webp,mp4}', { eager: true, query: '?url', import: 'default' });
export const file = (name, kind = 'webp') => files[`./assets/${name}.${kind}`];

const part = (picture, name, turn, wide, tall) => {
  const [width, height, round] = sizes[picture];
  return { picture, name, turn, wide, tall, src: file(picture), width, height, round };
};
// A picture for the list on a project page that does not stand in its set.
export const extra = (picture) => part(picture);

export const projects = [
  {
    id: 'legacy-textiles',
    name: 'Legacy Textile Solutions',
    menu: 'Legacy Textiles',
    wall: ['LEGACY', 'TEXTILES'],
    em: [3.5, 4.05],
    short: true,
    text: 'A site for a textile chemicals company in Lahore. Mills pick what is going wrong with their fabric, see which chemicals deal with it, and ask for a quote.',
    url: 'https://legacy-textiles.vercel.app/',
    domain: 'the live site',
    screen: file('screen-lt'),
    small: file('screen-lt-small'),
    phone: file('phone-lt'),
    sun: '#a9ccff',
    parts: [
      part('lt-dyeing', 'Dyeing', -4, [10, 61, 12], [15, 78, 21]),
      part('lt-printing', 'Printing', 4, [91, 60, 12], [85, 78, 21]),
      part('lt-quote', 'Quote button', -4, [74.5, 37, 13], [76, 35, 34]),
      part('lt-problem', 'Fabric problem finder', 2, [24.5, 87, 26], [50, 93, 46]),
      part('lt-cotton', 'Raw and washed cotton', -2, [75.5, 89, 16]),
    ],
  },
  {
    id: 'fitness-zone',
    name: 'Fitness Zone',
    wall: ['FITNESS', 'ZONE'],
    em: [3.45, 3.45],
    short: true,
    text: 'A membership platform for women, with diet plans, live Zoom classes, and a timetable that follows each visitor’s time zone.',
    url: 'https://fitnesszone.ltd/',
    domain: 'fitnesszone.ltd',
    screen: file('screen-fz'),
    small: file('screen-fz-small'),
    phone: file('phone-fz'),
    sun: '#ffb49c',
    parts: [
      part('fz-plan', 'Plan card', -4, [10, 61, 13], [16, 78, 24]),
      part('fz-days', 'Class days', 2, [79, 37, 32], [62, 35, 66]),
      part('fz-slot', 'Class time', 5, [87, 61, 17], [81, 81, 33]),
      part('fz-currency', 'Currency switch', -4, [23.5, 90, 10], [44, 95, 24]),
      part('fz-coupon', 'Coupon box', -2, [79.5, 88, 25]),
    ],
  },
  {
    id: 'kairo',
    name: 'Kairo',
    wall: ['KAIRO'],
    em: [2.7, 2.7],
    text: 'A voice companion for Windows. It speaks Urdu and English, remembers what you tell it, and asks before it sends anything.',
    url: 'https://talktokairo.com/',
    domain: 'talktokairo.com',
    screen: file('screen-kairo'),
    small: file('screen-kairo-small'),
    phone: file('phone-kairo'),
    sun: '#cbb8ff',
    parts: [
      part('kairo-orb', 'Voice orb', 0, [12, 58, 20], [19, 79, 36]),
      part('kairo-memory', 'Memory you can delete', 4, [88, 60, 17], [80, 82, 34]),
      part('kairo-warm', 'A voice to choose', -3, [76, 37, 17], [73, 35, 42]),
      part('kairo-town', 'Town Hall helpers', 2, [78.5, 89, 19]),
      part('kairo-voice', 'Another voice', -3, [23, 89, 18], [47, 95, 42]),
    ],
  },
  {
    id: 'soap-shop',
    name: 'Handmade soap shop',
    menu: 'Soap shop',
    wall: ['SOAP'],
    em: [2.2, 2.2],
    text: 'An online shop for handmade soaps, not public yet. Ingredients circle each bar, a finder suggests a soap, and visitors can put together their own.',
    screen: file('screen-soap'),
    small: file('screen-soap-small'),
    phone: file('phone-soap'),
    film: file('film-soap', 'mp4'),
    sun: '#ffc873',
    parts: [
      part('soap-green', 'Clear soap', -6, [11, 62, 18], [19, 78, 34]),
      part('soap-recipe', 'Make your own', 4, [88, 60, 18], [80, 80, 36]),
      part('soap-blue', 'Swirl soap', 5, [75, 38, 11], [80, 37, 26]),
      part('soap-finder', 'Soap finder', 2, [24.5, 90, 26], [49, 95, 56]),
      part('soap-hibiscus', 'Petal soap', -4, [78, 89, 13]),
    ],
  },
  {
    id: 'dinesync',
    name: 'DineSync',
    wall: ['DINE', 'SYNC'],
    em: [4.4, 2.3],
    text: 'QR ordering for restaurants. Guests order from their own phone, the kitchen sees the ticket at once, and the cashier closes one clear bill.',
    url: 'https://www.dinesyncapp.store/',
    domain: 'dinesyncapp.store',
    screen: file('screen-ds'),
    small: file('screen-ds-small'),
    phone: file('phone-ds'),
    sun: '#c9f5b4',
    parts: [
      part('ds-phone', 'Guest menu', -4, [10, 62, 14], [17, 79, 25]),
      part('ds-ticket', 'Kitchen ticket', 5, [87.5, 60, 18], [81, 81, 32]),
      part('ds-toast', 'Ready notice', -3, [76, 37, 17], [73, 35, 40]),
      part('ds-floor', 'Table map for waiters', -2, [24.5, 88, 19], [49, 93, 38]),
      part('ds-tickets', 'Kitchen screen', 2, [78.5, 89, 20]),
    ],
  },
  {
    id: 'rg-travels',
    name: 'RG Tour & Travels',
    menu: 'RG Travels',
    wall: ['RG', 'TRAVELS'],
    em: [5.3, 3.85],
    space: true,
    text: 'A Hajj and Umrah agency site. Pilgrims compare Hajj packages side by side, by maktab, number of days, and price in rupees.',
    url: 'https://rgtravels.pk/',
    domain: 'rgtravels.pk',
    screen: file('screen-rg'),
    small: file('screen-rg-small'),
    phone: file('phone-rg'),
    sun: '#ffec8f',
    parts: [
      part('rg-gold', 'Gold package', -4, [10.5, 62, 14.5], [17, 79, 27]),
      part('rg-platinum', 'Platinum package', 4, [89.5, 62, 14.5], [83, 79, 27]),
      part('rg-book', 'Book Now button', -4, [74.5, 37, 10], [78, 35, 25]),
      part('rg-whatsapp', 'WhatsApp button', 3, [24, 90, 12], [50, 95, 30]),
      part('rg-hotels', 'Hotels', 2, [77, 90, 17]),
    ],
  },
  {
    id: 'calcvera',
    name: 'CalcVera',
    wall: ['CALC', 'VERA'],
    em: [4.6, 2.3],
    text: 'Thirty-seven free calculators for Social Security, Medicare and tax. Every page shows its formula, a worked example, and its sources.',
    url: 'https://www.calcvera.net/',
    domain: 'calcvera.net',
    screen: file('screen-cv'),
    small: file('screen-cv-small'),
    phone: file('phone-cv'),
    sun: '#a9f2e4',
    parts: [
      part('cv-form', 'Household form', -4, [10, 62, 13.5], [17, 79, 25]),
      part('cv-table', 'Claiming ages', 4, [87.5, 60, 19], [80, 80, 35]),
      part('cv-button', 'Calculate button', -4, [74.5, 37, 10], [78, 35, 27]),
      part('cv-warning', 'Cliff warning', 2, [24.5, 90, 25]),
      part('cv-answer', 'The answer', -2, [78, 89, 23], [50, 95, 52]),
    ],
  },
  {
    id: 'fat-to-fit',
    name: 'Fat To Fit With Z',
    menu: 'Fat To Fit',
    wall: ['FAT TO', 'FIT'],
    em: [4.6, 3.0],
    space: true,
    text: 'Coaching programs with prices that follow the visitor’s country, a goal picker, online payment, and a member area.',
    url: 'https://fattofitwithz.com/',
    domain: 'fattofitwithz.com',
    screen: file('screen-ftf'),
    small: file('screen-ftf-small'),
    phone: file('phone-ftf'),
    sun: '#ffb5df',
    parts: [
      part('ftf-kickstart', 'Program card', -4, [10, 62, 12], [15, 78, 21]),
      part('ftf-goal', 'Best match', 4, [77, 84, 14], [81, 81, 33]),
      part('ftf-join', 'Join button', -4, [74.5, 37, 10], [79, 35, 24]),
      part('ftf-country', 'Price by country', 2, [25, 91, 26], [49, 95.5, 50]),
      part('ftf-loss', 'Program card', 3, [91, 60, 12]),
    ],
  },
];

const from = (id, picture, turn, wide, tall) => {
  const index = projects.findIndex((p) => p.id === id);
  const found = projects[index].parts.find((p) => p.picture === picture);
  return { ...found, turn, wide, tall, project: index };
};

export const hero = {
  id: 'top',
  wall: ['CREATIVE', 'SITES'],
  em: [6.9, 4.1],
  space: true,
  sun: '#fff6dd',
  // One piece from every project.
  parts: [
    from('dinesync', 'ds-ticket', -5, [10.5, 64, 16], [18, 80, 32]),
    from('rg-travels', 'rg-gold', 5, [90, 60, 13], [84, 78, 25]),
    from('kairo', 'kairo-orb', 0, [73.5, 40, 12.5], [82, 41, 27]),
    from('soap-shop', 'soap-green', 6, [76.5, 86, 14], [50, 93, 32]),
    from('legacy-textiles', 'lt-dyeing', 3, [24, 63, 8.5]),
    from('calcvera', 'cv-answer', -2, [22, 93, 20]),
    from('fitness-zone', 'fz-days', -2, [20, 40, 25]),
    from('fat-to-fit', 'ftf-join', -4, [91.5, 92, 9.5]),
  ],
};

// Only the first five are in the show, so that nobody is held there for long.
// All of them are in the list below it and have a page of their own.
// The first four are the main ones: they are named at the end of every page too.
export const main = projects.slice(0, 4);
export const featured = projects.slice(0, 5);
export const steps = [hero, ...featured];
