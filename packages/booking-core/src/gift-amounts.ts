export const GIFT_OCCASIONS = [
  'Birthday',
  'Holiday / Christmas',
  "Father's Day",
  "Mother's Day",
  'Anniversary',
  'Graduation',
  'Thank You',
  'Just Because',
  'Other',
] as const;

export const GIFT_PRESET_CENTS = [5_000, 10_000, 15_000, 20_000, 25_000] as const;
export const GIFT_MIN_CENTS = 2_500;
export const GIFT_MAX_CENTS = 50_000;

export function giftAmountOk(cents: number): boolean {
  return Number.isInteger(cents) && cents >= GIFT_MIN_CENTS && cents <= GIFT_MAX_CENTS;
}
