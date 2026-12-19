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
  tab: string;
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

/** Five same-angle interior pairs. Captions name the vehicle, service, and area only. */
export const beforeAfterPairs: BeforeAfterPair[] = [
  pair('silverado-01', '2018-chevrolet-silverado', 'Driver floor & pedals', 'Floor & pedals'),
  pair('tacoma-02', '2023-toyota-tacoma', 'Center console', 'Center console'),
  pair('silverado-04', '2018-chevrolet-silverado', 'Driver seat', 'Driver seat'),
  pair('tacoma-rear-seats', '2023-toyota-tacoma', 'Rear seats & floor', 'Rear seats'),
  pair('tacoma-passenger-dash', '2023-toyota-tacoma', 'Passenger dash & floor', 'Dash & passenger'),
];
