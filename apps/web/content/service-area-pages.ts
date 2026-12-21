import { assessTravel } from '@bam/booking-core/travel';
import { travelConfig } from '@bam/db/catalog';

const serviceAreaZips = travelConfig.zips ?? [];

export interface ServiceAreaPage {
  slug: string;
  name: string;
  kind: 'city' | 'neighborhood';
  miles: number | null;
  feeLabel: string;
  title: string;
  description: string;
}

/** Lexington neighborhoods Bailey named. Travel matches Lexington: included. No miles are invented. */
const lexingtonNeighborhoods = [
  'Chevy Chase',
  'Beaumont',
  'Hamburg',
  'Andover',
  'Hartland',
  'Lansdowne',
  'Palomar',
  'Masterson Station',
  'Kenwick',
  'Ashland Park',
  'Firebrook',
  'Downtown Lexington',
] as const;

const existingSlugs: Record<string, string> = {
  Lexington: 'lexington-ky',
  Georgetown: 'georgetown-ky',
  Nicholasville: 'nicholasville-ky',
  Richmond: 'richmond-ky',
  Berea: 'berea-ky',
  Versailles: 'versailles-ky',
  Winchester: 'winchester-ky',
  Paris: 'paris-ky',
  Wilmore: 'wilmore-ky',
  Midway: 'midway-ky',
  Frankfort: 'frankfort-ky',
  'Mount Sterling': 'mount-sterling-ky',
};

function slugFor(name: string): string {
  return (
    existingSlugs[name] ??
    `${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-ky`
  );
}

function feeLabelForZips(zips: string[]): string {
  const labels = new Set<string>();
  for (const zip of zips) {
    const assessment = assessTravel(zip, travelConfig);
    if (!assessment || assessment.pending || assessment.feeCents == null) {
      labels.add('quote');
      continue;
    }
    labels.add(String(assessment.feeCents));
  }
  if (labels.size === 1 && labels.has('0')) return 'Travel is included.';
  if (labels.size === 1 && !labels.has('quote')) {
    const cents = Number([...labels][0]);
    return `Travel fee $${Math.round(cents / 100)}.`;
  }
  return 'The travel fee is based on the ZIP and is confirmed when you book.';
}

function cityPagesFromAudit(): ServiceAreaPage[] {
  const grouped = new Map<string, typeof serviceAreaZips>();
  for (const row of serviceAreaZips) {
    const list = grouped.get(row.community) ?? [];
    list.push(row);
    grouped.set(row.community, list);
  }

  const cities = [...grouped.entries()].map(([name, rows]) => {
    const miles = Math.min(
      ...rows.map((row) => row.townCenterDrivingMiles ?? row.representativeDrivingMiles ?? 0),
    );
    const feeLabel = feeLabelForZips(rows.map((row) => row.zip));
    return {
      slug: slugFor(name),
      name,
      kind: 'city' as const,
      miles,
      feeLabel,
      title:
        name === 'Lexington'
          ? 'Lexington service area'
          : `Mobile detailing in ${name}, Kentucky`,
      description: `Mobile detailing in ${name}. Audited drive distance ${miles} miles. ${feeLabel} We come to your home or workplace.`,
    };
  });

  const lexington = cities.find((city) => city.name === 'Lexington');
  const rest = cities
    .filter((city) => city.name !== 'Lexington')
    .sort((left, right) => (left.miles ?? 0) - (right.miles ?? 0) || left.name.localeCompare(right.name));

  const neighborhoods: ServiceAreaPage[] = lexingtonNeighborhoods.map((name) => ({
    slug: `${name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}-lexington`,
    name,
    kind: 'neighborhood',
    miles: null,
    feeLabel: 'Travel is included.',
    title: `Mobile detailing in ${name}, Lexington`,
    description: `Mobile detailing in ${name}, Lexington. Travel is included. We come to your home or workplace.`,
  }));

  return [...(lexington ? [lexington] : []), ...neighborhoods, ...rest];
}

export const serviceAreaPages = cityPagesFromAudit();

export function findServiceAreaPage(slug: string): ServiceAreaPage | undefined {
  return serviceAreaPages.find((page) => page.slug === slug);
}
