/** BAM's own photographs. Swap a single entry to replace that picture. */
export interface SitePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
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

export const teamPortrait: SitePhoto = {
  src: '/images/team-polo.webp',
  alt: 'A BAM technician in a blue polo, standing in front of the company van.',
  width: 1290,
  height: 1890,
};

export const communityPhoto: SitePhoto = {
  src: '/images/community-booth.webp',
  alt: 'Three BAM team members at a branded booth during a fall community event.',
  width: 1800,
  height: 2152,
};

export const landCruiserPhoto: SitePhoto = {
  src: '/images/land-cruiser-trailer.webp',
  alt: 'Black Toyota Land Cruiser with a BAM trailer and products behind it.',
  width: 1800,
  height: 1350,
};

export const runnerVanPhoto: SitePhoto = {
  src: '/images/4runner-van-equipment.webp',
  alt: 'White Toyota 4Runner with a BAM van open and products staged behind it.',
  width: 1800,
  height: 1350,
};

export const tacomaPhoto: SitePhoto = {
  src: '/images/tacoma-front.webp',
  alt: 'White Toyota Tacoma after an exterior detail.',
  width: 1800,
  height: 1350,
};

export const rav4Photo: SitePhoto = {
  src: '/images/rav4-reflections.webp',
  alt: 'Dark blue Toyota RAV4 with reflections in the paint after a detail.',
  width: 1800,
  height: 1350,
};

export const bmwProfilePhoto: SitePhoto = {
  src: '/images/bmw-750-profile.webp',
  alt: 'Black BMW sedan in profile, with a BAM technician beside the rear of the car.',
  width: 1800,
  height: 1350,
};

export const camryCockpitPhoto: SitePhoto = {
  src: '/images/camry-cockpit.webp',
  alt: 'Clean Toyota Camry driver’s cockpit and steering wheel.',
  width: 1600,
  height: 1200,
};

export const camryRearPhoto: SitePhoto = {
  src: '/images/camry-rear-seats.webp',
  alt: 'Clean rear seats in a Toyota Camry after an interior detail.',
  width: 1400,
  height: 1867,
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
    'ba-05-traverse',
    'Chevy Traverse cargo area.',
    'Chevy Traverse cargo area before detailing.',
    'The same Chevy Traverse cargo area after detailing.',
  ),
  pair(
    'ba-06-rogue-seats',
    'Nissan Rogue rear seats.',
    'Nissan Rogue rear seats before detailing.',
    'The same Nissan Rogue rear seats after detailing.',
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
  full: [landCruiserPhoto, bmwProfilePhoto],
  interior: [camryCockpitPhoto, camryRearPhoto],
  exterior: [rav4Photo, tacomaPhoto],
} as const;
