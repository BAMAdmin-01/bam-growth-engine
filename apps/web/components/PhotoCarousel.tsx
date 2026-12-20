'use client';

import Image from 'next/image';
import type { SitePhoto } from '@/content/photos';
import { Marquee } from './Marquee';

function PhotoCard({ photo, eager }: { photo: SitePhoto; eager?: boolean }) {
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      className="h-64 w-full rounded-3xl object-cover shadow-[0_10px_30px_rgba(32,32,32,0.06)]"
      sizes="(max-width: 768px) 80vw, 320px"
      loading={eager ? 'eager' : 'lazy'}
    />
  );
}

function PhotoList({
  photos,
  hidden,
}: {
  photos: SitePhoto[];
  hidden?: boolean;
}) {
  return (
    <ul
      className={`${hidden ? 'bam-marquee-copy ' : ''}flex gap-4 pr-4`}
      aria-hidden={hidden ? true : undefined}
      aria-label={hidden ? undefined : 'Detail photos'}
    >
      {photos.map((photo, index) => (
        <li
          key={`${hidden ? 'copy-' : ''}${photo.src}`}
          className="w-[78vw] shrink-0 sm:w-[46vw] md:w-[22rem]"
        >
          <PhotoCard photo={photo} eager={!hidden && index === 0} />
        </li>
      ))}
    </ul>
  );
}

export function PhotoCarousel({ photos }: { photos: SitePhoto[] }) {
  return (
    <Marquee
      carousel="detail-photos"
      label="Photographs from BAM visits"
      duration="48s"
      copy={<PhotoList photos={photos} hidden />}
    >
      <PhotoList photos={photos} />
    </Marquee>
  );
}
