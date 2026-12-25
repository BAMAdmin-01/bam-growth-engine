import { expect, test, type Page } from '@playwright/test';

async function expectStickyBar(page: Page) {
  const bar = page.locator('[data-booking-bar]');
  await expect(bar).toBeVisible();
  await expect(bar.getByText('Subtotal')).toBeVisible();
  await expect(bar.getByRole('button', { name: 'Next', exact: true })).toBeVisible();
  const box = await bar.boundingBox();
  const viewport = page.viewportSize();
  if (!box || !viewport) throw new Error('sticky bar has no box');
  expect(box.y + box.height).toBeGreaterThan(viewport.height - 2);
  expect(box.y + box.height).toBeLessThanOrEqual(viewport.height + 1);
  const subtotal = await bar.locator('[data-booking-subtotal]').boundingBox();
  const next = await bar.getByRole('button', { name: 'Next', exact: true }).boundingBox();
  if (!subtotal || !next) throw new Error('sticky bar controls missing');
  expect(subtotal.x).toBeLessThan(next.x);
  await expect(page.getByRole('link', { name: 'Call BAM Mobile Detailing' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Call Us' })).toHaveCount(0);
}

test('booking Next stays pinned with the running subtotal', async ({ page }) => {
  await page.goto('/book');
  await expectStickyBar(page);
  await expect(page.locator('[data-booking-subtotal]')).toHaveText('—');
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();

  await page.getByRole('radio', { name: 'Ford', exact: true }).click();
  await page.getByRole('radio', { name: 'F-150', exact: true }).click();
  await page.getByRole('radio', { name: '2026' }).click();
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeEnabled();
  await page.getByRole('button', { name: 'Next', exact: true }).click();

  await expect(page.getByRole('textbox', { name: 'Full name' })).toBeVisible();
  await expectStickyBar(page);
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeDisabled();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Bailey Test');
  await page.getByRole('textbox', { name: 'Mobile' }).fill('8595550100');
  await page.getByRole('textbox', { name: 'Email' }).fill('bailey@example.com');
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeEnabled();
  await page.getByRole('button', { name: 'Next', exact: true }).click();

  await expect(page.getByText('Only need half the detail?')).toBeVisible();
  await expectStickyBar(page);
  await page.getByRole('button', { name: /Essentials Detail/ }).click();
  await expect(page.locator('[data-booking-subtotal]')).not.toHaveText('—');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  const lastCard = page.locator('article').last();
  const cardBox = await lastCard.boundingBox();
  const barBox = await page.locator('[data-booking-bar]').boundingBox();
  if (!cardBox || !barBox) throw new Error('service card or bar missing');
  expect(cardBox.y + cardBox.height).toBeLessThanOrEqual(barBox.y + 1);
});
