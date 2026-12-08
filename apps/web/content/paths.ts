import { googleRatingSummary } from '@bam/db/reviews';

export interface PublicPath {
  path: string;
  title: string;
  description: string;
  /** Drafts and utility pages stay noindex even after launch. */
  noindex?: boolean;
}

export const publicPaths: PublicPath[] = [
  {
    path: '/',
    title: 'Mobile detailing in Lexington, Kentucky',
    description:
      'BAM Mobile Detailing comes to driveways around Lexington. This staging site does not list final prices yet.',
  },
  {
    path: '/services',
    title: 'Detailing services',
    description:
      'Interior, exterior, and full-detail visits. Menus and prices are still being confirmed.',
  },
  {
    path: '/pricing',
    title: 'Detailing prices',
    description: 'Prices are not published on this preview. Every package says Price TBD.',
  },
  {
    path: '/car-detailing',
    title: 'Car detailing',
    description:
      'A full inside-and-out detail at your parking spot in Lexington. The checklist is not final.',
  },
  {
    path: '/interior-detailing',
    title: 'Interior detailing',
    description:
      'Interior cleaning for seats, carpets, and the surfaces you touch. Inclusions are not final.',
  },
  {
    path: '/exterior-detailing',
    title: 'Exterior detailing',
    description: 'Paint, glass, and wheels, done where the vehicle is parked. Steps are not final.',
  },
  {
    path: '/maintenance-detailing',
    title: 'Maintenance detailing',
    description: 'Repeat visits for a vehicle you want to keep ahead of. Plan prices are not set.',
  },
  {
    path: '/ceramic-coating',
    title: 'Ceramic coating',
    description:
      'Whether BAM offers ceramic coating is not confirmed. There is no price on this page.',
  },
  {
    path: '/paint-correction',
    title: 'Paint correction',
    description:
      'Whether BAM offers paint correction is not confirmed. There is no price on this page.',
  },
  {
    path: '/headlight-restoration',
    title: 'Headlight restoration',
    description: 'An add-on for cloudy headlights. The price is not set.',
  },
  {
    path: '/pet-hair-removal',
    title: 'Pet hair removal',
    description: 'Extra time for pet hair. The price is not set.',
  },
  {
    path: '/stain-odor-removal',
    title: 'Stain and odor removal',
    description: 'Extra work for stains or smells. The price is not set.',
  },
  {
    path: '/fleet-detailing',
    title: 'Fleet detailing',
    description: 'A note for shops and fleets. This page does not send a live email yet.',
  },
  {
    path: '/service-areas',
    title: 'Service area',
    description:
      'A placeholder list of Central Kentucky cities. BAM has not confirmed the final ZIP list.',
  },
  {
    path: '/service-areas/georgetown-ky',
    title: 'Mobile detailing in Georgetown, Kentucky',
    description: 'A staging page for Georgetown. Service there is not confirmed.',
  },
  {
    path: '/service-areas/nicholasville-ky',
    title: 'Mobile detailing in Nicholasville, Kentucky',
    description: 'A staging page for Nicholasville. Service there is not confirmed.',
  },
  {
    path: '/service-areas/richmond-ky',
    title: 'Mobile detailing in Richmond, Kentucky',
    description: 'A staging page for Richmond. Service there is not confirmed.',
  },
  {
    path: '/service-areas/berea-ky',
    title: 'Mobile detailing in Berea, Kentucky',
    description: 'A staging page for Berea. Service there is not confirmed.',
  },
  {
    path: '/service-areas/versailles-ky',
    title: 'Mobile detailing in Versailles, Kentucky',
    description: 'A staging page for Versailles. Service there is not confirmed.',
  },
  {
    path: '/service-areas/winchester-ky',
    title: 'Mobile detailing in Winchester, Kentucky',
    description: 'A staging page for Winchester. Service there is not confirmed.',
  },
  {
    path: '/service-areas/paris-ky',
    title: 'Mobile detailing in Paris, Kentucky',
    description: 'A staging page for Paris. Service there is not confirmed.',
  },
  {
    path: '/service-areas/wilmore-ky',
    title: 'Mobile detailing in Wilmore, Kentucky',
    description: 'A staging page for Wilmore. Service there is not confirmed.',
  },
  {
    path: '/service-areas/midway-ky',
    title: 'Mobile detailing in Midway, Kentucky',
    description: 'A staging page for Midway. Service there is not confirmed.',
  },
  {
    path: '/service-areas/frankfort-ky',
    title: 'Mobile detailing in Frankfort, Kentucky',
    description: 'A staging page for Frankfort. Service there is not confirmed.',
  },
  {
    path: '/gift-cards',
    title: 'Gift cards',
    description: 'Gift cards will be a balance BAM keeps. You cannot buy one on this preview.',
  },
  {
    path: '/reviews',
    title: 'Reviews',
    description: `Google reviews of BAM Mobile Detailing. ${googleRatingSummary()}.`,
  },
  {
    path: '/gallery',
    title: 'Gallery',
    description: 'Before-and-after photos are not loaded yet.',
  },
  {
    path: '/faq',
    title: 'Questions',
    description: 'Plain answers about this staging site, booking, and what is still unknown.',
  },
  {
    path: '/blog',
    title: 'Notes from the driveway',
    description: 'A blog index. The posts here are outlines, not finished articles.',
  },
  {
    path: '/blog/spring-pollen-outline',
    title: 'Spring pollen outline',
    description: 'A draft outline. Not an article.',
    noindex: true,
  },
  {
    path: '/blog/winter-salt-outline',
    title: 'Winter salt outline',
    description: 'A draft outline. Not an article.',
    noindex: true,
  },
  {
    path: '/about',
    title: 'About BAM',
    description:
      'BAM Mobile Detailing is Bailey Morgerson’s shop in Lexington. The longer story is not written here yet.',
  },
  {
    path: '/guarantee',
    title: 'Guarantee',
    description: 'A satisfaction guarantee is not written yet.',
  },
  {
    path: '/first-responders-veterans',
    title: 'First responders and veterans',
    description:
      'The current site has mentioned a discount. The exact offer is not confirmed on this preview.',
  },
  {
    path: '/referral',
    title: 'Refer a neighbor',
    description: 'A referral credit is not set up on this preview.',
  },
  {
    path: '/careers',
    title: 'Work with BAM',
    description: 'Hiring details are not posted yet.',
  },
  {
    path: '/contact-us',
    title: 'Contact',
    description: 'Call the shop. The form on this page does not send email yet.',
  },
  {
    path: '/cancellation-policy',
    title: 'Cancellation policy',
    description: 'A draft. Cancellation rules are not confirmed.',
  },
  {
    path: '/sms-terms',
    title: 'Text message terms',
    description: 'A draft consent notice. A lawyer has not reviewed it.',
  },
  {
    path: '/accessibility',
    title: 'Accessibility',
    description: 'How to reach BAM if something on this site is hard to use.',
  },
  {
    path: '/privacy-policy',
    title: 'Privacy policy',
    description: 'A draft privacy notice. A lawyer has not reviewed it.',
  },
  {
    path: '/terms-of-service',
    title: 'Terms of service',
    description: 'A draft. A lawyer has not reviewed it.',
  },
];

export function findPath(path: string): PublicPath | undefined {
  return publicPaths.find((page) => page.path === path);
}
