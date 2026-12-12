/**
 * Internal routing origin. Do not render these coordinates or a street name
 * on a page, in the footer, or in JSON-LD.
 */
export const travelOrigin = {
  lat: 37.9844227,
  lon: -84.4101912,
  internalOnly: true,
} as const;
