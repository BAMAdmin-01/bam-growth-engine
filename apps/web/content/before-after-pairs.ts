export type BeforeAfterVehicleId =
  | '2018-chevrolet-silverado'
  | '2023-toyota-tacoma'
  | 'range-rover'
  | 'subaru';

export interface BeforeAfterImage {
  src: string;
  alt: string;
  width: 1200;
  height: 1600;
}

/** Maps the after photo onto the before photo. Translations are fractions of the frame. */
export interface BeforeAfterAlign {
  a: number;
  b: number;
  c: number;
  d: number;
  tx: number;
  ty: number;
}

export interface BeforeAfterPair {
  id: string;
  vehicleId: BeforeAfterVehicleId;
  vehicle: string;
  service: string | null;
  area: string;
  tab: string;
  before: BeforeAfterImage;
  after: BeforeAfterImage;
  alignAfter?: BeforeAfterAlign;
}

const vehicles = {
  '2018-chevrolet-silverado': '2018 Chevrolet Silverado',
  '2023-toyota-tacoma': '2023 Toyota Tacoma',
} as const;

function pair(
  id: string,
  vehicleId: keyof typeof vehicles,
  area: string,
  tab: string,
): BeforeAfterPair {
  const vehicle = vehicles[vehicleId];
  const base = `/images/before-after/${id}`;
  return {
    id,
    vehicleId,
    vehicle,
    service: 'Deluxe Interior',
    area,
    tab,
    before: {
      src: `${base}-before.webp`,
      alt: `${vehicle} Deluxe Interior, ${area}, before.`,
      width: 1200,
      height: 1600,
    },
    after: {
      src: `${base}-after.webp`,
      alt: `${vehicle} Deluxe Interior, ${area}, after.`,
      width: 1200,
      height: 1600,
    },
  };
}

/** Three homepage pairs. Captions name the vehicle, service, and area only. */
export const beforeAfterPairs: BeforeAfterPair[] = [
  pair('tacoma-passenger-dash', '2023-toyota-tacoma', 'Passenger dash & floor', 'Dash & passenger'),
  pair('tacoma-rear-seats', '2023-toyota-tacoma', 'Rear seats & floor', 'Rear seats'),
  pair('silverado-04', '2018-chevrolet-silverado', 'Driver seat', 'Driver seat'),
];

/** Full Detailing page only. New interior pairs lead; homepage pairs stay unchanged. */
export const fullDetailingBeforeAfterPairs: BeforeAfterPair[] = [
  {
    id: 'range-rover-interior',
    vehicleId: 'range-rover',
    vehicle: 'Range Rover',
    service: null,
    area: 'Driver seat & floor',
    tab: 'Driver seat',
    before: {
      src: '/images/range-rover-interior-before.webp',
      alt: 'Range Rover driver seat and floor before detailing, with a muddy mat and dusty sill.',
      width: 1200,
      height: 1600,
    },
    after: {
      src: '/images/range-rover-interior-after.webp',
      alt: 'The same Range Rover driver seat and floor after detailing, with a clean mat and sill.',
      width: 1200,
      height: 1600,
    },
    alignAfter: {
      a: 1.43846,
      b: -0.04756,
      c: 0.04756,
      d: 1.43846,
      tx: -0.11664,
      ty: -0.31741,
    },
  },
  {
    id: 'subaru-footwell',
    vehicleId: 'subaru',
    vehicle: 'Subaru',
    service: null,
    area: 'Driver footwell',
    tab: 'Driver footwell',
    before: {
      src: '/images/subaru-footwell-before.webp',
      alt: 'Subaru driver footwell before detailing, with leaves and dirt on the mat and carpet.',
      width: 1200,
      height: 1600,
    },
    after: {
      src: '/images/subaru-footwell-after.webp',
      alt: 'The same Subaru driver footwell after detailing, with a clean mat and carpet.',
      width: 1200,
      height: 1600,
    },
  },
  ...beforeAfterPairs,
];
