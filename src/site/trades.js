// Pages for the kinds of business we have built for. Every line is something
// that was seen on the finished project (docs/FACTS.md), said for the next one.
//
// from: the project whose screen and cards stand in the set. wall / em: the word
// on the wall, as in projects.js. proof: the projects to look at.
export const trades = [
  {
    id: 'restaurants',
    name: 'Restaurants and cafés',
    from: 'dinesync',
    wall: ['TABLES'], em: [3.3, 3.3],
    title: 'Websites and QR ordering for restaurants',
    description: 'QR menus, kitchen tickets and one clear bill: websites and ordering systems for restaurants and cafés, built by Creative Sites in Lahore.',
    text: 'We built DineSync, where guests order from their own phone and the kitchen sees the ticket at once.',
    can: [
      ['For your guests', ['A menu that opens from a QR code on the table', 'English and Urdu', 'Notes on each dish', 'Nothing to install']],
      ['For your team', ['Kitchen tickets with a timer', 'A map of every table for the waiters', 'One bill with tax and service charge', 'A receipt on an 80 mm printer']],
      ['For you', ['Insights and backups', 'Several branches in one place']],
    ],
    proof: ['dinesync'],
    ask: ['Can I use DineSync as it is?', 'Yes, it is a finished product with monthly plans on its own site. If your place works in another way, we can build something for you instead.'],
  },
  {
    id: 'travel-agencies',
    name: 'Hajj and Umrah agencies',
    from: 'rg-travels',
    wall: ['PILGRIMS'], em: [4.0, 4.0],
    title: 'Websites for Hajj and Umrah agencies',
    description: 'Hajj packages side by side, maktab options, prices in rupees and a WhatsApp button: websites for travel agencies, built by Creative Sites in Lahore.',
    text: 'We built the site of RG Tour & Travels, where pilgrims compare packages side by side and then book or write on WhatsApp.',
    can: [
      ['Packages', ['Cards that stand side by side', 'Maktab A and B on each package', 'Starting prices in rupees', 'An “All booked” label when one is full']],
      ['Getting in touch', ['A Book Now button', 'A chat on WhatsApp with one press']],
      ['Trust', ['Reviews and certifications', 'Question pages for Hajj and Umrah', 'A blog with tips and a travel guide']],
    ],
    proof: ['rg-travels'],
    ask: ['Can pilgrims write to us on WhatsApp?', 'Yes. On RG Tour & Travels one press opens a chat with the agency, and Book Now starts a booking.'],
  },
  {
    id: 'fitness-coaching',
    name: 'Gyms and fitness coaches',
    from: 'fitness-zone',
    wall: ['MEMBERS'], em: [4.25, 4.25],
    title: 'Membership websites for gyms and coaches',
    description: 'Plans, live Zoom classes, online payment and a member area: membership websites for gyms and fitness coaches, built by Creative Sites in Lahore.',
    text: 'We built two sites where people pick a plan, pay online and train from home: Fitness Zone and Fat To Fit With Z.',
    can: [
      ['Plans', ['Programs with a choice of length', 'A goal picker that finds the right one', 'Coupon codes', 'Prices by country, or a currency switch']],
      ['Classes', ['Live classes on Zoom', 'Recorded workouts', 'A timetable in the visitor’s own time zone']],
      ['Payment and members', ['Cards through Stripe', 'Bank transfer, JazzCash and Easypaisa, checked by your team', 'A dashboard with diet plans', 'Follow-up forms']],
    ],
    proof: ['fitness-zone', 'fat-to-fit'],
    ask: ['Can members abroad pay too?', 'Yes. Fitness Zone takes cards through Stripe and can show its prices in another currency.'],
  },
  {
    id: 'manufacturers',
    name: 'Factories and suppliers',
    from: 'legacy-textiles',
    wall: ['MILLS'], em: [2.55, 2.55],
    title: 'Websites for factories and suppliers',
    description: 'Products explained by the problem they solve, and a form that asks for a quote: websites for factories and suppliers, built by Creative Sites in Lahore.',
    text: 'We built the site of Legacy Textile Solutions, where a mill picks its fabric problem and sees which chemicals deal with it.',
    can: [
      ['Finding the product', ['Start from the problem, not from a list of codes', 'One panel for each stage of the work', 'Two results compared side by side']],
      ['Asking for a price', ['A form that takes the request for a quote', 'A quote button that is easy to find']],
      ['First impression', ['A film of your process that opens the page']],
    ],
    proof: ['legacy-textiles'],
    ask: ['Can the site be in Urdu as well?', 'Yes. We have done that before: the guest menu in DineSync comes in English and Urdu.'],
  },
  {
    id: 'online-shops',
    name: 'Online shops',
    from: 'soap-shop',
    wall: ['SHOPS'], em: [2.95, 2.95],
    title: 'Online shops for handmade products',
    description: 'A product finder, a make-your-own page, a bag and order tracking: online shops for handmade products, built by Creative Sites in Lahore.',
    text: 'We are building a shop for handmade soap. It is not public yet, but you can look inside.',
    can: [
      ['Choosing', ['A finder that suggests a product', 'A page where visitors put together their own', 'What goes inside, shown around the product']],
      ['Buying', ['A bag', 'Order tracking', 'Pages that answer questions']],
      ['Payment', ['Cards through Stripe', 'Bank transfer, JazzCash or Easypaisa', 'Both run on Fitness Zone today']],
    ],
    proof: ['soap-shop', 'fitness-zone'],
    ask: ['Can customers pay with JazzCash or Easypaisa?', 'Yes. On Fitness Zone people pay that way today, and its team checks each payment by hand.'],
  },
];
export const tradesOf = (project) => trades.filter((t) => t.proof.includes(project));
