'use client';

import type { GoogleReview } from '@bam/db/reviews';
import { Marquee } from './Marquee';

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

function ReviewList({ reviews, hidden }: { reviews: GoogleReview[]; hidden?: boolean }) {
  return (
    <ul
      className={`${hidden ? 'bam-marquee-copy ' : ''}flex gap-4 pr-4`}
      aria-hidden={hidden ? true : undefined}
      aria-label={hidden ? undefined : 'Google reviews'}
    >
      {reviews.map((review) => (
        <li
          key={`${hidden ? 'copy-' : ''}${review.author}`}
          className="w-[82vw] shrink-0 sm:w-[22rem] md:w-[24rem]"
        >
          <ReviewCard review={review} />
        </li>
      ))}
    </ul>
  );
}

export function ReviewCarousel({ reviews }: { reviews: GoogleReview[] }) {
  return (
    <div className="mt-6">
      <Marquee
        carousel="google-reviews"
        label="Google reviews"
        duration="72s"
        copy={<ReviewList reviews={reviews} hidden />}
      >
        <ReviewList reviews={reviews} />
      </Marquee>
    </div>
  );
}
