/** Customer order. ZIP and the vehicle come before the service. */
export const BOOKING_STEPS = [
  'ZIP',
  'Vehicle',
  'Service',
  'Add-ons',
  'Cart',
  'Time',
  'Contact',
  'Deposit',
] as const;

export type BookingStep = (typeof BOOKING_STEPS)[number];
