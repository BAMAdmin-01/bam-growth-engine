import type { CatalogService, SizeClassId } from '@bam/booking-core/quote';
import { BUSINESS_TIME_ZONE, type Schedule } from '@bam/booking-core/time';

export const CREW_ID = '11111111-1111-4111-8111-111111111111';

export const business = {
  legalName: 'BAM Mobile Detailing LLC',
  shortName: 'BAM',
  city: 'Lexington',
  region: 'KY',
  country: 'US',
  phoneDisplay: '(859) 710-1320',
  phoneTel: '+18597101320',
  phoneSource: 'Listed on the current public website. Confirm before launch.',
  hoursSource:
    'The current public website lists Monday–Saturday, 8:00 AM–5:00 PM Eastern. Not confirmed for this new site (D4).',
  /** No public email was confirmed for this build. */
  email: null as string | null,
} as const;

const unset = {
  car: null,
  suv: null,
  large_suv: null,
  xl: null,
} satisfies Record<SizeClassId, number | null>;

export const sizeClasses: Array<{ id: SizeClassId; name: string; description: string }> = [
  {
    id: 'car',
    name: 'Car',
    description: 'Sedans and smaller cars. Which models land here is not confirmed yet.',
  },
  {
    id: 'suv',
    name: 'SUV',
    description: 'Most two-row crossovers and SUVs. The cutoff is not confirmed yet.',
  },
  {
    id: 'large_suv',
    name: 'Large SUV',
    description: 'Three-row SUVs and similar. The cutoff is not confirmed yet.',
  },
  {
    id: 'xl',
    name: 'XL',
    description: 'Vans and oversized vehicles. The definition is not confirmed yet.',
  },
];

export const services: CatalogService[] = [
  {
    id: '20000000-0000-4000-8000-000000000001',
    slug: 'essentials',
    name: 'Essentials Detail',
    kind: 'package',
    summary:
      'A full inside-and-out visit. The checklist on the current site is not copied here. Inclusions are still to be confirmed.',
    bookable: true,
    prices: { ...unset },
  },
  {
    id: '20000000-0000-4000-8000-000000000002',
    slug: 'interior',
    name: 'Interior Detail',
    kind: 'package',
    summary: 'Seats, carpets, and the surfaces you touch. The exact interior menu is not final.',
    bookable: true,
    prices: { ...unset },
  },
  {
    id: '20000000-0000-4000-8000-000000000003',
    slug: 'exterior',
    name: 'Exterior Detail',
    kind: 'package',
    summary: 'Paint, glass, and wheels, done where the vehicle is parked. Steps are not final.',
    bookable: true,
    prices: { ...unset },
  },
  {
    id: '20000000-0000-4000-8000-000000000004',
    slug: 'pet-hair',
    name: 'Pet hair',
    kind: 'addon',
    summary: 'Extra time for pet hair. Price is not set.',
    bookable: true,
    prices: { ...unset },
  },
  {
    id: '20000000-0000-4000-8000-000000000005',
    slug: 'headlight-restoration',
    name: 'Headlight restoration',
    kind: 'addon',
    summary: 'Add-on for cloudy headlights. Price is not set.',
    bookable: true,
    prices: { ...unset },
  },
  {
    id: '20000000-0000-4000-8000-000000000006',
    slug: 'stain-odor',
    name: 'Stain and odor',
    kind: 'addon',
    summary: 'Extra work for stains or odor. Price is not set.',
    bookable: true,
    prices: { ...unset },
  },
];

export const plans = [
  {
    id: '30000000-0000-4000-8000-000000000001',
    slug: 'maintenance-biweekly',
    name: 'Maintenance, every two weeks',
    intervalLabel: 'every two weeks',
    amountCents: null,
    active: false,
    notes:
      'The current public site mentions a maintenance plan. Price and billing system are not confirmed (D3, D12).',
  },
  {
    id: '30000000-0000-4000-8000-000000000002',
    slug: 'maintenance-monthly',
    name: 'Maintenance, monthly',
    intervalLabel: 'monthly',
    amountCents: null,
    active: false,
    notes:
      'The current public site mentions a monthly maintenance plan. Price and billing system are not confirmed (D3, D12).',
  },
] as const;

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
  offeringConfirmed: boolean;
}> = [
  { slug: 'georgetown-ky', name: 'Georgetown', offeringConfirmed: false },
  { slug: 'nicholasville-ky', name: 'Nicholasville', offeringConfirmed: false },
  { slug: 'richmond-ky', name: 'Richmond', offeringConfirmed: false },
  { slug: 'berea-ky', name: 'Berea', offeringConfirmed: false },
  { slug: 'versailles-ky', name: 'Versailles', offeringConfirmed: false },
  { slug: 'winchester-ky', name: 'Winchester', offeringConfirmed: false },
  { slug: 'paris-ky', name: 'Paris', offeringConfirmed: false },
  { slug: 'wilmore-ky', name: 'Wilmore', offeringConfirmed: false },
  { slug: 'midway-ky', name: 'Midway', offeringConfirmed: false },
  { slug: 'frankfort-ky', name: 'Frankfort', offeringConfirmed: false },
];

export const depositBasisPoints: number | null = null;

export const policies = {
  deposit: 'Deposit amount is not set (D3).',
  cancellation: 'Cancellation rules are not set (D3, D10).',
  reschedule: 'Reschedule rules are not set (D3).',
  late: 'Late-arrival rules are not set (D3).',
  rain: 'Weather policy is not set (D3).',
  sameDay: 'Same-day rules are not set (D3).',
  home: 'Whether someone needs to be home is not set (D3).',
  travelFee: 'Travel fees are not set (D4).',
} as const;
