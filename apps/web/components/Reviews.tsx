import {
  featuredReviews,
  googleRatingSummary,
  googleReviewLink,
  moreReviews,
  type GoogleReview,
} from '@bam/db/reviews';

export function GoogleRatingLink({ tone = 'ink' }: { tone?: 'ink' | 'paper' }) {
  return (
    <p className={`text-sm font-semibold ${tone === 'paper' ? 'text-paper' : ''}`}>
      {googleRatingSummary()}.{' '}
      <a
        className={`underline ${tone === 'paper' ? '' : 'text-pine'}`}
        href={googleReviewLink}
        data-cta="google-reviews"
      >
        Read all reviews on Google
      </a>
    </p>
  );
}

export function ReviewCards({ reviews, limit }: { reviews: GoogleReview[]; limit?: number }) {
  const shown = typeof limit === 'number' ? reviews.slice(0, limit) : reviews;
  return (
    <ul className="mt-4 grid gap-3">
      {shown.map((review) => (
        <li
          key={`${review.author}-${review.date}`}
          className="rounded-2xl border border-line bg-paper p-4"
        >
          <p className="text-sm font-semibold">
            {review.author} · {review.rating}.0 · Google
          </p>
          <blockquote className="mt-2 text-sm leading-relaxed">{review.text}</blockquote>
          <p className="mt-2 text-xs text-ink/60">{review.date}</p>
        </li>
      ))}
    </ul>
  );
}

export function ReviewQuote({ author, text }: { author: string; text: string }) {
  return (
    <figure className="mt-3 text-sm">
      <blockquote className="leading-relaxed">“{text}”</blockquote>
      <figcaption className="mt-1 text-xs font-semibold text-ink/70">
        {author}, Google review
      </figcaption>
    </figure>
  );
}

export function FeaturedReviews({ limit = 3 }: { limit?: number }) {
  return <ReviewCards reviews={featuredReviews} limit={limit} />;
}

export function MoreReviews() {
  return <ReviewCards reviews={moreReviews} />;
}
