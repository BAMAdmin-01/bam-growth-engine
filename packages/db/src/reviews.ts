/** Google reviews Bailey supplied on 2026-12-08. Wording is unchanged. */

export interface GoogleReview {
  author: string;
  rating: 5;
  text: string;
  /** ISO date, YYYY-MM-DD. Omitted when Bailey did not supply a date. */
  date?: string;
  source: 'Google';
}

export const googleReviewLink =
  'https://search.google.com/local/reviews?placeid=ChIJB56UkpZFiKoR8GWke6RgKPE';

/**
 * Public floor for the live Google review count.
 * Bailey, 8 Dec 2026: Google deleted some reviews, so the widget total (112)
 * includes reviews that are no longer live. Change this one string to update
 * every place the site shows a count. Do not put it in JSON-LD.
 */
export const googleReviewCountLabel = '100+';

/** Display only. Average from the same widget. */
export const googleRatingValue = 5;

/** "5.0 · 100+ 5-star Google reviews" */
export function googleRatingSummary(): string {
  return `${googleRatingValue.toFixed(1)} · ${googleReviewCountLabel} 5-star Google reviews`;
}

/** "100+ 5-star Google reviews" */
export function googleReviewCountPhrase(): string {
  return `${googleReviewCountLabel} 5-star Google reviews`;
}

export const featuredReviews: GoogleReview[] = [
  {
    author: 'Debbie R.',
    rating: 5,
    text: 'Extremely pleased with BAM Mobile Detailing, and my technician Connor! Response time and communication was excellent from beginning to end. I won’t hesitate to use them again. 5 ⭐️',
    date: '2026-12-01',
    source: 'Google',
  },
  {
    author: 'Taylor',
    rating: 5,
    text: 'Connor was my tech, and he absolutely left no crumbs!! I would highly recommend this service to anyone looking for a high-end detail at a reasonable price. The attention to detail was incredible, and the results speak for themselves. Totally worth the $$$! I’ll definitely be using this service again!',
    date: '2026-11-24',
    source: 'Google',
  },
  {
    author: 'Dan K.',
    rating: 5,
    text: 'Connor went above and beyond, making sure every nook and cranny was cleaned to the best of his ability, then walked me through everything when he finished. I was impressed with the quality, communication, and easy booking. They showed up the same day I reached out. Fantastic experience!',
    date: '2026-11-19',
    source: 'Google',
  },
  {
    author: 'Makiah G.',
    rating: 5,
    text: 'My car is immaculate! The online booking made it super easy to schedule my appointment. My technician, Connor was kind, efficient, and helpful. Would definitely recommend anyone to check them out!',
    date: '2026-11-19',
    source: 'Google',
  },
  {
    author: 'Rollin T.',
    rating: 5,
    text: 'Connor was the tech who came today in chilly weather to detail the interior of my dirty car. He did a a great job and is the nicest young man who worked hard to provide this service. I will gladly have this service again and hope to have Connor do it. The truck was well equipped to do a complete and thorough job. I provided nothing. Good job BAM!',
    date: '2026-11-02',
    source: 'Google',
  },
  {
    author: 'Susan M.',
    rating: 5,
    text: 'Bam detailing is awesome. They actually answered my call the first time, scheduled me quickly, arrived on time, and did a fabulous job. My car looks brand new. They even retrieved my dog who snuck out of the yard. Nice guys for sure!',
    date: '2026-10-19',
    source: 'Google',
  },
  {
    author: 'Alan B.',
    rating: 5,
    text: 'Incredible service! Connor was fast to arrive, well within the time slot. He was professional, fast, and thorough. Informed me of any damaged panels so I could have them addressed. BAM seems like a company for car people and busy people alike. They meet you where you’re at and make the process effortless.',
    date: '2026-10-09',
    source: 'Google',
  },
  {
    author: 'Stephanie B.',
    rating: 5,
    text: 'I couldn’t believe how well they removed the stains from my seats. The technician was incredibly polite, professional, and took the time to explain everything. You can tell BAM Mobile Detailing is an established company that truly cares about quality and customer service. I’ll definitely be using them again! 5 stars across the whole board!!',
    date: '2026-07-31',
    source: 'Google',
  },
];

/**
 * Homepage carousel. Ten verified 5-star Google reviews already in this file.
 * Wording is unchanged. Authors are first name and last initial.
 * Dates stay off the homepage cards.
 */
