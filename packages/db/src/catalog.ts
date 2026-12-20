import type { SizeClassId } from '@bam/booking-core/quote';
import { BUSINESS_TIME_ZONE, type Schedule } from '@bam/booking-core/time';
export {
  activeOffer,
  addons,
  formatFromPrice,
  formatPrice,
  giftCardMenu,
  highestPriceCents,
  lowestPriceCents,
  maintenancePlans,
  packages,
  priceSourceUrl,
  services,
  startingAtCents,
  giftCardPurchase,
} from './offers';
export type { ServiceOffer } from './offers';
export {
  realtimeWindowsForDuration,
  serviceDurationMatrix,
  serviceDurationMatrixCsv,
  visitDurationMinutes,
} from './service-durations';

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

/**
 * Arrival grid from the Urable shop, Dec 15 2026, with Bailey's sunset rule.
 * Lexington city center is the published point 38°02′25″N 84°30′11″W.
 * It is not the internal routing origin.
 * When local sunset is after 7:00 PM, the last weekday slot is 3:00–5:00 PM.
 * Otherwise it is 2:30–4:30 PM. Saturday stays 7:30 and 11:00. Sunday is closed.
 * Lead time of 2 days matches the shortest job that day. Jan 1 was only partly blocked.
 */
const weekdays = [1, 2, 3, 4, 5];
/** 38°02′25″N 84°30′11″W */
const lexingtonCityCenter = {
  latitude: 38 + 2 / 60 + 25 / 3600,
  longitude: -(84 + 30 / 60 + 11 / 3600),
};
export const schedule: Schedule = {
  timeZone: BUSINESS_TIME_ZONE,
  openWeekdays: [1, 2, 3, 4, 5, 6],
  horizonDays: 21,
  leadTimeDays: 2,
  /** Saturday, and any day without the last weekday slot, still finishes by 4:30 PM. */
  endOfDayMinute: 16 * 60 + 30,
  blackoutDates: ['2026-12-25', '2026-12-26', '2027-01-01'],
  windows: [
    {
      id: 'early',
      label: 'Arrive 7:30–9:30 AM',
      startMinute: 7 * 60 + 30,
      endMinute: 9 * 60 + 30,
      weekdays: [...weekdays, 6],
    },
    {
      id: 'midday',
      label: 'Arrive 11:00 AM–1:00 PM',
      startMinute: 11 * 60,
      endMinute: 13 * 60,
      weekdays: [...weekdays, 6],
    },
  ],
  daylightLastSlot: {
    latitude: lexingtonCityCenter.latitude,
    longitude: lexingtonCityCenter.longitude,
    sunsetThresholdMinute: 19 * 60,
    afterThreshold: {
      id: 'afternoon-late',
      label: 'Arrive 3:00–5:00 PM',
      startMinute: 15 * 60,
      endMinute: 17 * 60,
      weekdays,
    },
    atOrBeforeThreshold: {
      id: 'afternoon',
      label: 'Arrive 2:30–4:30 PM',
      startMinute: 14 * 60 + 30,
      endMinute: 16 * 60 + 30,
      weekdays,
    },
  },
};

export const scheduleConfirmed = false;

/**
 * TODO: Bailey has not finalized exact ZIP codes (2026-12-09).
 * This list is a working set for lookup. It is not a hard boundary.
 * `confirmed` stays false on every row until the ZIP list is final.
 */
export const serviceAreaZipListTodo = true;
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

/** Cities Bailey named on 2026-12-09. Surrounding towns stay on their own pages. */
export const servedCityNames = [
  'Lexington',
  'Richmond',
  'Nicholasville',
  'Georgetown',
  'Versailles',
  'Winchester',
  'Mt. Sterling',
] as const;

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
  { slug: 'mount-sterling-ky', name: 'Mt. Sterling', namedOnCurrentSite: false },
];

/** Kept null so staging still charges the $1 test deposit, not 25% of the real total. */
export const depositBasisPoints: number | null = null;

