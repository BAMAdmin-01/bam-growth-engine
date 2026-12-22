import { expect, test } from '@playwright/test';

const specialtyPaths = [
  '/car-detailing',
  '/interior-detailing',
  '/exterior-detailing',
  '/pet-hair-removal',
  '/interior-detailing#carpet-upholstery',
  '/stain-odor-removal',
  '/interior-detailing#odor',
  '/headlight-restoration',
  '/exterior-detailing#ceramic-sealant',
];

test('services menu links resolve and homepage section links land on the section', async ({
  page,
  request,
}) => {
  for (const path of specialtyPaths) {
    const response = await request.get(path.split('#')[0] ?? path);
    expect(response.status(), path).toBe(200);
  }

  await page.goto('/');
  if (test.info().project.name === 'iphone') {
    await page.getByRole('button', { name: 'Open menu' }).click();
    const mobile = page.getByRole('navigation', { name: 'Mobile' });
    await mobile.getByRole('button', { name: 'Services' }).click();
    await expect(mobile.getByRole('link', { name: 'Full Detailing' })).toHaveAttribute(
      'href',
      '/car-detailing',
    );
    await expect(mobile.getByRole('link', { name: 'Pet Hair Removal' })).toHaveAttribute(
      'href',
      '/pet-hair-removal',
    );
    await expect(mobile.getByRole('link', { name: 'Carpet & Upholstery' })).toHaveAttribute(
      'href',
      '/interior-detailing#carpet-upholstery',
    );
    await expect(mobile.getByRole('link', { name: 'Ceramic Sealant' })).toHaveAttribute(
      'href',
      '/exterior-detailing#ceramic-sealant',
    );
    await mobile.getByRole('link', { name: 'Pricing' }).click();
  } else {
    const primary = page.getByRole('navigation', { name: 'Primary' });
    await primary.getByRole('button', { name: 'Services' }).hover();
    await expect(page.getByRole('menu')).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Full Detailing' })).toHaveAttribute(
      'href',
      '/car-detailing',
    );
    await expect(page.getByRole('menuitem', { name: 'Interior Detailing' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Exterior Detailing' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Pet Hair Removal' })).toBeVisible();
    await expect(page.getByRole('menuitem', { name: 'Headlight Restoration' })).toBeVisible();
    await expect(primary.getByRole('link', { name: '(859) 710-1320' })).toHaveAttribute(
      'href',
      'tel:+18597101320',
    );
    await primary.getByRole('link', { name: 'Pricing' }).click();
  }

  await expect(page).toHaveURL(/\/#pricing$/);
  await expect(page.getByRole('heading', { name: /Pick your vehicle/i })).toBeVisible();
  await expect
    .poll(async () => {
      const box = await page.locator('#pricing').boundingBox();
      const height = page.viewportSize()?.height ?? 900;
      return Boolean(box && box.y > -2 && box.y < height);
    })
    .toBe(true);

  if (test.info().project.name === 'iphone') {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page.getByRole('navigation', { name: 'Mobile' }).getByRole('link', { name: 'Reviews' }).click();
  } else {
    await page.getByRole('navigation', { name: 'Primary' }).getByRole('link', { name: 'Reviews' }).click();
  }
  await expect(page).toHaveURL(/\/#reviews$/);
  await expect(page.getByRole('heading', { name: /Trusted by Central Kentucky/i })).toBeVisible();

  await page.goto('/faq');
  if (test.info().project.name === 'iphone') {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await page
      .getByRole('navigation', { name: 'Mobile' })
      .getByRole('link', { name: 'Service Areas' })
      .click();
  } else {
    await page
      .getByRole('navigation', { name: 'Primary' })
      .getByRole('link', { name: 'Service Areas' })
      .click();
  }
  await expect(page).toHaveURL(/\/#service-area$/);
  await expect(page.getByRole('heading', { name: /Central Kentucky, at your curb/i })).toBeVisible();
});
