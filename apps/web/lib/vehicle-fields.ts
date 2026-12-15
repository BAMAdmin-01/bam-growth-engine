/**
 * Vehicle step fields.
 * The Urable shop has one free-text Vehicle field ("Year Make Model Trim").
 * The lists follow Advanced's booking shape, filled from public NHTSA data:
 * years through 1990, passenger makes, and models for the chosen make and year.
 * Size is BAM's price class, classified from the model when possible.
 * Color, VIN, and license plate are not collected.
 */
export const vehicleStepFields = [
  {
    id: 'year',
    required: true,
    control: 'Recent years as choices, then every year back to 1990',
    source: 'Advanced booking year range, current model year + 1 through 1990',
  },
  {
    id: 'make',
    required: true,
    control: 'Popular choices pinned first, searchable list, and Other make',
    source: 'NHTSA vPIC car, truck, and MPV makes. Other text counts.',
  },
  {
    id: 'model',
    required: true,
    control: 'Searchable NHTSA models for the make and year, or Other model',
    source: 'NHTSA vPIC passenger types. Other text counts. Free text if the lookup is down.',
  },
  {
    id: 'trim',
    required: false,
    control: 'Plain text. No trim catalog.',
    source: 'Included in the Year Make Model Trim string stored for the shop Vehicle field',
  },
  {
    id: 'size',
    required: true,
    control: 'Classified from the model, with a manual correction when it cannot',
    source: 'BAM size classes',
  },
] as const;