/**
 * Additional vehicles on one visit. The highest pre-discount vehicle total
 * stays full price. Every other vehicle is discounted. Travel is not discounted.
 * Same technician, same day, same location — one booking is one visit.
 */
/** Online checkout cap. More than this is a quote, not a website booking. */
export const onlineBooking = { maxVehicles: 2 } as const;

/**
 * One job at a time, one crew. Bailey, 2026-12-15.
 * Slot times are unchanged. A second overlapping job is not offered.
 */
export const availabilityCapacity = { concurrentJobs: 1, crews: 1 } as const;

export const multiVehicleDiscount = {
  rate: 0.1,
  rateBasisPoints: 1000,
  eligibility:
    'The 10% discount applies to each additional vehicle when the same technician services them on the same day at the same location. The highest-priced vehicle stays at full price.',
} as const;

/** Resume links and abandoned-booking follow-up. The workflow stays off until BAM turns it on. */
export const bookingDraftPolicy = {
  resumeTtlDays: 7,
  retentionDays: 30,
  followUp: {
    enabled: false,
    delayMinutes: 60,
    workflowId: 'abandoned-booking',
    tag: 'abandoned-booking',
  },
} as const;

/** Customer-facing policy. Confirmed by Bailey on 2026-12-09. Reuse these sentences. */
export const policies = {
  depositPercent: 25,
  noticeHours: 72,
  deposit: 'A 25% deposit confirms the appointment and is applied toward the total.',
  payment: 'The balance is electronically invoiced when the job is done.',
  cancellation:
    'If you cancel, or ask to move the visit, within 72 hours, the deposit is forfeited.',
  weather:
    'We work in light and moderate weather. If the weather would keep us from doing the job safely and well, we reschedule at no extra charge.',
  polishWeather: 'Machine polishing needs dry conditions and temperatures above 40°F.',
  home: 'You do not need to be home. We need access to the vehicle, and any instructions for gates, keys, or parking. We bring our own water, power, and equipment.',
  water: 'We bring our own water, power, and equipment. You do not hook up a hose or an outlet.',
  serviceArea:
    'We come to Lexington, Richmond, Nicholasville, Georgetown, Versailles, Winchester, Mt. Sterling, and surrounding Central Kentucky communities.',
  zipListed: 'We will confirm the address before the visit.',
  zipOutside:
    'That ZIP is outside the list we have so far. We will confirm we can reach you before the visit.',
  veterans: 'Military and first responder discounts are available. Ask when you book.',
  giftCards:
    'Gift cards never expire and can be used toward any detailing service. Buy one on this site. There is no bonus and no sale price.',
  guarantee:
    'We stand behind our work. If you have a concern about the quality of your service, contact us within 24 hours of completion and we’ll address it and make it right.',
  community:
    'BAM is locally owned and community-focused, and we are committed to creating living-wage jobs in Central Kentucky.',
  headliner:
    'Headliner cleaning is not included in our standard services. Spot treatment may be available upon request.',
} as const;

export {
  isPriorityMarketZip,
  mileagePolicyForZip,
  priorityMarketZips,
  travelConfig,
  preliminaryPriorityMessage,
  travelCopy,
  travelZones,
  zipZoneMappings,
} from './travel';

export {
  serviceAreaPlaceNames,
  zipAreaFeeNote,
  zipAreaWelcome,
  zipFeeSentence,
} from './service-area-places';

/**
 * Site-wide gift-card bar. Evergreen copy only.
 * A seasonal message is used only while today's date is inside its range.
 * Set seasonal later if Bailey wants a dated line. Do not put bonuses or sale prices here.
 */
export const announcement = {
  enabled: true,
  message: 'GIVE THE PERFECT GIFT! — SHOP GIFT CARDS →',
  href: '/gift-cards',
  startsOn: null as string | null,
  endsOn: null as string | null,
  seasonal: null as null | {
    message: string;
    href: string;
    startsOn: string;
    endsOn: string;
  },
};
