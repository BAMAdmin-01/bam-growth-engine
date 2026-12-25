/** BAM's own photographs. Swap a single entry to replace that picture. */
export interface SitePhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  id?: string;
  webp?: string;
  jpg?: string;
}

const landscape = { width: 1600, height: 1200 } as const;
const portrait = { width: 1200, height: 1600 } as const;

export const heroPhoto: SitePhoto = {
  src: '/images/bam-hellcat-widebody.webp',
  alt: 'Glossy black Widebody Hellcat Challenger after a detail.',
  ...landscape,
};

export const bamHeroVanPhoto: SitePhoto = {
  src: '/images/bam-hero-van-driveway.webp',
  alt: 'BAM Mobile Detailing van parked in a residential driveway in Lexington, KY',
  width: 1521,
  height: 1014,
};

export const bmwRedLeatherInteriorPhoto: SitePhoto = {
  src: '/images/bmw-red-leather-interior.webp',
  alt: 'Finished BMW rear cabin with red quilted leather seats, black seatbacks, and freshly vacuumed dark carpet.',
  width: 1200,
  height: 1600,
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

export const hellcatAndVanPhoto: SitePhoto = {
  src: '/images/bam-hellcat-and-van.webp',
  alt: 'Glossy black Widebody Hellcat fender and wheel, with the BAM van outside the garage.',
  ...landscape,
};

export const techBlackwingPhoto: SitePhoto = {
  src: '/images/bam-tech-blackwing-van.webp',
  alt: 'A BAM technician wiping a black Cadillac, with the BAM van parked outside.',
  ...portrait,
};

export const blackwingHellcatPhoto: SitePhoto = {
  src: '/images/bam-blackwing-hellcat-pair.webp',
  alt: 'A glossy black Cadillac sedan and a black Widebody Hellcat parked side by side.',
  ...landscape,
};

export const vanRearSetupPhoto: SitePhoto = {
  id: 'bam-van-rear-setup',
  src: '/images/bam-van-rear-setup.webp',
  webp: '/images/bam-van-rear-setup.webp',
  jpg: '/images/bam-van-rear-setup.jpg',
  alt: 'A BAM technician working from the open rear doors of the BAM van, with chemicals, tool cases, and hose reels.',
  width: 1008,
  height: 1200,
};

export const matWashTablePhoto: SitePhoto = {
  id: 'bam-mat-wash-table',
  src: '/images/bam-mat-wash-table.webp',
  webp: '/images/bam-mat-wash-table.webp',
  jpg: '/images/bam-mat-wash-table.jpg',
  alt: 'A BAM technician pressure-washing a floor mat on a portable table beside the open BAM van.',
  width: 1031,
  height: 1200,
};

export const foamCannonBmwPhoto: SitePhoto = {
  id: 'bam-foam-cannon-bmw',
  src: '/images/bam-foam-cannon-bmw.webp',
  webp: '/images/bam-foam-cannon-bmw.webp',
  jpg: '/images/bam-foam-cannon-bmw.jpg',
  alt: 'A BAM technician covering a dark BMW SUV with foam from a foam cannon.',
  width: 902,
  height: 1200,
};

export const bmwSteeringWheelPhoto: SitePhoto = {
  id: 'bam-bmw-steering-wheel',
  src: '/images/bam-bmw-steering-wheel.webp',
  webp: '/images/bam-bmw-steering-wheel.webp',
  jpg: '/images/bam-bmw-steering-wheel.jpg',
  alt: 'A gloved hand cleaning a carbon-fiber BMW M steering wheel.',
  width: 656,
  height: 1200,
};

export const wheelFoamVanRigPhoto: SitePhoto = {
  id: 'bam-wheel-foam-van-rig',
  src: '/images/bam-wheel-foam-van-rig.webp',
  webp: '/images/bam-wheel-foam-van-rig.webp',
  jpg: '/images/bam-wheel-foam-van-rig.jpg',
  alt: 'A foamed BMW wheel and tire, with the BAM mobile van setup behind it.',
  width: 733,
  height: 1200,
};

export const wheelFoamLowAnglePhoto: SitePhoto = {
  id: 'bam-wheel-foam-low-angle',
  src: '/images/bam-wheel-foam-low-angle.webp',
  webp: '/images/bam-wheel-foam-low-angle.webp',
  jpg: '/images/bam-wheel-foam-low-angle.jpg',
  alt: 'A low-angle view of a foamed wheel and fender during an exterior wash.',
  width: 686,
  height: 1200,
};

export const hellcatWidebodyPhoto: SitePhoto = {
  src: '/images/bam-hellcat-widebody.webp',
  alt: 'Glossy black Widebody Hellcat Challenger with red brake calipers.',
  ...landscape,
};

export const blackSuvProfilePhoto: SitePhoto = {
  src: '/images/ghl-01-black-suv-side-profile-glossy.webp',
  alt: 'Black SUV in profile with glossy paint after an exterior detail.',
  ...landscape,
};

export const camaroPhoto: SitePhoto = {
  src: '/images/ghl-02-black-camaro-front-three-quarter.webp',
  alt: 'Black Camaro from the front three-quarter view after a detail.',
  ...landscape,
};

export const redLexusPhoto: SitePhoto = {
  src: '/images/ghl-03-red-lexus-rx-side.webp',
  alt: 'Red Lexus SUV on a driveway after an exterior detail.',
  ...landscape,
};

export const escaladePhoto: SitePhoto = {
  src: '/images/ghl-04-white-escalade-front-three-quarter.webp',
  alt: 'White Escalade in a driveway, with the BAM van and equipment beside it.',
  ...landscape,
};

export const suburbanPhoto: SitePhoto = {
  src: '/images/ghl-05-silver-suburban-front-three-quarter.webp',
  alt: 'Silver Suburban on a driveway after an exterior detail.',
  ...landscape,
};

export const raptorPhoto: SitePhoto = {
  src: '/images/ghl-06-black-ford-raptor.webp',
  alt: 'Black Ford Raptor after an exterior detail.',
  ...landscape,
};

export const f250Photo: SitePhoto = {
  src: '/images/ghl-07-white-f250-tremor-front.webp',
  alt: 'White Ford F-250 from the front after an exterior detail.',
  ...landscape,
};

export const blackSuvFrontPhoto: SitePhoto = {
  src: '/images/ghl-08-black-suv-front-three-quarter-glossy.webp',
  alt: 'Black SUV from the front three-quarter view with glossy paint.',
  ...landscape,
};

export const lexusSedanPhoto: SitePhoto = {
  src: '/images/ghl-09-silver-lexus-sedan-profile.webp',
  alt: 'Silver Lexus sedan in profile after an exterior detail.',
  ...landscape,
};

export const mercedesCockpitPhoto: SitePhoto = {
  src: '/images/ghl-10-mercedes-cream-interior-cockpit.webp',
  alt: 'Clean cream leather cockpit in a Mercedes after an interior detail.',
  ...landscape,
};

export const tellurideInteriorPhoto: SitePhoto = {
  src: '/images/ghl-12-telluride-tan-leather-interior.webp',
  alt: 'Clean tan leather front seats and console in a Telluride.',
  ...landscape,
};

export const tellurideCaptainPhoto: SitePhoto = {
  src: '/images/ghl-13-telluride-tan-captain-chairs.webp',
  alt: 'Clean tan leather captain chairs in a Telluride.',
  ...portrait,
};

export const teslaWidePhoto: SitePhoto = {
  src: '/images/ghl-14-tesla-white-interior-wide.webp',
  alt: 'Clean white seats and dash in a Tesla, seen from the rear.',
  ...landscape,
};

export const whiteRearSeatsPhoto: SitePhoto = {
  src: '/images/ghl-15-white-leather-rear-seats.webp',
  alt: 'Clean white leather rear seats after an interior detail.',
  ...portrait,
};

export const bmwVanPhoto: SitePhoto = {
  src: '/images/ghl-16-bmw-cream-interior-bam-van.webp',
  alt: 'Clean cream BMW cabin, with the BAM van parked outside.',
  ...landscape,
};

/** Homepage carousel only. Other clean photos stay in /images for later pages. */
export const visitPhotos: SitePhoto[] = [
  hellcatAndVanPhoto,
  tellurideInteriorPhoto,
  camaroPhoto,
  whiteRearSeatsPhoto,
  raptorPhoto,
  blackwingHellcatPhoto,
  bmwVanPhoto,
  mercedesCockpitPhoto,
  escaladePhoto,
  blackSuvFrontPhoto,
];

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
  full: [blackwingHellcatPhoto, blackSuvFrontPhoto],
  interior: [tellurideInteriorPhoto, tellurideCaptainPhoto, whiteRearSeatsPhoto],
  exterior: [camaroPhoto, raptorPhoto, hellcatWidebodyPhoto],
} as const;