export const homepageReviews: GoogleReview[] = [
  {
    author: 'Angelina D.',
    rating: 5,
    text: 'Incredible, would recommend to all friends and family! Absolutely stunning detail service!',
    source: 'Google',
  },
  {
    author: 'Manny G.',
    rating: 5,
    text: 'Did an amazing job got all stains that I didn’t think would come out my car looks brand new',
    source: 'Google',
  },
  {
    author: 'Debbie R.',
    rating: 5,
    text: 'Extremely pleased with BAM Mobile Detailing, and my technician Connor! Response time and communication was excellent from beginning to end. I won’t hesitate to use them again. 5 ⭐️',
    source: 'Google',
  },
  {
    author: 'Dan K.',
    rating: 5,
    text: 'Connor went above and beyond, making sure every nook and cranny was cleaned to the best of his ability, then walked me through everything when he finished. I was impressed with the quality, communication, and easy booking. They showed up the same day I reached out. Fantastic experience!',
    source: 'Google',
  },
  {
    author: 'Stephanie B.',
    rating: 5,
    text: 'I couldn’t believe how well they removed the stains from my seats. The technician was incredibly polite, professional, and took the time to explain everything. You can tell BAM Mobile Detailing is an established company that truly cares about quality and customer service. I’ll definitely be using them again! 5 stars across the whole board!!',
    source: 'Google',
  },
  {
    author: 'Alan B.',
    rating: 5,
    text: 'Incredible service! Connor was fast to arrive, well within the time slot. He was professional, fast, and thorough. Informed me of any damaged panels so I could have them addressed. BAM seems like a company for car people and busy people alike. They meet you where you’re at and make the process effortless.',
    source: 'Google',
  },
  {
    author: 'Richard C.',
    rating: 5,
    text: 'First time using BAM and they did an amazing job! Showed up on time, handled everything, and the car looks as good as the day I bought it. Will definitely use again!',
    source: 'Google',
  },
  {
    author: 'Camryn K.',
    rating: 5,
    text: 'Connor did such an amazing job detailing my car! He was very thorough and easy to work with. I will definitely be using BAM in the future and requesting Connor from here on out! My car has never looked better.',
    source: 'Google',
  },
  {
    author: 'Dylan C.',
    rating: 5,
    text: "Elite detailing service! I used another detailer before this, but they got really busy and I went to Google to find another detailing service. Hayden came to my house showed up on time with a great price and my car looks amazing! I haven't seen my car this clean in a long time. I did not know it could even get this clean again. These guys are the real deal. I will use them every single time and I will refer them out to anyone I know as well. If you're needing detailing service I highly recommend giving them a call!",
    source: 'Google',
  },
  {
    author: 'Wes P.',
    rating: 5,
    text: 'So glad I chose this company to detail my car. My technician was Connor who was an extremely polite, industrious young man. He told me it would take about two hours but he spent over three to do a perfect job. It looks brand new inside and out. Definitely recommend.',
    source: 'Google',
  },
];

