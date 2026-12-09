/**
 * BAM's own photographs. Swap a single entry to replace that picture.
 * `consent: 'pending'` means a face is on staging until Bailey signs off.
 */
export interface SitePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  consent?: 'pending';
}

export const heroPhoto: SitePhoto = {
  src: '/images/hero-kia-telluride.webp',
  alt: 'Dark blue Kia Telluride in the sun after an exterior detail.',
  width: 1920,
  height: 1600,
};

export const drivewayVanPhoto: SitePhoto = {
  src: '/images/driveway-bmw-van.webp',
  alt: 'Black BMW X5 in a home driveway, with a BAM van and equipment beside it.',
  width: 2000,
  height: 1500,
};

export const vanEquipmentPhoto: SitePhoto = {
  src: '/images/van-rear-equipment.webp',
  alt: 'A technician at the open rear doors of a BAM van, with products arranged inside.',
  width: 1290,
  height: 2173,
};

/** One config entry. Pending Bailey’s consent to show this face. */
export const teamPortrait: SitePhoto = {
  src: '/images/team-polo.webp',
  alt: 'A BAM technician in a blue polo, standing in front of the company van.',
  width: 1290,
  height: 1890,
  consent: 'pending',
};

/** One config entry. Pending Bailey’s consent to show these faces. */
export const communityPhoto: SitePhoto = {
  src: '/images/community-booth.webp',
  alt: 'Three BAM team members at a branded booth during a fall community event.',
  width: 1800,
  height: 2152,
  consent: 'pending',
};

export const exteriorVwPhoto: SitePhoto = {
  src: '/images/driveway-vw.webp',
  alt: 'White Volkswagen sedan in a driveway, with a BAM van parked behind it.',
  width: 1920,
  height: 1440,
};

export const interiorRoguePhoto: SitePhoto = {
  src: '/images/interior-rogue.webp',
  alt: 'Clean black leather seats in a Nissan Rogue after an interior detail.',
  width: 1920,
  height: 1440,
};

export interface ComparisonPair {
  id: string;
  caption: string;
  before: SitePhoto;
  after: SitePhoto;
}

const pair = (
  id: string,
  caption: string,
  beforeAlt: string,
  afterAlt: string,
): ComparisonPair => ({
  id,
  caption,
  before: {
    src: `/images/${id}-before.webp`,
    alt: beforeAlt,
    width: 1600,
    height: 1200,
  },
  after: {
    src: `/images/${id}-after.webp`,
    alt: afterAlt,
    width: 1600,
    height: 1200,
  },
});

/** Pet hair pair first. It is the clearest before and after. */
export const comparisons: ComparisonPair[] = [
  pair(
    'ba-04-pet-hair',
    'Chevy cloth back seat. Pet hair is an add-on.',
    'Chevy cloth back seat covered in pet hair, before detailing.',
    'The same Chevy back seat after the pet hair was removed.',
  ),
  pair(
    'ba-01-mat',
    'Subaru driver floor mat.',
    'Dirty rubber floor mat from a Subaru driver side, before detailing.',
    'The same Subaru driver floor mat after detailing.',
  ),
  pair(
    'ba-02-mat',
    'Subaru passenger floor mat.',
    'Mud-caked rubber floor mat from a Subaru passenger side, before detailing.',
    'The same Subaru passenger floor mat after detailing.',
  ),
  pair(
    'ba-03-carpet',
    'Camry driver footwell.',
    'Stained carpet in a Camry driver footwell, before detailing.',
    'The same Camry driver footwell after detailing.',
  ),
];

export const servicePhotos = {
  full: [drivewayVanPhoto],
  interior: [interiorRoguePhoto, comparisons[0]!.after],
  exterior: [exteriorVwPhoto, heroPhoto],
} as const;
