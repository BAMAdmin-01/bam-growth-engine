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
    await expect(page.getByRole('link', { name: 'Call (859) 710-1320' })).toHaveAttribute(
      'href',
      'tel:+18597101320',
    );
    await expect(primary.getByText('(859) 710-1320')).toHaveCount(0);
    await expect(primary.getByRole('link', { name: 'Gift Cards' })).toHaveCount(0);
    await expect(page.locator('[data-announcement-bar]').getByRole('link', { name: /gift cards/i })).toBeVisible();
    await expect(page.locator('footer').getByRole('link', { name: 'Gift cards' })).toBeVisible();
    const headerBox = await page.locator('header').boundingBox();
    const navBox = await primary.boundingBox();
    if (!headerBox || !navBox) throw new Error('header nav is missing');
    expect(Math.abs(navBox.x + navBox.width / 2 - (headerBox.x + headerBox.width / 2))).toBeLessThan(28);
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

test('desktop Services menu stays open while the cursor moves into it', async ({ page }) => {
  test.skip(test.info().project.name === 'iphone', 'desktop hover menu');
  await page.goto('/');
  const services = page.getByRole('navigation', { name: 'Primary' }).getByRole('button', { name: 'Services' });
  await services.hover();
  const menu = page.getByRole('menu');
  await expect(menu).toBeVisible();
  const trigger = await services.boundingBox();
  const item = page.getByRole('menuitem', { name: 'Pet Hair Removal' });
  const target = await item.boundingBox();
  if (!trigger || !target) throw new Error('services menu geometry is missing');
  await page.mouse.move(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2);
  await page.mouse.move(target.x + 24, target.y + target.height / 2, { steps: 16 });
  await expect(menu).toBeVisible();
  await item.click();
  await expect(page).toHaveURL(/\/pet-hair-removal$/);

  await page.goto('/');
  await services.click();
  await expect(menu).toBeVisible();
  await page.mouse.move(24, 420);
  await page.waitForTimeout(400);
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toHaveCount(0);

  await services.click();
  await expect(menu).toBeVisible();
  await page.mouse.click(24, 420);
  await expect(menu).toHaveCount(0);
});