export const moreReviews: GoogleReview[] = [
  ...featuredReviews.filter((review) =>
    ['Debbie R.', 'Taylor', 'Dan K.', 'Makiah G.', 'Rollin T.', 'Susan M.'].includes(review.author),
  ),
  {
    author: 'Chloe R.',
    rating: 5,
    text: 'Connor was very efficient, respectful, and hard-working while he detailed my vehicle.',
    date: '2026-11-26',
    source: 'Google',
  },
  {
    author: 'Richard C.',
    rating: 5,
    text: 'First time using BAM and they did an amazing job! Showed up on time, handled everything, and the car looks as good as the day I bought it. Will definitely use again!',
    date: '2026-11-10',
    source: 'Google',
  },
  {
    author: 'Erik K.',
    rating: 5,
    text: 'Great service, professional, courteous and the car looked fantastic!',
    date: '2026-11-07',
    source: 'Google',
  },
  {
    author: 'Manny G.',
    rating: 5,
    text: 'Did an amazing job got all stains that I didn’t think would come out my car looks brand new',
    date: '2026-11-05',
    source: 'Google',
  },
  {
    author: 'Camryn K.',
    rating: 5,
    text: 'Connor did such an amazing job detailing my car! He was very thorough and easy to work with. I will definitely be using BAM in the future and requesting Connor from here on out! My car has never looked better.',
    date: '2026-10-30',
    source: 'Google',
  },
  {
    author: 'Sangeet',
    rating: 5,
    text: 'Genuinely incredible! Hayden and Bailey (I believe that was his name - I didn’t catch it over the vacuum!) were so kind and very professional. The car looks fresh, especially for being almost 14 years old! I’m excited to have them back!',
    date: '2026-10-26',
    source: 'Google',
  },
  {
    author: 'Dylan C.',
    rating: 5,
    text: "Elite detailing service! I used another detailer before this, but they got really busy and I went to Google to find another detailing service. Hayden came to my house showed up on time with a great price and my car looks amazing! I haven't seen my car this clean in a long time. I did not know it could even get this clean again. These guys are the real deal. I will use them every single time and I will refer them out to anyone I know as well. If you're needing detailing service I highly recommend giving them a call!",
    date: '2026-10-26',
    source: 'Google',
  },
  {
    author: 'Samuel H.',
    rating: 5,
    text: 'This is the 2nd time Connor came and detailed my vehicles and was absolutely amazing. Would definitely request him anytime I need my vehicles detailed',
    date: '2026-10-24',
    source: 'Google',
  },
  {
    author: 'Linda F.',
    rating: 5,
    text: 'Connor- did an excellent job with both the interior and exterior of my 2012 Juke! It looks brand new! He took his time and did not rush the job!',
    date: '2026-10-23',
    source: 'Google',
  },
  {
    author: 'Britney S.',
    rating: 5,
    text: 'Detailed and communicative! Connor was great to work with and my car looks amazing. Would reccomend to anyone in the Lexington area.',
    date: '2026-10-23',
    source: 'Google',
  },
  {
    author: 'Marcy C.',
    rating: 5,
    text: 'Bam Mobile Detailing showed up exactly on time! My SUV has never looked more spotless and beautiful! 10/10 recommend!',
    date: '2026-10-23',
    source: 'Google',
  },
  {
    author: 'Wes P.',
    rating: 5,
    text: 'So glad I chose this company to detail my car. My technician was Connor who was an extremely polite, industrious young man. He told me it would take about two hours but he spent over three to do a perfect job. It looks brand new inside and out. Definitely recommend.',
    date: '2026-10-22',
    source: 'Google',
  },
  {
    author: 'Oscar S.',
    rating: 5,
    text: 'Great work ethic and great performance I love it and it’s so great -Connor',
    date: '2026-10-21',
    source: 'Google',
  },
  {
    author: 'Jeison S.',
    rating: 5,
    text: 'Muy buen servicio, el precio vale el trabajo comparado con la competencia. Lo recomiendo y definitivamente volveré la próxima vez que necesite un buen servicio !',
    date: '2026-10-20',
    source: 'Google',
  },
  {
    author: 'Anwaar B.',
    rating: 5,
    text: 'Great business. Great staff. Exceptional work. Will definitely be returning nothing beats the new car feel and these guys know how to get it done!',
    date: '2026-10-19',
    source: 'Google',
  },
  {
    author: 'Jordan K.',
    rating: 5,
    text: 'BAM Detailing is no joke! Love the personnel Hayden is great will definitely be going back!',
    date: '2026-10-19',
    source: 'Google',
  },
  {
    author: 'Michael S.',
    rating: 5,
    text: 'Very happy with how everything turned outThe job these guys did. Every time I look at The car I feel like it’s saying “ My shiny teeth and me” Thanks',
    date: '2026-10-19',
    source: 'Google',
  },
  {
    author: 'Donoven C.',
    rating: 5,
    text: 'Hayden did an exceptional job detailing my Honda Civic! His attention to detail and the quality of his work were outstanding. My car looks fantastic, and I couldn’t be happier with the results. I highly recommend Hayden to anyone looking for a thorough, professional detailing service. I’ll definitely be returning!',
    date: '2026-10-19',
    source: 'Google',
  },
];

/** Exact sentences copied from the reviews above. Used as short quotes. */
export const reviewLines = {
  easyBooking: {
    author: 'Dan K.',
    text: 'I was impressed with the quality, communication, and easy booking.',
  },
  results: {
    author: 'Taylor',
    text: 'The attention to detail was incredible, and the results speak for themselves.',
  },
  stains: {
    author: 'Stephanie B.',
    text: 'I couldn’t believe how well they removed the stains from my seats.',
  },
} as const;

export function reviewByAuthor(
  author: string,
  list: GoogleReview[] = featuredReviews,
): GoogleReview {
  const review = list.find((item) => item.author === author);
  if (!review) throw new Error(`missing review ${author}`);
  return review;
}
