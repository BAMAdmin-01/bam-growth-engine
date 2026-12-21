import { expect, test } from '@playwright/test';

test('the gift bar and guarantee strip stay pinned while scrolling', async ({ page }) => {
  await page.goto('/');
  const sticky = page.locator('[data-sticky-top]');
  await expect(sticky).toBeVisible();
  await expect(page.locator('[data-announcement-bar]')).toBeVisible();
  await expect(page.locator('[data-guarantee-strip]')).toContainText('24-hour satisfaction guarantee');
  await expect(page.locator('[data-guarantee-strip]')).toContainText('We bring water, power & equipment');

  await page.evaluate(() => window.scrollTo(0, 1400));
  await expect(sticky).toBeVisible();
  const box = await sticky.boundingBox();
  if (!box) throw new Error('sticky strips have no box');
  if (test.info().project.name === 'iphone') {
    expect(box.y).toBeLessThan(0);
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeVisible();
    await expect(page.locator('header a[data-cta="book"]')).toHaveCount(0);
    await expect(page.locator('header a[data-cta="pricing"]')).toHaveCount(0);
  } else {
    expect(box.y).toBeLessThan(2);
    await expect(page.locator('[data-announcement-bar]')).toBeInViewport();
    await expect(page.locator('[data-guarantee-strip]')).toBeInViewport();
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
