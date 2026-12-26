// What the project pages and the work list say. Every line was seen on the
// finished site or is stated in docs/FACTS.md. No `built` = not known yet, so it
// is left out. inside: [picture or null, name, what it does].
export const details = {
  dinesync: {
    kind: 'QR ordering for restaurants',
    title: 'DineSync: QR ordering for restaurants',
    description: 'DineSync lets restaurant guests order from their own phone. See the guest menu, the kitchen ticket, the waiter’s table map and the bill.',
    points: ['QR code on every table, nothing to install', 'Guest menu in English and Urdu', 'Kitchen tickets with a timer', 'Table map for the waiters', 'One bill with tax and service charge', 'Insights, backups and several branches'],
    inside: [
      ['ds-phone', 'Guest menu', 'Guests scan the code on their table and the menu opens in the browser, in English or Urdu, with notes on each dish.'],
      ['ds-ticket', 'Kitchen ticket', 'The order reaches the kitchen with the table, the dishes and a timer. The cook presses “Start cooking”, and later “Ready”.'],
      ['ds-toast', 'Ready notice', 'When the food is done, a notice says which table it is for.'],
      ['ds-floor', 'Table map', 'Waiters see every table on one screen.'],
      ['ds-bill', 'The bill', 'The cashier closes one bill for the table, with tax and service charge, and can print it on an 80 mm receipt printer.'],
      [null, 'For the owner', 'Setup, insights, backups, and several branches in one place.'],
    ],
  },
  kairo: {
    kind: 'Voice companion for Windows',
    title: 'Kairo: a voice companion for Windows, in Urdu and English',
    description: 'Kairo is a voice companion for Windows PCs that speaks Urdu and English. See its voices, the memory you can delete, and how it asks before it acts.',
    points: ['Speaks Urdu and English', 'Fourteen voices to choose from', 'Memory you can read and delete', 'Reminders, timers and notes', 'Asks before a message is sent', 'Phone remote'],
    built: ['Astro (the website)'],
    inside: [
      ['kairo-orb', 'The voice orb', 'One glowing orb is the face of Kairo. You talk to it in Urdu or in English.'],
      ['kairo-memory', 'Memory you can delete', 'What Kairo remembers can be read, entry by entry, and deleted.'],
      ['kairo-warm', 'Fourteen voices', 'Pick the voice you like to listen to.'],
      ['kairo-town', 'Town Hall', 'Longer jobs go to Town Hall.'],
      [null, 'It waits for a yes', 'Messages are not sent until you say so.'],
      [null, 'Everyday help', 'Reminders, timers, notes, help with the PC, and a remote on your phone.'],
    ],
  },
  calcvera: {
    kind: 'Free calculators for US retirement and tax',
    title: 'CalcVera: free Social Security, Medicare and tax calculators',
    description: 'CalcVera has 37 free calculators for US Social Security, Medicare, tax, mortgage and debt. Each one shows its formula, an example and its sources.',
    points: ['37 calculators in 6 topics', 'Formula and worked example on every page', 'Links to official sources', 'Runs in the browser, no sign-up', 'Dark mode', 'Maths covered by automated tests'],
    built: ['Astro', 'Cloudflare'],
    inside: [
      ['cv-form', 'The form', 'Each calculator runs in the visitor’s own browser. There is no sign-up.'],
      ['cv-answer', 'The answer', 'The result stands right beside the form.'],
      ['cv-table', 'Claiming ages', 'Social Security claiming ages from 62 to 70, side by side.'],
      ['cv-warning', 'Cliff warning', 'A notice appears when an income is close to the 400% cliff.'],
      [null, 'Formula and sources', 'Every page shows its formula, a worked example, and official sources.'],
      [null, 'What it is not', 'CalcVera gives general information. It is not financial advice.'],
    ],
  },
  'legacy-textiles': {
    kind: 'Textile chemicals company',
    title: 'Legacy Textile Solutions: textile chemicals in Lahore',
    description: 'A site for a textile chemicals company in Lahore. Mills pick a fabric problem, see which chemicals deal with it, and ask for a quote.',
    points: ['Film of a flask that dyes the cloth', 'Four stages, from pretreatment to finishing', 'Eight fabric problems with their chemicals', 'Raw and scoured cotton compared', 'Quote form'],
    built: ['React', 'Vercel'],
    inside: [
      ['lt-problem', 'Fabric problem finder', 'Mills pick one of eight problems and see which chemicals deal with it.'],
      ['lt-dyeing', 'Four stages', 'Pretreatment, dyeing, printing and finishing each have their own panel.'],
      ['lt-cotton', 'Raw and scoured cotton', 'A drop of water shows the difference between the two.'],
      ['lt-quote', 'Quote', 'A form takes the request for a quote.'],
      [null, 'Opening film', 'A flask dyes the cloth behind it, one stage at a time.'],
    ],
  },
  'rg-travels': {
    kind: 'Hajj and Umrah travel agency',
    title: 'RG Tour & Travels: a Hajj and Umrah agency site',
    description: 'A Hajj and Umrah agency site where pilgrims compare Hajj packages by maktab, number of days and price in rupees, then book or write on WhatsApp.',
    points: ['Five Hajj packages side by side', 'Maktab A and B options', 'Starting prices in rupees', '“All booked” labels', 'Book Now and WhatsApp buttons', 'Blog, reviews and question pages'],
    built: ['React', 'Node.js', 'Express', 'MongoDB'],
    inside: [
      ['rg-gold', 'Package cards', 'Silver, Comfort, Gold, Platinum and Premium stand side by side, each with a starting price in rupees.'],
      ['rg-platinum', 'Maktab A and B', 'Each package shows both maktab options. Packages that are full say “All booked”.'],
      ['rg-book', 'Book Now', 'One press starts a booking.'],
      ['rg-whatsapp', 'WhatsApp', 'One press opens a chat with the agency.'],
      [null, 'Questions and blog', 'Hajj and Umrah question pages, and a blog with Hajj tips, Umrah tips and a travel guide.'],
      [null, 'Trust', 'Reviews and the agency’s certifications have their own place.'],
    ],
  },
  'soap-shop': {
    kind: 'Online shop for handmade soap',
    title: 'An online shop for handmade soap',
    description: 'An online shop for handmade soap, not public yet. Ingredients circle each bar, a finder suggests a soap, and visitors can put together their own.',
    points: ['Ingredients that circle each bar', 'Soap finder', 'Make your own soap', 'Bag and order tracking', 'Question pages'],
    built: ['Next.js'],
    inside: [
      ['soap-green', 'What goes inside', 'The ingredients of a soap swing around the bar and stop beside it.'],
      ['soap-finder', 'Soap finder', 'Visitors say what they want for their skin and the finder suggests a soap.'],
      ['soap-recipe', 'Make your own', 'Pick a base, then add ingredients.'],
      [null, 'Bag and tracking', 'A bag, order tracking, and pages that answer questions.'],
    ],
  },
  'fitness-zone': {
    kind: 'Women’s wellness membership',
    title: 'Fitness Zone: a membership platform for women’s wellness',
    description: 'A wellness membership platform for women: diet plans, live Zoom classes, a timetable in the visitor’s own time zone, and card or local payment.',
    points: ['Plans for 60, 90 and 365 days', 'Live and recorded classes', 'Timetable in the visitor’s time zone', 'Currency switch and coupon codes', 'Cards, bank transfer, JazzCash, Easypaisa', 'Member dashboard'],
    built: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'Zoom API'],
    inside: [
      ['fz-plan', 'Plans', 'Diet plan, home workouts, or both, for 60, 90 or 365 days.'],
      ['fz-days', 'Timetable', 'Live and recorded classes, day by day.'],
      ['fz-slot', 'Your own time', 'Class times change to the time zone of the visitor.'],
      ['fz-currency', 'Currency switch', 'Prices can be shown in another currency.'],
      ['fz-coupon', 'Coupon codes', 'A box for a coupon code stands beside the plans.'],
      [null, 'Payment', 'Cards through Stripe, or a bank transfer, JazzCash or Easypaisa payment that the team checks.'],
      [null, 'Member area', 'A dashboard with diet plans and live Zoom sessions.'],
    ],
  },
  'fat-to-fit': {
    kind: 'Online fitness coaching for women',
    title: 'Fat To Fit With Z: online fitness coaching for women',
    description: 'An online nutrition and fitness coaching site for women, with a goal picker, prices that follow the visitor’s country, payment and a member area.',
    points: ['Goal picker that finds a program', 'Prices that follow the visitor’s country', 'Choice of program length', 'Online payment and member area', 'Wellness profile and follow-up forms', 'Recorded workouts and recipe e-book'],
    built: ['Next.js'],
    inside: [
      ['ftf-goal', 'Find my program', 'Visitors pick their goal and the site points at the program that fits.'],
      ['ftf-country', 'Price by country', 'Prices follow the country of the visitor.'],
      ['ftf-kickstart', 'Program cards', 'Each program comes with a choice of length.'],
      ['ftf-join', 'Join', 'Joining and paying happen online.'],
      [null, 'Member area', 'A wellness profile, follow-up forms, recorded workouts and a recipe e-book.'],
    ],
  },
};

