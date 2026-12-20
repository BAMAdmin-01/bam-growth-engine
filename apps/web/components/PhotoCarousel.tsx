'use client';

import Image from 'next/image';
import { useRef } from 'react';
import type { SitePhoto } from '@/content/photos';

export function PhotoCarousel({ photos }: { photos: SitePhoto[] }) {
  const track = useRef<HTMLUListElement>(null);

  function move(direction: -1 | 1) {
    const node = track.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    node.scrollBy({
      left: direction * Math.min(node.clientWidth * 0.8, 420),
      behavior: reduce ? 'auto' : 'smooth',
    });
  }

  return (
    <div data-carousel="detail-photos">
      <div className="mb-4 hidden justify-end gap-2 md:flex">
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-lg"
          aria-label="Previous photos"
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-lg"
          aria-label="Next photos"
          onClick={() => move(1)}
        >
          ›
        </button>
      </div>
      <ul
        ref={track}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
        aria-label="Detail photos"
      >
        {photos.map((photo, index) => (
          <li key={photo.src} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-[32%]">
            <Image
              src={photo.src}
              alt={photo.alt}
              width={photo.width}
              height={photo.height}
              className="h-64 w-full rounded-3xl object-cover shadow-[0_10px_30px_rgba(32,32,32,0.06)]"
              sizes="(max-width: 768px) 80vw, 320px"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}
