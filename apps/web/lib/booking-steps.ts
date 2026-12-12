/** ZIP, the vehicle, and the price come before contact. Contact comes before the appointment. */
export const BOOKING_STEPS = [
  'ZIP',
  'Vehicle',
  'Service',
  'Add-ons',
  'Cart',
  'Contact',
  'Time',
  'Deposit',
] as const;

export type BookingStep = (typeof BOOKING_STEPS)[number];
