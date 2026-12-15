import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.route('**/api/vehicle-models**', async (route) => {
    const make = new URL(route.request().url()).searchParams.get('make');
    const models =
      make === 'Ford' ? ['F-150', 'Mustang'] : make === 'Land Rover' ? ['Range Rover'] : [];
    await route.fulfill({ json: { models, unavailable: false } });
  });
});

test('year, make, model, and size stay selected on touch', async ({ page }) => {
  await page.goto('/book');
  await page.getByRole('radio', { name: '2026' }).click();
  await page.getByRole('button', { name: 'Ford', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Search all makes' })).toHaveValue('Ford');
  await page.getByRole('button', { name: 'F-150', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Search models' })).toHaveValue('F-150');
  await expect(page.getByText('Priced as Truck')).toBeVisible();
  await page.getByRole('textbox', { name: /^Trim/ }).fill('XLT');

  await page.getByRole('radio', { name: '2024' }).click();
  await expect(page.getByRole('combobox', { name: 'Search all makes' })).toHaveValue('Ford');
  await expect(page.getByRole('combobox', { name: 'Search models' })).toHaveValue('F-150');
  await expect(page.getByRole('textbox', { name: /^Trim/ })).toHaveValue('XLT');
  await expect(page.getByText('Priced as Truck')).toBeVisible();

  const makeSearch = page.getByRole('combobox', { name: 'Search all makes' });
  await makeSearch.click();
  await makeSearch.fill('Land');
  await page.getByRole('button', { name: 'Land Rover', exact: true }).click();
  await expect(makeSearch).toHaveValue('Land Rover');
  const modelSearch = page.getByRole('combobox', { name: 'Search models' });
  await modelSearch.click();
  await modelSearch.fill('Range');
  await page.getByRole('button', { name: 'Range Rover', exact: true }).click();
  await expect(modelSearch).toHaveValue('Range Rover');

  await page.getByRole('button', { name: 'Other make' }).click();
  await page.getByRole('textbox', { name: 'Make', exact: true }).fill('Delorean');
  await page.getByRole('textbox', { name: 'Model', exact: true }).fill('DMC-12');
  await page.getByRole('textbox', { name: /^Trim/ }).fill('Base');
  await expect(page.getByRole('textbox', { name: 'Make', exact: true })).toHaveValue('Delorean');
  await expect(page.getByRole('textbox', { name: 'Model', exact: true })).toHaveValue('DMC-12');
  await expect(page.getByRole('textbox', { name: /^Trim/ })).toHaveValue('Base');
  await page.getByRole('radio', { name: /^Car/ }).click();
  await expect(page.getByText('Priced as Car')).toBeVisible();
});

test('a van is quoted and does not offer a deposit', async ({ page }) => {
  await page.route('**/api/vehicle-models**', async (route) => {
    await route.fulfill({ json: { models: ['Transit'], unavailable: false } });
  });
  await page.goto('/book');
  await page.getByRole('radio', { name: '2026' }).click();
  await page.getByRole('button', { name: 'Ford', exact: true }).click();
  const modelSearch = page.getByRole('combobox', { name: 'Search models' });
  await modelSearch.click();
  await modelSearch.fill('Transit');
  await page.getByRole('button', { name: 'Transit', exact: true }).click();
  await expect(page.getByText('Vans are quoted, not booked online.')).toBeVisible();
  await expect(page.getByText('Priced as')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Request a quote' })).toBeVisible();
  await expect(page.getByText('$1.00')).toHaveCount(0);
});
