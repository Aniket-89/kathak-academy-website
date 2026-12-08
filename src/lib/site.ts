import settingsJson from '../data/settings.json';
import pagesJson from '../data/pages.json';
import choreography from '../data/choreography.json';
import { whatsappLink } from './whatsapp.ts';

export const settings = settingsJson;
export const pages = pagesJson;
export const waLink = (message = settings.whatsappMessage) => whatsappLink(settings.whatsapp, message);

export const NAV = [
  { href: '/classes/', label: 'Classes' },
  { href: '/timings/', label: 'Timings' },
  { href: '/fees/', label: 'Fees' },
  ...(choreography.show ? [{ href: '/choreography/', label: 'Choreography' }] : []),
  { href: '/gallery/', label: 'Gallery' },
  { href: '/about/', label: 'About' },
  { href: '/testimonials/', label: 'Parents say' },
  { href: '/blog/', label: 'Blog' },
];
/** Linked from the menu and footer, but not from the numbered rail. */
export const MORE = [{ href: '/questions/', label: 'Questions' }];
