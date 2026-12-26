// Everything about the business in one place. When the new domain is bought,
// change `url` here: titles, sitemap, robots, llms.txt and share links follow.
export const site = {
  name: 'Creative Sites',
  url: 'https://hassanarslan.dev',
  place: 'Lahore, Pakistan',
  title: 'Creative Sites | Websites and web apps from Lahore, Pakistan',
  description: 'Creative Sites builds websites and web apps, front to back. See eight projects: restaurant ordering, Hajj packages, memberships, calculators and more.',
  // Not shown until there is an address with the business name in it.
  email: null, // for example 'hello@the-new-domain.com'
  whatsapp: null, // digits only, with the country code
  // Web3Forms keys are made to be used in the browser, so this one is not a secret.
  formKey: '73bf3151-041b-4db5-bb90-e4c052dce051',
};

export const pageOf = (id) => `/work/${id}/`;
// The form then knows which project or trade the message is about.
export const contactFor = (id) => `/?like=${id}#contact`;
export const tradeOf = (id) => `/for/${id}/`;
