import { googleRatingSummary } from '@bam/db/reviews';
import { serviceAreaPages } from './service-area-pages';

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
      'Mobile car detailing at your home or workplace in Lexington, Kentucky. Book online. We bring water, power, and the equipment.',
  },
  {
    path: '/services',
    title: 'Detailing services',
    description: 'Full, interior, and exterior detailing. Prices are by vehicle size.',
  },
  {
    path: '/pricing',
    title: 'Detailing prices',
    description: 'Detailing prices by vehicle size for full, interior, and exterior services.',
  },
  {
    path: '/car-detailing',
    title: 'Car detailing',
    description:
      'Full mobile detailing in Lexington. Wax on Essentials. Sealant on Deluxe. Machine-applied wax on the BAM detail.',
  },
  {
    path: '/interior-detailing',
    title: 'Interior detailing',
    description:
      'Interior detailing at your home or workplace. A standard clean, or a deeper shampoo.',
  },
  {
    path: '/exterior-detailing',
    title: 'Exterior detailing',
    description:
      'Exterior detailing where the vehicle is parked. Sealant, or machine polish on the BAM exterior.',
  },
  {
    path: '/maintenance-detailing',
    title: 'Maintenance detailing',
    description: 'Repeat detailing to keep a vehicle ahead of the mess. Call to set up a plan.',
  },
  {
    path: '/ceramic-coating',
    title: 'Ceramic coating',
    description:
      'A multi-year ceramic coating is not offered. Six-month sealant is part of Deluxe and BAM services.',
  },
  {
    path: '/paint-correction',
    title: 'Paint correction',
    description:
      'BAM Detail includes machine-applied wax. Machine polishing is part of BAM Exterior. A separate correction menu is not offered.',
  },
  {
    path: '/headlight-restoration',
    title: 'Headlight restoration',
    description: 'Headlight restoration for both lenses, added to a detailing visit.',
  },
  {
    path: '/pet-hair-removal',
    title: 'Pet hair removal',
    description: 'Pet hair removal as an add-on. It is not included in Essentials or Deluxe.',
  },
  {
    path: '/stain-odor-removal',
    title: 'Stain and odor removal',
    description: 'Stain removal and interior air purification as add-ons to a detailing visit.',
  },
  {
    path: '/fleet-detailing',
    title: 'Fleet detailing',
    description: 'Fleet detailing for businesses. Tell us how many vehicles and where they park.',
  },
  {
    path: '/service-area',
    title: 'All service areas',
    description:
      'Lexington neighborhoods and surrounding Central Kentucky communities BAM comes to, with travel confirmed from the ZIP.',
  },
  {
    path: '/service-areas',
    title: 'Service area',
    description:
      'We come to Lexington, Richmond, Nicholasville, Georgetown, Versailles, Winchester, Mt. Sterling, and surrounding Central Kentucky communities.',
  },
  ...serviceAreaPages.map((page) => ({
    path: `/service-areas/${page.slug}`,
    title: page.title,
    description: page.description,
  })),
  {
    path: '/gift-cards',
    title: 'Gift cards',
    description:
      'Gift cards never expire and can be used toward any detailing service. Buy one on this site.',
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
    description: 'Answers about booking, weather, the deposit, and where BAM comes to you.',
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
      'BAM Mobile Detailing LLC is a locally owned mobile detailing company in Lexington, Kentucky.',
  },
  {
    path: '/guarantee',
    title: 'Guarantee',
    description:
      'If you have a concern about the quality of your service, contact us within 24 hours of completion and we’ll address it and make it right.',
  },
  {
    path: '/satisfaction-guarantee',
    title: 'Satisfaction guarantee',
    description:
      'BAM stands behind the work. If something was missed, contact us within 24 hours of completion and we will make it right.',
  },
  {
    path: '/first-responders-veterans',
    title: 'First responders and veterans',
    description: 'Military and first responder discounts are available. Ask when you book.',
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
