/**
 * Approved checkout order (Bailey, 2026-12-15).
 * Swap `activeCheckoutOrder` to try another sequence without rewriting the screens.
 */
export const checkoutStepDefinitions = {
  vehicle: { label: 'Vehicle', question: 'What are we detailing?' },
  contact: { label: 'Contact', question: "Who's the detail for?" },
  service: { label: 'Service', question: 'Choose your detail' },
  addons: { label: 'Add-ons', question: 'Anything else?' },
  address: { label: 'Address', question: 'Where should we come?' },
  time: { label: 'Time', question: 'When works for you?' },
  review: { label: 'Review', question: 'Secure your detail' },
} as const;

export type CheckoutStepId = keyof typeof checkoutStepDefinitions;

export const checkoutOrders = {
  approved: ['vehicle', 'contact', 'service', 'addons', 'address', 'time', 'review'],
} as const satisfies Record<string, readonly CheckoutStepId[]>;

export type CheckoutOrderId = keyof typeof checkoutOrders;

export const activeCheckoutOrder: CheckoutOrderId = 'approved';

export function checkoutSteps(order: CheckoutOrderId = activeCheckoutOrder) {
  return checkoutOrders[order].map((id) => ({ id, ...checkoutStepDefinitions[id] }));
}

export const BOOKING_STEPS = checkoutSteps().map((step) => step.label);

export type BookingStep = (typeof BOOKING_STEPS)[number];
