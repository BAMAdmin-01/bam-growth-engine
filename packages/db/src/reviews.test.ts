import { describe, expect, it } from 'vitest';
import {
  featuredReviews,
  googleRatingSummary,
  googleReviewCountLabel,
  googleReviewCountPhrase,
  homepageReviews,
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
    expect(googleRatingSummary()).toBe('5.0 · 100+ 5-star Google reviews');
    expect(googleReviewCountPhrase()).toBe('100+ 5-star Google reviews');
    expect(googleRatingSummary()).toContain(googleReviewCountLabel);
    expect(googleReviewCountPhrase()).toContain(googleReviewCountLabel);
  });

  it('keeps the homepage carousel to ten verified reviews with first name and last initial', () => {
    expect(homepageReviews).toHaveLength(10);
    expect(homepageReviews.map((review) => review.author)).toEqual([
      'Angelina D.',
      'Manny G.',
      'Debbie R.',
      'Dan K.',
      'Stephanie B.',
      'Alan B.',
      'Richard C.',
      'Camryn K.',
      'Dylan C.',
      'Wes P.',
    ]);
    const verified = [...featuredReviews, ...moreReviews, ...homepageReviews];
    expect(
      homepageReviews.every((review) => {
        const source = verified.find(
          (item) => item.author === review.author && item.text === review.text,
        );
        return (
          Boolean(source) &&
          review.source === 'Google' &&
          review.rating === 5 &&
          review.date === undefined &&
          /^[A-Z][A-Za-z]+ [A-Z]\.$/.test(review.author)
        );
      }),
    ).toBe(true);
  });
});
