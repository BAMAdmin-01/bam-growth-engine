export type BeforeAfterVehicleId = '2018-chevrolet-silverado' | '2023-toyota-tacoma';

export interface BeforeAfterImage {
  src: string;
  alt: string;
  width: 1200;
  height: 1600;
}

export interface BeforeAfterPair {
  id: string;
  vehicleId: BeforeAfterVehicleId;
  vehicle: '2018 Chevrolet Silverado' | '2023 Toyota Tacoma';
  service: 'Deluxe Interior';
  area: string;
  before: BeforeAfterImage;
  after: BeforeAfterImage;
}

const vehicles = {
  '2018-chevrolet-silverado': '2018 Chevrolet Silverado',
  '2023-toyota-tacoma': '2023 Toyota Tacoma',
} as const;

function pair(
  id: string,
  vehicleId: BeforeAfterVehicleId,
  area: string,
): BeforeAfterPair {
  const vehicle = vehicles[vehicleId];
  const base = `/images/before-after/${id}`;
  return {
    id,
    vehicleId,
    vehicle,
    service: 'Deluxe Interior',
    area,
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

/** Same-angle interior pairs. Captions name the vehicle, service, and area only. */
export const beforeAfterPairs: BeforeAfterPair[] = [
  pair('silverado-01', '2018-chevrolet-silverado', 'Driver floor mat close-up'),
  pair('silverado-02', '2018-chevrolet-silverado', 'Driver-side wide, floor and seat'),
  pair('silverado-03', '2018-chevrolet-silverado', 'Driver-side wide'),
  pair('silverado-04', '2018-chevrolet-silverado', 'Driver seat'),
  pair('silverado-05', '2018-chevrolet-silverado', 'Passenger front seat'),
  pair('silverado-06', '2018-chevrolet-silverado', 'Rear seats from driver side'),
  pair('tacoma-01', '2023-toyota-tacoma', 'Driver front wide'),
  pair('tacoma-02', '2023-toyota-tacoma', 'Center console top-down'),
  pair('tacoma-03', '2023-toyota-tacoma', 'Rear driver-side wide'),
  pair('tacoma-04', '2023-toyota-tacoma', 'Rear seat driver-side angle'),
  pair('tacoma-05', '2023-toyota-tacoma', 'Rear driver door panel'),
  pair('tacoma-06', '2023-toyota-tacoma', 'Front driver door panel'),
];

export const beforeAfterVehicles = [
  { id: 'all', label: 'All' },
  { id: '2018-chevrolet-silverado', label: '2018 Chevrolet Silverado' },
  { id: '2023-toyota-tacoma', label: '2023 Toyota Tacoma' },
] as const;
