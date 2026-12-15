// Keeps title, description, canonical and social tags in sync with the current route.
const DEFAULT_TITLE = 'Vinayaka Corporation LLP - OLA Electric Flagship Studio';
const DEFAULT_DESCRIPTION =
  'Explore the OLA Electric Gen-3 scooter lineup at Vinayaka Corporation LLP, Vijayawada. Compare S1 Pro+, S1 Pro, S1 X+ and S1 X, calculate savings and book a test ride.';

function setMeta(selector, attribute, key, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', value);
}

export function updateSEO({
  title = DEFAULT_TITLE,
  description = DEFAULT_DESCRIPTION,
  path = '/',
} = {}) {
  if (typeof document === 'undefined') return;

  document.title = title;

  setMeta('meta[name="description"]', 'name', 'description', description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);

  const origin = window.location.origin;
  const url = `${origin}${path}`;

  setMeta('meta[property="og:url"]', 'property', 'og:url', url);
  setMeta('meta[name="twitter:url"]', 'name', 'twitter:url', url);
  setMeta('meta[property="og:image"]', 'property', 'og:image', `${origin}/favicon.png`);
  setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', `${origin}/favicon.png`);

  let canonical = document.head.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', url);
}

export const SEO_PAGES = {
  home: {},
  about: {
    title: 'Ride Modes & Design | Vinayaka OLA Electric Studio',
    description:
      'Discover Eco, Normal, Sport and Hyper ride modes on the OLA Electric Gen-3 platform at Vinayaka Corporation LLP, Vijayawada.',
  },
  specs: {
    title: 'S1 Pro+, S1 Pro, S1 X+ & S1 X Specifications | Vinayaka OLA',
    description:
      'Compare OLA Electric S1 Pro+, S1 Pro, S1 X+ and S1 X specifications, performance, braking, cockpit and MoveOS+ features.',
  },
  savings: {
    title: 'EV Savings Calculator | Vinayaka OLA Electric',
    description:
      'Calculate how much you save every month and every year by switching from a petrol scooter to an OLA Electric scooter.',
  },
  ownership: {
    title: 'HyperCare, Charging & Finance | Vinayaka OLA Electric',
    description:
      'Learn about HyperService, HyperChargers, flexible EMIs and everyday ownership benefits with OLA Electric at Vinayaka Corporation LLP.',
  },
  editions: {
    title: 'Colours & Editions | Vinayaka OLA Electric Studio',
    description:
      'Explore Industrial Silver, Passion Red, Jet Black and Midnight Blue editions of the OLA Electric flagship scooter.',
  },
  community: {
    title: 'Rider Reels & Community | @vinayaka_ola',
    description:
      'Watch OLA Electric rider reels, studio highlights and test ride stories from Vinayaka Corporation LLP in Vijayawada.',
  },
  contact: {
    title: 'Book a Test Ride | Vinayaka OLA Electric, Vijayawada',
    description:
      'Book your OLA Electric test ride at Vinayaka Corporation LLP, NTR University Service Road, Gunadala, Vijayawada. Call or WhatsApp +91 92479 89125.',
  },
  privacy: {
    title: 'Privacy Policy | Vinayaka OLA Electric Studio',
    description:
      'How personal information is collected, used and protected when you interact with Vinayaka OLA Electric Studio and OLA Electric services.',
  },
  terms: {
    title: 'Terms of Use | Vinayaka OLA Electric Studio',
    description:
      'Terms governing the use of OLA Electric scooter services, the companion app and related offerings at Vinayaka Corporation LLP.',
  },
};
