import { describe, expect, it } from 'vitest';
import {
  featuredReviews,
  googleRatingSummary,
  googleReviewCountLabel,
  googleReviewCountPhrase,
  moreReviews,
  reviewLines,
} from './reviews';

describe('google reviews', () => {
  it('keeps every short line inside the original review', () => {
    for (const line of Object.values(reviewLines)) {
      const review = featuredReviews.find((item) => item.author === line.author);
      expect(review?.text.includes(line.text)).toBe(true);
      expect(review?.source).toBe('Google');
      expect(review?.rating).toBe(5);
    }
  });

  it('puts the longer list on the reviews page without inventing authors', () => {
    expect(moreReviews.length).toBeGreaterThan(featuredReviews.length);
    expect(moreReviews.every((review) => review.source === 'Google' && review.rating === 5)).toBe(
      true,
    );
    expect(moreReviews.some((review) => review.author === 'Chloe R.')).toBe(true);
  });

  it('shows one public floor for the review count', () => {
    expect(googleReviewCountLabel).toBe('100+');
    expect(googleRatingSummary()).toBe('5.0 · 100+ reviews on Google');
    expect(googleReviewCountPhrase()).toBe('100+ five-star Google reviews');
    expect(googleRatingSummary()).toContain(googleReviewCountLabel);
    expect(googleReviewCountPhrase()).toContain(googleReviewCountLabel);
  });
});
