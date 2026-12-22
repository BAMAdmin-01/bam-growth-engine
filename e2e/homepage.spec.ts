import { expect, test } from '@playwright/test';

test('the homepage shows the new layout, carousel, and booking links', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: /Detailing that comes to you/i })).toBeVisible();
  await expect(
    page.getByText(
      "Book online in minutes. Our trained tech comes to you with water, power, and equipment—you don't even need to be home.",
    ),
  ).toBeVisible();
  const heroPricing = page.locator('[data-section="lure"] a[data-cta="pricing"]');
  await expect(heroPricing).toHaveAttribute('href', '#pricing');
  await heroPricing.click();
  await expect(page.locator('#pricing-vehicle')).toBeFocused();
  await expect(page.getByRole('heading', { name: /Pick your vehicle/i })).toBeVisible();
  await expect(page.locator('[data-section="lure"] img')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /Work from real visits/i })).toBeVisible();
  await expect(page.locator('#results').getByRole('tab')).toHaveCount(5);
  await expect(page.getByLabel('Year, make, and model')).toHaveCount(1);
  await expect(page.getByRole('tab', { name: 'Full detailing' })).toHaveCount(0);
  await expect(page.getByText(/side job/i)).toHaveCount(0);

  const trust = page.locator('[data-trust="stats"]');
  await expect(trust.getByText('100+')).toBeVisible();
  await expect(trust.getByText('5-star Google reviews')).toBeVisible();
  await expect(trust.getByText('Pay by text')).toHaveCount(0);
  await expect(trust.getByText('Contactless option')).toHaveCount(0);
  await expect(trust.locator('li')).toHaveCount(3);
  const trustItems = trust.locator('li');
  const firstTrust = await trustItems.nth(0).boundingBox();
  const lastTrust = await trustItems.nth(2).boundingBox();
  if (!firstTrust || !lastTrust) throw new Error('hero trust badges are missing');
  expect(Math.abs(firstTrust.y - lastTrust.y)).toBeLessThan(4);
  await expect(trust.getByText('24-hr')).toBeVisible();
  await expect(trust.getByRole('link', { name: /Satisfaction guarantee/i })).toHaveAttribute(
    'href',
    '/satisfaction-guarantee',
  );
  await expect(trust.getByText('500+')).toHaveCount(0);
  await expect(page.locator('#services a[data-cta="book"]')).toHaveCount(1);
  await expect(trust.getByText('IDA', { exact: true })).toBeVisible();
  await expect(trust.getByText('certified & insured')).toBeVisible();
  await expect(trust.getByText('BAM Mobile Detailing LLC')).toHaveCount(0);
  await expect(trust.getByText('✓')).toHaveCount(0);
  await expect(trust.locator('.rounded-full')).toHaveCount(0);

  const resultsBook = page.locator('#results').locator('xpath=following::a[@data-cta="book"][1]');
  await expect(resultsBook).toHaveAttribute('href', '/book');

  await expect(page.getByText('From $249').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Essentials Detail' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Deluxe Detail' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'BAM Detail' })).toBeVisible();
  const deluxe = page.locator('[data-service="deluxe"]');
  await expect(deluxe.getByText('MOST POPULAR')).toBeVisible();
  await expect(deluxe.getByText('From $319')).toBeVisible();
  await expect(deluxe.getByText('$319–$379 by vehicle size')).toBeVisible();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Gtechniq 6-month ceramic sealant' })).toBeVisible();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Cloth seats and carpets dry shampooed' })).toBeVisible();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Leather seats exfoliated' })).toBeVisible();
  await expect(page.getByText('$249–$299 by vehicle size')).toBeVisible();
  await expect(page.getByText('$449–$599 by vehicle size')).toBeVisible();
  await expect(page.getByText('Hand wash, with wax on the paint')).toBeVisible();
  await expect(page.getByText('Everything in Essentials +')).toBeVisible();
  await expect(page.getByText('Everything in Deluxe +')).toBeVisible();
  await expect(page.getByText('Single-step machine polish and paint enhancement')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Add an upgrade when you book/i })).toBeVisible();
  await expect(page.getByText('Pet Hair Removal', { exact: true })).toBeVisible();
  await expect(page.locator('#services a[data-cta="pricing"]')).toHaveCount(0);
  await page.locator('#pricing-vehicle').fill('2022 BMW X5');
  await page.getByRole('option', { name: /2022 BMW X5/ }).click();
  await expect(deluxe.getByText('$339')).toBeVisible();
  await expect(deluxe.getByText('for your 2022 BMW X5')).toBeVisible();
  await expect(page.locator('[data-service="essentials"]').getByText('$269')).toBeVisible();
  await expect(page.locator('[data-service="bam-detail"]').getByText('$499')).toBeVisible();
  await expect(page.locator('[data-service="deluxe"] a[data-cta="book-service"]')).toHaveAttribute(
    'href',
    '/book?service=deluxe&size=suv&year=2022&make=BMW&model=X5',
  );
  await page.getByRole('button', { name: 'Clear' }).click();
  await page.getByRole('button', { name: /Pick the closest size/ }).click();
  await expect(page.getByRole('button', { name: 'Car', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Compact / Mid SUV' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Large / XL SUV' })).toBeVisible();
  await page.getByRole('button', { name: 'Large / XL SUV' }).click();
  await expect(deluxe.getByText('$359')).toBeVisible();
  await expect(deluxe.getByText('for a Large / XL SUV')).toBeVisible();
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(deluxe.getByText('From $319')).toBeVisible();
  await expect(page.getByRole('heading', { name: /Only need half the detail/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Interior only' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Exterior only' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Three steps/i })).toBeVisible();

  const carousel = page.locator('[data-carousel="detail-photos"]');
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.locator('img[src*="camry-rear-seats"]')).toHaveCount(0);
  await expect(carousel.locator('img[src*="driveway-bmw-van"]')).toHaveCount(0);
  await expect(carousel.getByRole('img')).toHaveCount(10);
  await expect(carousel.locator('img[src*="ghl-02-black-camaro"]')).toHaveCount(2);
  await expect(carousel.locator('img[src*="ghl-11-tesla"]')).toHaveCount(0);
  await expect(page.locator('[data-section="ease"] img')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /The people at your car/i })).toHaveCount(0);
  await expect(page.getByText(/Meet the team/i)).toHaveCount(0);
  await expect(page.locator('[data-section="objection"] img[src*="bam-tech-blackwing-van"]')).toHaveCount(1);
  await expect(page.locator('[data-section="objection"] img[src*="bam-hellcat-widebody"]')).toHaveCount(1);
  const track = carousel.locator('.bam-marquee');
  await page.mouse.move(0, 0);
  const start = await track.evaluate((node) => getComputedStyle(node).transform);
  await expect
    .poll(async () => track.evaluate((node) => getComputedStyle(node).transform), { timeout: 8000 })
    .not.toBe(start);
  await carousel.hover();
  await expect(track).toHaveAttribute('data-paused', 'true');

  await expect(
    page.getByRole('heading', { name: /Trained in-house and IDA-certified technicians/i }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /We bring water, power, and equipment/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: '24-hour satisfaction guarantee' })).toBeVisible();

  await expect(page.getByText('Prices shown are for cars. Standalone services start at $179.')).toBeVisible();
  const faqQuestions = [
    'Which detailing service should I book?',
    'Do I need to be home or provide anything?',
    'How long does a detail take?',
    'What areas do you serve?',
    'What happens if it rains?',
    'Is a deposit required to book?',
    "What if I'm not satisfied with my detail?",
  ];
  for (const question of faqQuestions) {
    await expect(page.getByText(question, { exact: true })).toBeVisible();
  }
  await expect(page.getByText('Do you remove pet hair?')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Get Pricing & Availability' })).toHaveAttribute(
    'href',
    '/book',
  );

  await expect(page.getByRole('heading', { name: /What customers wrote/i })).toBeVisible();
  await expect(page.getByText('100+ 5-star Google reviews.', { exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Read all on Google →' })).toHaveAttribute(
    'href',
    'https://search.google.com/local/reviews?placeid=ChIJB56UkpZFiKoR8GWke6RgKPE',
  );
  const reviews = page.locator('[data-carousel="google-reviews"]');
  await reviews.scrollIntoViewIfNeeded();
  await expect(reviews.getByText('Angelina D.')).toHaveCount(2);
  await expect(reviews.getByText('Incredible, would recommend to all friends and family! Absolutely stunning detail service!')).toHaveCount(2);
  await expect(reviews.getByText('Manny G.')).toHaveCount(2);
  await expect(reviews.getByText('Erik K.')).toHaveCount(2);
  await expect(reviews.getByText('Henry J.')).toHaveCount(2);
  await expect(reviews.getByText('Carlos C.')).toHaveCount(2);
  await expect(reviews.getByText('Makalila B.')).toHaveCount(2);
  await expect(reviews.getByText('Chloe F.')).toHaveCount(2);
  await expect(reviews.getByText('Google review').first()).toBeVisible();
  await expect(reviews.getByLabel('5 out of 5 stars').first()).toBeVisible();
  await expect(reviews.getByText(/2026-/)).toHaveCount(0);
  const reviewTrack = reviews.locator('.bam-marquee');
  await page.mouse.move(0, 0);
  const reviewStart = await reviewTrack.evaluate((node) => getComputedStyle(node).transform);
  await expect
    .poll(async () => reviewTrack.evaluate((node) => getComputedStyle(node).transform), { timeout: 8000 })
    .not.toBe(reviewStart);
  await reviews.hover();
  await expect(reviewTrack).toHaveAttribute('data-paused', 'true');
  const reviewBook = page
    .getByRole('heading', { name: /What customers wrote/i })
    .locator('xpath=following::a[@data-cta="book"][1]');
  await expect(reviewBook).toHaveAttribute('href', '/book');
  await expect(page.locator('[data-review-toast]')).toHaveCount(0);
});
