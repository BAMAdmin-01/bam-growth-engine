import type { SizeClassId } from '@bam/booking-core/quote';
import { BUSINESS_TIME_ZONE, type Schedule } from '@bam/booking-core/time';
export {
  activeOffer,
  addons,
  formatFromPrice,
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
  {
    id: 'car',
    name: 'Car',
    description: 'The booking shop’s Car size. Deluxe Exterior calls this tier a sedan.',
  },
  {
    id: 'suv',
    name: 'Compact/Midsize SUV',
    description: 'The booking shop’s compact and midsize SUV size.',
  },
  {
    id: 'truck',
    name: 'Truck',
    description: 'The booking shop’s truck size. Bed cleaning is a separate add-on.',
  },
  {
    id: 'large_suv',
    name: 'Large/XL SUV',
    description: 'The booking shop’s large and XL SUV size.',
  },
  {
    id: 'large_truck',
    name: 'Large/XL Truck',
    description: 'The booking shop’s large and XL truck size.',
  },
  { id: 'minivan', name: 'Minivan', description: 'The booking shop’s minivan size.' },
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
  deposit:
    'The booking shop requires a 25% deposit when you reserve. It is applied to the service total and is not refunded. This staging checkout charges $1.00 so Stripe stays in test mode.',
  cancellation:
    'Cancel or move the visit with less than 72 hours’ notice and the deposit is forfeited. That text is on the booking shop.',
  reschedule:
    'Rescheduling inside 72 hours forfeits the deposit. A separate late-arrival fee is not published.',
  late: 'A late-arrival fee is not published on the current site or the booking shop.',
  rain: 'A rain-day rule is not published. The 72-hour reschedule rule is the only timing policy on the booking shop.',
  sameDay: 'A same-day fee is not published.',
  home: 'BAM says the visit can happen while you are home or at work. The site does not say whether someone must stay with the car.',
  water: 'BAM brings water and power. You do not hook up a hose or an outlet.',
  travelFee: 'A travel fee by ZIP is not published.',
  veterans:
    'The current site offers 10% off any package for first responders and military veterans. Tell them when you book.',
  headliner:
    'Headliner cleaning is not in the standard packages. Spot treatment may be available if you ask.',
} as const;
