/**
 * Vehicle step fields.
 * Year, make, model, and trim come from the Urable shop Info step (YMMT).
 * Size is BAM’s price class. The automatic class, with a manual correction,
 * follows Advanced’s vehicle step because the shop form does not
 * classify size from the model. Color, VIN, and license plate are not collected.
 */
export const vehicleStepFields = [
  {
    id: 'year',
    required: true,
    control: 'Recent years as choices, earlier years in a list',
    source: 'Urable shop Info step (year)',
  },
  {
    id: 'make',
    required: true,
    control: 'Popular choices plus a searchable list',
    source: 'Urable shop Info step (make)',
  },
  {
    id: 'model',
    required: true,
    control: 'Popular choices plus a searchable list',
    source: 'Urable shop Info step (model)',
  },
  {
    id: 'trim',
    required: false,
    control: 'Plain text. No trim catalog.',
    source: 'Urable shop Info step (trim)',
  },
  {
    id: 'size',
    required: true,
    control: 'Classified from the model, with a manual correction',
    source: 'BAM size classes, automatic class from Advanced’s vehicle step',
  },
] as const;
