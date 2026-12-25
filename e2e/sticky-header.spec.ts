import { expect, test } from '@playwright/test';

test('the top bars scroll away and the desktop nav can stay pinned', async ({ page }) => {
  await page.goto('/');
  const sticky = page.locator('[data-sticky-top]');
  await expect(sticky).toBeVisible();
  await expect(page.locator('[data-announcement-bar]')).toBeVisible();
  await expect(page.locator('[data-guarantee-strip]')).toContainText('24hr guarantee');
  await expect(page.locator('[data-guarantee-strip]')).toContainText('We bring water, power & equipment');

  await page.evaluate(() => window.scrollTo(0, 1400));
  await expect(sticky).toBeVisible();
  const box = await sticky.boundingBox();
  if (!box) throw new Error('sticky strips have no box');
  expect(box.y).toBeLessThan(0);
  if (test.info().project.name === 'iphone') {
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
    const call = page.getByRole('link', { name: 'Call BAM Mobile Detailing' });
    await expect(call).toBeVisible();
    await expect(call).toHaveAttribute('href', 'tel:+18597101320');
    await expect(call).toHaveText('');
    await expect(page.getByRole('link', { name: 'Book Now' }).last()).toBeVisible();
  } else {
    const header = page.locator('header');
    const headerBox = await header.boundingBox();
    if (!headerBox) throw new Error('header has no box');
    expect(headerBox.y).toBeLessThan(2);
    await expect(page.locator('header a[data-cta="book"]')).toBeVisible();
  }

  const margin = await page.locator('#services').evaluate((node) => getComputedStyle(node).scrollMarginTop);
  expect(Number.parseFloat(margin)).toBeGreaterThan(box.height);

  await page.goto('/book');
  await expect(page.locator('[data-announcement-bar]')).toHaveCount(0);
  await page.goto('/gift-cards');
  await expect(page.locator('[data-announcement-bar]')).toHaveCount(0);
  await page.goto('/admin');
  await expect(page.locator('[data-announcement-bar]')).toHaveCount(0);
});