// Where each tool was used. Only what is stated or was seen.
export const tools = [
  ['React', ['rg-travels', 'fitness-zone', 'legacy-textiles']],
  ['Node.js and Express', ['rg-travels', 'fitness-zone']],
  ['MongoDB', ['rg-travels', 'fitness-zone']],
  ['Stripe payments', ['fitness-zone']],
  ['Zoom API', ['fitness-zone']],
  ['Next.js', ['fat-to-fit', 'soap-shop']],
  ['Astro', ['calcvera', 'kairo']],
];
export const alsoUsed = ['JavaScript', 'HTML', 'CSS', 'PHP', 'MySQL', 'REST APIs', 'C++', 'Git and GitHub', 'Vite', 'Postman', 'VS Code'];

// name, what you get, projects that show it, the picture beside the list (null = yours)
export const services = [
  ['Web applications', 'Member areas, dashboards, ordering systems. Built whole: the database, the server, the screens, and putting it online.', ['dinesync', 'fitness-zone'], 'screen-ds'],
  ['Payments and integrations', 'Card checkout and subscriptions through Stripe, live classes through Zoom, and other services connected and tested in a live product.', ['fitness-zone'], 'screen-fz'],
  ['Business websites', 'Sites that help people choose and get in touch: packages side by side, reviews, quote forms, and a WhatsApp button.', ['rg-travels', 'legacy-textiles'], 'screen-rg'],
  ['Repairs and new features', 'Bugs fixed, features added, and regular upkeep, also in a site that somebody else built.', [], null],
];

export const questions = [
  ['Can you work on a site someone else built?', 'Yes. Bug fixes, new features and regular upkeep are all possible in code that somebody else wrote.'],
  ['Can my customers pay online?', 'Yes. Fitness Zone takes cards through Stripe, and also bank transfer, JazzCash and Easypaisa, which its team checks by hand.'],
  ['Can a site be in Urdu and English?', 'Yes. The guest menu in DineSync comes in English and Urdu, and Kairo speaks both.'],
  ['Can prices change for visitors from other countries?', 'Yes. Fat To Fit With Z shows prices by country, and Fitness Zone has a currency switch.'],
  ['Do you work with businesses outside Pakistan?', 'Yes. We work online, so it does not matter where you are. CalcVera, for example, is made for people in the United States.'],
  ['What does it cost?', 'It depends on what the site has to do, so there is no price list here. Tell us what you need and ask for a price.'],
  ['How long until I hear back?', 'Usually less than a day.'],
];
