// Details used across the whole site. Change them here once.
export const SITE = {
  name: 'Tempest Tost Books',
  url: 'https://tempest-tost-books.net',
  description: 'Tempest Tost Books publishes fantasy, adventure and sci-fi, mostly for middle-grade readers, focusing on the works of author Bryan Christensen.',
  email: 'TempestTost@sudomail.com',
  phone: '(385) 352-0205',
};

export const MENU = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Authors', to: '/authors' },
  { label: 'New Releases', to: '/new-releases' },
  { label: 'Featured Books', to: '/featured' },
  { label: 'All Books', to: '/books' },
  { label: 'Series', to: '/series' },
];

/** The web address of a file in public/, wherever the site is hosted. */
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');

/** A link that starts an email to us. */
export const mailto = (subject: string) => `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`;
