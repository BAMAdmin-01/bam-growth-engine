import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/vehicle-models**', async (route) => {
    const make = new URL(route.request().url()).searchParams.get('make');
    const models = make === 'Ford' ? ['F-150', 'Mustang'] : [];
    await route.fulfill({ json: { models, unavailable: false } });
  });
});

async function leaveHome(page: import('@playwright/test').Page) {
  const link =
    test.info().project.name === 'iphone'
      ? page.locator('footer').getByRole('link', { name: 'FAQ' })
      : page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Reviews' });
  await link.dispatchEvent('click');
}

test('fresh internal navigation lands at the top', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo({ top: 1400, behavior: 'auto' }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(800);
  await leaveHome(page);
  await expect(page).toHaveURL(test.info().project.name === 'iphone' ? /\/faq$/ : /\/reviews$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('browser back restores the previous scroll position', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => window.scrollTo({ top: 1400, behavior: 'auto' }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(800);
  await expect
    .poll(async () => {
      const first = await page.evaluate(() => window.scrollY);
      await page.waitForTimeout(120);
      const second = await page.evaluate(() => window.scrollY);
      return Math.abs(second - first);
    })
    .toBeLessThan(2);
  const before = await page.evaluate(() => window.scrollY);
  await leaveHome(page);
  await expect(page).toHaveURL(test.info().project.name === 'iphone' ? /\/faq$/ : /\/reviews$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect
    .poll(async () => Math.abs((await page.evaluate(() => window.scrollY)) - before))
    .toBeLessThan(48);
});

test('the /#pricing anchor lands on the pricing section', async ({ page }) => {
  await page.goto('/faq');
  await page.goto('/#pricing');
  const pricing = page.locator('#pricing');
  await expect(pricing).toBeVisible();
  await expect(page.getByRole('heading', { name: /Pick your vehicle/i })).toBeVisible();
  const box = await pricing.boundingBox();
  if (!box) throw new Error('pricing section is missing');
  const viewport = page.viewportSize();
  if (!viewport) throw new Error('viewport is missing');
  expect(box.y).toBeGreaterThan(-2);
  expect(box.y).toBeLessThan(viewport.height);
  const header = page.locator('header');
  const headerBox = await header.boundingBox();
  if (headerBox && test.info().project.name !== 'iphone') {
    expect(box.y + 4).toBeGreaterThanOrEqual(headerBox.y + headerBox.height);
  }
});

test('vehicle choice and category tab persist after leaving and coming back', async ({ page }) => {
  await page.goto('/');
  await page.locator('#pricing-vehicle').click();
  await page.locator('#pricing-vehicle').fill('2022 BMW X5');
  await expect(page.getByRole('option', { name: /2022 BMW X5/ })).toBeVisible();
  await page.getByRole('option', { name: /2022 BMW X5/ }).click();
  await expect(page.locator('[data-service="deluxe"]').getByText('for your 2022 BMW X5')).toBeVisible();
  await page.getByRole('tab', { name: 'Interior Only' }).click();
  await expect(page.getByRole('tab', { name: 'Interior Only' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-service="interior"]').getByText('for your 2022 BMW X5')).toBeVisible();
  await leaveHome(page);
  await expect(page).toHaveURL(test.info().project.name === 'iphone' ? /\/faq$/ : /\/reviews$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole('tab', { name: 'Interior Only' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-service="interior"]').getByText('for your 2022 BMW X5')).toBeVisible();
  await page.goto('/services');
  await expect(page.getByRole('tab', { name: 'Interior Only' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-service="interior"]').getByText('for your 2022 BMW X5')).toBeVisible();
  await page.getByRole('tab', { name: 'Exterior Only' }).click();
  await page.goto('/service-area');
  await page.goto('/services');
  await expect(page.getByRole('tab', { name: 'Exterior Only' })).toHaveAttribute('aria-selected', 'true');
  await expect(page.locator('[data-service="exterior"]').getByText('for your 2022 BMW X5')).toBeVisible();
});

test('booking progress survives leaving /book and Start over clears it', async ({ page }) => {
  await page.goto('/book');
  await page.getByRole('radio', { name: 'Ford', exact: true }).click();
  await page.getByRole('radio', { name: 'F-150', exact: true }).click();
  await page.getByRole('radio', { name: '2026' }).click();
  await expect(page.getByText('Priced as Truck')).toBeVisible();
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Bailey Test');
  await page.getByRole('textbox', { name: 'Mobile' }).fill('8595550100');
  await page.getByRole('textbox', { name: 'Email' }).fill('bailey@example.com');
  await page.goto('/satisfaction-guarantee');
  await expect(page.getByRole('heading', { level: 1, name: /Satisfaction guarantee/i })).toBeVisible();
  await page.goto('/book');
  await expect(page.getByRole('textbox', { name: 'Full name' })).toHaveValue('Bailey Test');
  await expect(page.getByRole('textbox', { name: 'Mobile' })).toHaveValue('8595550100');
  await expect(page.getByRole('textbox', { name: 'Email' })).toHaveValue('bailey@example.com');
  await page.getByRole('button', { name: 'Start over' }).click();
  await page.getByRole('dialog').getByRole('button', { name: 'Start over' }).click();
  await expect(page.getByRole('heading', { name: /What are we detailing/i })).toBeVisible();
  await expect(page.getByRole('radio', { name: 'Ford', exact: true })).toHaveAttribute(
    'aria-checked',
    'false',
  );
  await page.goto('/satisfaction-guarantee');
  await page.goto('/book');
  await expect(page.getByRole('heading', { name: /What are we detailing/i })).toBeVisible();
  await expect(page.getByRole('textbox', { name: 'Full name' })).toHaveCount(0);
});
