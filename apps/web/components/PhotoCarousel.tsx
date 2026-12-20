'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { SitePhoto } from '@/content/photos';

const ROTATE_MS = 4500;

export function PhotoCarousel({ photos }: { photos: SitePhoto[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [paused, setPaused] = useState(false);

  function move(direction: -1 | 1) {
    const node = track.current;
    if (!node) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const step = Math.min(node.clientWidth * 0.8, 420);
    const atEnd = node.scrollLeft + node.clientWidth >= node.scrollWidth - 8;
    const atStart = node.scrollLeft <= 8;
    if (direction === 1 && atEnd) {
      node.scrollTo({ left: 0, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    if (direction === -1 && atStart) {
      node.scrollTo({ left: node.scrollWidth, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    node.scrollBy({
      left: direction * step,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduce.matches || paused || photos.length < 2) return;
    const timer = window.setInterval(() => move(1), ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [paused, photos.length]);

  return (
    <div
      data-carousel="detail-photos"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => setPaused(false)}
      onPointerDown={() => setPaused(true)}
      onPointerUp={() => setPaused(false)}
    >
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
