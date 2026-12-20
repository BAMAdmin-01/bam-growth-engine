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

  it('keeps the homepage carousel to the seven verified reviews Bailey named', () => {
    expect(homepageReviews).toHaveLength(7);
    expect(homepageReviews.map((review) => review.author)).toEqual([
      'Angelina D.',
      'Manny G.',
      'Erik K.',
      'Henry J.',
      'Carlos C.',
      'Makalila B.',
      'Chloe F.',
    ]);
    expect(homepageReviews.map((review) => review.text)).toEqual([
      'Incredible, would recommend to all friends and family! Absolutely stunning detail service!',
      'Did an amazing job got all stains that I didn’t think would come out my car looks brand new',
      'Great service, professional, courteous and the car looked fantastic!',
      'Professional, courteous, finished on time.',
      'Great experience. Connor was very professional, explained the process in detail and did a great job.',
      'Connor did an amazing job!! Showed up on time very efficient, super sweet!!',
      'connor was amazing he is so friendly and got the job done quickly!! would love to book again!!',
    ]);
    expect(
      homepageReviews.every(
        (review) =>
          review.source === 'Google' &&
          review.rating === 5 &&
          review.date === undefined &&
          /^[A-Z][A-Za-z]+ [A-Z]\.$/.test(review.author),
      ),
    ).toBe(true);
  });
});
