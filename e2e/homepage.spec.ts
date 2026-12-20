import { expect, test } from '@playwright/test';

test('the homepage shows the new layout, carousel, and booking links', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: /Detailing that comes to you/i })).toBeVisible();
  await expect(
    page.getByText(
      "Book online in minutes. Our trained tech comes to you with water, power, and equipment—you don't even need to be home.",
    ),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'See pricing' })).toHaveAttribute('href', '#services');
  await expect(page.locator('[data-section="lure"] img')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /Work from real visits/i })).toBeVisible();
  await expect(page.locator('#results').getByRole('tab')).toHaveCount(5);
  await expect(page.getByLabel('Year')).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'Full detailing' })).toHaveCount(0);
  await expect(page.getByText(/side job/i)).toHaveCount(0);

  const trust = page.locator('[data-trust="stats"]');
  await expect(trust.getByText('100+')).toBeVisible();
  await expect(trust.getByText('Google reviews')).toBeVisible();
  await expect(trust.getByText('500+')).toBeVisible();
  await expect(trust.getByText('cars detailed')).toBeVisible();
  await expect(trust.getByText('24-hr')).toBeVisible();
  await expect(trust.getByText('satisfaction guarantee')).toBeVisible();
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
  await expect(page.getByRole('heading', { name: /Only need half the detail/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Interior only' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Exterior only' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Three steps/i })).toBeVisible();

  const carousel = page.locator('[data-carousel="detail-photos"]');
  await carousel.scrollIntoViewIfNeeded();
  await expect(carousel.locator('img[src*="camry-rear-seats"]')).toHaveCount(0);
  await expect(carousel.locator('img[src*="driveway-bmw-van"]')).toHaveCount(0);
  await expect(carousel.getByRole('img')).toHaveCount(7);
  await expect(carousel.locator('img[src*="ghl-02-black-camaro"]')).toHaveCount(1);
  await expect(page.locator('[data-section="ease"] img')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: /The people at your car/i })).toHaveCount(0);
  await expect(page.getByText(/Meet the team/i)).toHaveCount(0);
  await expect(page.locator('[data-section="objection"] img[src*="bam-hellcat-widebody"]')).toHaveCount(1);
  const track = carousel.getByRole('list', { name: 'Detail photos' });
  if (test.info().project.name === 'desktop-safari') {
    await page.mouse.move(0, 0);
    const start = await track.evaluate((node) => node.scrollLeft);
    await expect
      .poll(async () => track.evaluate((node) => node.scrollLeft), { timeout: 8000 })
      .toBeGreaterThan(start);
  }
  const before = await track.evaluate((node) => node.scrollLeft);
  if (test.info().project.name === 'desktop-safari') {
    await carousel.getByRole('button', { name: 'Next photos' }).click();
    await expect.poll(async () => track.evaluate((node) => node.scrollLeft)).toBeGreaterThan(before);
  } else {
    await track.evaluate((node) => {
      node.scrollLeft = 180;
    });
    expect(await track.evaluate((node) => node.scrollLeft)).toBeGreaterThan(0);
  }

  await expect(
    page.getByRole('heading', { name: /Trained in-house and IDA-certified technicians/i }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /We bring water, power, and equipment/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: '24-hour satisfaction guarantee' })).toBeVisible();

  await expect(page.getByRole('heading', { name: /What customers wrote/i })).toBeVisible();
  const reviewBook = page
    .getByRole('heading', { name: /What customers wrote/i })
    .locator('xpath=following::a[@data-cta="book"][1]');
  await expect(reviewBook).toHaveAttribute('href', '/book');
  await expect(page.locator('[data-review-toast]')).toHaveCount(0);
});
