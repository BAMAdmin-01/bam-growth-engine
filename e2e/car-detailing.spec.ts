import { expect, test } from '@playwright/test';

test('full detailing landing page prices, inclusions, and booking carry through', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error' && !message.text().includes('429')) errors.push(message.text());
  });

  await page.goto('/car-detailing');
  await expect(page.getByRole('heading', { level: 1, name: /Full detailing that comes to you/i })).toBeVisible();
  await expect(page.locator('[data-section="hero"]').getByRole('link', { name: 'Book Now' })).toBeVisible();
  await expect(page.locator('[data-section="hero"]').getByRole('link', { name: 'See Pricing' })).toHaveAttribute(
    'href',
    '#pricing',
  );
  await expect(page.getByText('100+', { exact: true })).toBeVisible();
  await expect(page.getByRole('tab', { name: 'Interior Only' })).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Essentials Detail' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Deluxe Detail' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'BAM Detail' })).toBeVisible();
  const results = page.locator('#results');
  await expect(results.getByText('1 of 5')).toBeVisible();
  await expect(results.getByRole('slider')).toHaveAttribute(
    'aria-label',
    'Compare before and after: Range Rover, Driver seat & floor',
  );
  await expect(results.locator('[data-ba-before]')).toHaveAttribute('src', /range-rover-interior-before/);
  await expect(results.locator('[data-ba-after]')).toHaveAttribute('src', /range-rover-interior-after/);
  await expect
    .poll(async () => results.locator('[data-ba-before]').evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect
    .poll(async () => results.locator('[data-ba-after]').evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await results.getByRole('button', { name: 'Next pair' }).click();
  await expect(results.getByText('2 of 5')).toBeVisible();
  await expect(results.getByRole('slider')).toHaveAttribute(
    'aria-label',
    'Compare before and after: Subaru, Driver footwell',
  );
  await expect(results.locator('[data-ba-before]')).toHaveAttribute('src', /subaru-footwell-before/);
  await expect(results.locator('[data-ba-after]')).toHaveAttribute('src', /subaru-footwell-after/);
  await expect
    .poll(async () => results.locator('[data-ba-after]').evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect(page.locator('[data-section="professional_detailing"] [data-photo="bam-van-rear-setup"]')).toBeVisible();
  await expect(page.locator('[data-section="professional_detailing"] [data-photo="bam-mat-wash-table"]')).toBeVisible();
  const interiorPhoto = page.locator('[data-section="professional_detailing"] [data-photo="bmw-red-leather-interior"]');
  await expect(interiorPhoto).toBeVisible();
  await expect(interiorPhoto).toHaveAttribute('src', /bmw-red-leather-interior/);
  const photoBox = await interiorPhoto.boundingBox();
  if (!photoBox) throw new Error('BMW interior photo has no box');
  expect(photoBox.height / photoBox.width).toBeGreaterThan(1.2);
  expect(photoBox.height / photoBox.width).toBeLessThan(1.45);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  expect(overflow).toBe(false);

  await page.getByRole('button', { name: "Don't see your vehicle? Pick the closest size." }).click();
  await page.getByRole('button', { name: 'Compact / Mid SUV' }).click();
  await expect(page.locator('[data-pricing-helper]')).toHaveText(
    'Prices shown are for SUVs. Full detailing starts at $269.',
  );
  await expect(page.locator('[data-service="essentials"]')).toContainText('$269');
  await expect(page.locator('[data-service="deluxe"]')).toContainText('$339');
  await expect(page.locator('[data-service="bam-detail"]')).toContainText('$499');

  await page.getByRole('button', { name: 'Minivan' }).click();
  await expect(page.locator('[data-pricing-helper]')).toHaveText(
    'Prices shown are for minivans. Full detailing starts at $299.',
  );
  await expect(page.locator('[data-service="essentials"]')).toContainText('$299');

  const deluxe = page.locator('[data-service="deluxe"]');
  await deluxe.getByRole('button', { name: 'View full inclusions' }).click();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Cloth seats & carpets shampooed' })).toBeVisible();
  await expect(deluxe.getByRole('button', { name: 'Hide full inclusions' })).toBeVisible();
  await deluxe.getByRole('button', { name: 'Hide full inclusions' }).click();

  await page.locator('[data-service="essentials"] a[data-cta="book-service"]').click();
  await expect(page).toHaveURL(/service=essentials/);
  await expect(page).toHaveURL(/size=minivan/);
  const log = await page.evaluate(() => JSON.parse(sessionStorage.getItem('bam-analytics-log') ?? '[]'));
  expect(log).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        event: 'cta_click',
        section_id: 'upfront_pricing',
        cta_text: 'Book Now',
        cta_type: 'primary',
      }),
    ]),
  );
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const events = JSON.parse(sessionStorage.getItem('bam-analytics-log') ?? '[]') as Array<{
          event: string;
        }>;
        return events.filter((event) => event.event === 'booking_start').length;
      }),
    )
    .toBe(1, { timeout: 15_000 });

  await page.goto('/car-detailing');
  await page.getByRole('button', { name: "Don't see your vehicle? Pick the closest size." }).click();
  await page.getByRole('button', { name: 'Compact / Mid SUV' }).click();
  await page.locator('[data-service="deluxe"] a[data-cta="book-service"]').click();
  await expect(page).toHaveURL(/service=deluxe/);
  await expect(page).toHaveURL(/size=suv/);

  await page.goto('/car-detailing');
  await page.getByRole('button', { name: "Don't see your vehicle? Pick the closest size." }).click();
  await page.getByRole('button', { name: 'Compact / Mid SUV' }).click();
  await page.locator('[data-service="bam-detail"] a[data-cta="book-service"]').click();
  await expect(page).toHaveURL(/service=bam-detail/);
  await expect(page).toHaveURL(/size=suv/);

  expect(errors).toEqual([]);
});
