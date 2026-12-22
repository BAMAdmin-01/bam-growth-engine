'use client';

import { useEffect, useRef, useState } from 'react';
import type { GoogleReview } from '@bam/db/reviews';

function GoldStars() {
  return (
    <p className="flex gap-0.5 text-[#E0A100]" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index} aria-hidden="true">
          ★
        </span>
      ))}
    </p>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <figure className="flex h-full min-h-[16.5rem] flex-col rounded-3xl border border-line bg-paper p-5 shadow-[0_10px_30px_rgba(32,32,32,0.06)]">
      <GoldStars />
      <blockquote className="mt-3 flex-1 text-sm leading-relaxed text-ink">“{review.text}”</blockquote>
      <figcaption className="mt-4 text-sm font-semibold text-ink">
        {review.author}
        <span className="mt-1 block text-xs font-semibold uppercase tracking-[0.12em] text-pine">
          Google review
        </span>
      </figcaption>
    </figure>
  );
}

export function ReviewCarousel({ reviews }: { reviews: GoogleReview[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  function cardStep(): number {
    const node = scroller.current;
    const card = node?.querySelector('li');
    if (!node || !card) return 320;
    return card.getBoundingClientRect().width + 16;
  }

  function move(direction: number) {
    const node = scroller.current;
    if (!node) return;
    setPaused(true);
    const max = node.scrollWidth - node.clientWidth;
    const next = node.scrollLeft + direction * cardStep();
    if (next > max - 8) node.scrollTo({ left: 0, behavior: 'smooth' });
    else if (next < 8) node.scrollTo({ left: max, behavior: 'smooth' });
    else node.scrollBy({ left: direction * cardStep(), behavior: 'smooth' });
  }

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => move(1), 4800);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <div
      data-carousel="google-reviews"
      className="mt-6"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="mb-3 flex justify-end gap-2">
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-xl text-ink"
          aria-label="Previous reviews"
          onClick={() => move(-1)}
        >
          ‹
        </button>
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-paper text-xl text-ink"
          aria-label="Next reviews"
          onClick={() => move(1)}
        >
          ›
        </button>
      </div>
      <div
        ref={scroller}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label="Google reviews"
        onTouchStart={() => setPaused(true)}
        onPointerDown={() => setPaused(true)}
      >
        <ul className="flex gap-4">
          {reviews.map((review) => (
            <li key={review.author} className="w-[82vw] shrink-0 snap-start sm:w-[22rem] md:w-[24rem]">
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
