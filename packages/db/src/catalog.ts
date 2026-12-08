import type { SizeClassId } from '@bam/booking-core/quote';
import { BUSINESS_TIME_ZONE, type Schedule } from '@bam/booking-core/time';
export {
  activeOffer,
  addons,
  formatFromPrice,
  formatPrice,
  giftCardMenu,
  lowestPriceCents,
  maintenancePlans,
  packages,
  priceSourceUrl,
  services,
  startingAtCents,
} from './offers';
export type { ServiceOffer } from './offers';

export const CREW_ID = '11111111-1111-4111-8111-111111111111';

export const business = {
  legalName: 'BAM Mobile Detailing LLC',
  shortName: 'BAM',
  city: 'Lexington',
  region: 'KY',
  country: 'US',
  phoneDisplay: '(859) 710-1320',
  phoneTel: '+18597101320',
  smsTel: '+18597101320',
  email: 'info@bamdetailingllc.com',
  foundedYear: 2025,
  founder: 'Bailey Morgerson',
  facebook: 'https://facebook.com/profile.php?id=61578574164886',
  instagram: 'https://instagram.com/bammobiledetail/',
  hours: 'Monday–Saturday, 8:00 AM–5:00 PM. Sunday closed.',
  insured: true,
  idaCertifiedTechnicians: true,
  trainedInHouse: true,
  carsDetailedLabel: '500+',
  factsConfirmedOn: '2026-12-08',
} as const;

export const sizeClasses: Array<{ id: SizeClassId; name: string; description: string }> = [
  { id: 'car', name: 'Car', description: 'Sedans and smaller cars.' },
  { id: 'suv', name: 'Compact/Midsize SUV', description: 'Most crossovers and midsize SUVs.' },
  {
    id: 'truck',
    name: 'Truck',
    description: 'Half-ton and midsize trucks. The bed is a separate add-on.',
  },
  { id: 'large_suv', name: 'Large/XL SUV', description: 'Full-size and extra-large SUVs.' },
  { id: 'large_truck', name: 'Large/XL Truck', description: 'Heavy-duty trucks.' },
  { id: 'minivan', name: 'Minivan', description: 'Minivans.' },
];

export const schedule: Schedule = {
  timeZone: BUSINESS_TIME_ZONE,
  openWeekdays: [1, 2, 3, 4, 5, 6],
  horizonDays: 14,
  windows: [
    { id: 'morning', label: '8:00–10:00 AM', startMinute: 8 * 60, endMinute: 10 * 60 },
    { id: 'late-morning', label: '10:00 AM–12:00 PM', startMinute: 10 * 60, endMinute: 12 * 60 },
    { id: 'afternoon', label: '1:00–3:00 PM', startMinute: 13 * 60, endMinute: 15 * 60 },
    { id: 'late-afternoon', label: '3:00–5:00 PM', startMinute: 15 * 60, endMinute: 17 * 60 },
  ],
};

export const scheduleConfirmed = false;

/**
 * ZIP codes below are public postal codes for these cities, copied so the
 * checker can be tried. Bailey has not confirmed the service area (D4).
 * `confirmed` stays false on every row.
 */
export const serviceAreaZips: Array<{
  zip: string;
  city: string;
  state: 'KY';
  confirmed: false;
}> = [
  { zip: '40502', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40503', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40504', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40505', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40507', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40508', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40509', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40511', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40513', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40514', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40515', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40516', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40517', city: 'Lexington', state: 'KY', confirmed: false },
  { zip: '40324', city: 'Georgetown', state: 'KY', confirmed: false },
  { zip: '40356', city: 'Nicholasville', state: 'KY', confirmed: false },
  { zip: '40475', city: 'Richmond', state: 'KY', confirmed: false },
  { zip: '40403', city: 'Berea', state: 'KY', confirmed: false },
  { zip: '40383', city: 'Versailles', state: 'KY', confirmed: false },
  { zip: '40391', city: 'Winchester', state: 'KY', confirmed: false },
  { zip: '40361', city: 'Paris', state: 'KY', confirmed: false },
  { zip: '40390', city: 'Wilmore', state: 'KY', confirmed: false },
  { zip: '40347', city: 'Midway', state: 'KY', confirmed: false },
  { zip: '40601', city: 'Frankfort', state: 'KY', confirmed: false },
];

export const cityPages: Array<{
  slug: string;
  name: string;
  /** Named on the current BAM website. ZIP list is still unpublished. */
  namedOnCurrentSite: boolean;
}> = [
  { slug: 'georgetown-ky', name: 'Georgetown', namedOnCurrentSite: true },
  { slug: 'nicholasville-ky', name: 'Nicholasville', namedOnCurrentSite: true },
  { slug: 'richmond-ky', name: 'Richmond', namedOnCurrentSite: true },
  { slug: 'berea-ky', name: 'Berea', namedOnCurrentSite: true },
  { slug: 'versailles-ky', name: 'Versailles', namedOnCurrentSite: false },
  { slug: 'winchester-ky', name: 'Winchester', namedOnCurrentSite: false },
  { slug: 'paris-ky', name: 'Paris', namedOnCurrentSite: false },
  { slug: 'wilmore-ky', name: 'Wilmore', namedOnCurrentSite: false },
  { slug: 'midway-ky', name: 'Midway', namedOnCurrentSite: false },
  { slug: 'frankfort-ky', name: 'Frankfort', namedOnCurrentSite: false },
];

/** Kept null so staging still charges the $1 test deposit, not 25% of the real total. */
export const depositBasisPoints: number | null = null;

export const policies = {
  depositPercent: 25,
  noticeHours: 72,
  deposit: 'A 25% deposit holds your time. It applies to the service total and is not refunded.',
  cancellation: 'Cancel or move the visit with less than 72 hours’ notice and the deposit is kept.',
  reschedule:
    'Move the visit at least 72 hours ahead and the deposit carries to the new time. Inside 72 hours, the deposit is kept.',
  late: 'If we are running late, we will contact you. A late fee is not part of the current policy.',
  rain: 'If weather makes the work unsafe, we will contact you to move the visit.',
  sameDay: 'Same-day visits depend on the schedule that day.',
  home: 'You generally do not need to be home if the vehicle is accessible, at your home or at work. Tell us how to reach it when you book.',
  water: 'We bring water, power, and the equipment. You do not hook up a hose or an outlet.',
  travelFee:
    'The price you book is the service price. Travel outside the usual area is confirmed before the visit.',
  veterans:
    'First responders and military veterans receive 10% off any service. Tell us when you book.',
  headliner: 'Headliner cleaning is not part of a standard service. Ask if a spot needs attention.',
  payment:
    'You pay the 25% deposit by card when you book. We confirm how the balance is paid before the visit.',
  giftCards: 'Gift cards are not for sale on this site yet.',
} as const;

/** Sitewide bar. Off until a campaign is ready. Never use it for a discount. */
export const announcement: { enabled: boolean; text: string; href: string } = {
  enabled: false,
  text: '',
  href: '',
};
