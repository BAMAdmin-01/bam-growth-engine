import { expect, test } from '@playwright/test';

test('the before and after slider sits under the hero and switches the five areas', async ({
  page,
}) => {
  await page.goto('/');
  const hero = page.getByRole('heading', { level: 1 });
  const results = page.locator('#results');
  const how = page.getByText('How it works', { exact: true });
  await expect(hero).toBeVisible();
  await expect(results).toBeVisible();
  const heroBox = await hero.boundingBox();
  const resultsBox = await results.boundingBox();
  const howBox = await how.boundingBox();
  if (!heroBox || !resultsBox || !howBox) throw new Error('homepage sections are missing');
  expect(resultsBox.y).toBeGreaterThan(heroBox.y);
  expect(howBox.y).toBeGreaterThan(resultsBox.y);

  await expect(page.getByRole('heading', { name: /Work from real visits/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: '2018 Chevrolet Silverado', exact: true })).toHaveCount(
    0,
  );
  await expect(results.getByRole('tab')).toHaveCount(5);
  const tabs = results.getByRole('tab');
  const firstTab = await tabs.nth(0).boundingBox();
  const lastTab = await tabs.nth(4).boundingBox();
  if (!firstTab || !lastTab) throw new Error('before and after tabs are missing');
  expect(Math.abs(firstTab.y - lastTab.y)).toBeLessThan(4);
  const nextPair = results.getByRole('button', { name: 'Next pair' });
  await expect(nextPair).toHaveCSS('color', 'rgb(17, 24, 39)');
  await expect(results.getByText('Drag to compare before and after')).toBeVisible();
  await expect(results.getByRole('link', { name: 'Book Deluxe Interior' })).toHaveCount(0);

  const before = results.locator('[data-ba-before]');
  const after = results.locator('[data-ba-after]');
  await expect(before).toBeVisible();
  await expect(after).toBeVisible();
  await expect
    .poll(async () => before.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect
    .poll(async () => after.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);

  const slider = results.getByRole('slider');
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2023 Toyota Tacoma, Passenger dash & floor',
  );
  await expect(before).toHaveAttribute('src', /tacoma-passenger-dash-before/);
  await expect(after).toHaveAttribute('src', /tacoma-passenger-dash-after/);
  await expect(slider).toHaveAttribute('aria-valuenow', '67');
  await expect(slider).toHaveAttribute('aria-valuetext', '67% before');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveAttribute('aria-valuenow', '72');
  await page.keyboard.press('Home');
  await expect(slider).toHaveAttribute('aria-valuenow', '0');
  await page.keyboard.press('End');
  await expect(slider).toHaveAttribute('aria-valuenow', '100');

  await slider.evaluate((node) => {
    const rect = node.getBoundingClientRect();
    const fire = (type: string, ratio: number) => {
      node.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          clientX: rect.left + rect.width * ratio,
          clientY: rect.top + rect.height / 2,
          pointerId: 1,
          pointerType: 'mouse',
          buttons: type === 'pointerup' ? 0 : 1,
        }),
      );
    };
    fire('pointerdown', 0.4);
    fire('pointermove', 0.75);
    fire('pointerup', 0.75);
  });
  const dragged = Number(await slider.getAttribute('aria-valuenow'));
  expect(dragged).toBeGreaterThan(60);

  await results.getByRole('tab', { name: 'Center console' }).click();
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2023 Toyota Tacoma, Center console',
  );
  await expect(slider).toHaveAttribute('aria-valuenow', '67');
  await results.getByRole('button', { name: 'Next pair' }).click();
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2018 Chevrolet Silverado, Driver seat',
  );
  await expect(slider).toHaveAttribute('aria-valuenow', '67');
  await results.getByRole('tab', { name: 'Rear seats' }).click();
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2023 Toyota Tacoma, Rear seats & floor',
  );
  await expect(before).toHaveAttribute('src', /tacoma-rear-seats-before/);
  await expect(after).toHaveAttribute('src', /tacoma-rear-seats-after/);
  await results.getByRole('tab', { name: 'Dash & passenger' }).click();
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2023 Toyota Tacoma, Passenger dash & floor',
  );
  await expect(before).toHaveAttribute('src', /tacoma-passenger-dash-before/);
  await expect(after).toHaveAttribute('src', /tacoma-passenger-dash-after/);
  await expect(results.getByRole('tab', { name: 'Door panel' })).toHaveCount(0);
});

test('desktop mouse drag moves the before and after split', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const results = page.locator('#results');
  const slider = results.getByRole('slider');
  await slider.scrollIntoViewIfNeeded();
  await expect(slider).toHaveAttribute('aria-valuenow', '67');
  await expect(slider).toHaveCSS('cursor', 'ew-resize');
  await expect(results.locator('[data-ba-before]')).toHaveJSProperty('draggable', false);
  await expect(results.locator('[data-ba-after]')).toHaveJSProperty('draggable', false);

  const box = await slider.boundingBox();
  if (!box) throw new Error('before and after slider is missing');
  const y = box.y + box.height / 2;

  await page.mouse.move(box.x + box.width * 0.67, y);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.25, y, { steps: 10 });
  await page.mouse.up();
  const frameDrag = Number(await slider.getAttribute('aria-valuenow'));
  expect(frameDrag).toBeGreaterThanOrEqual(22);
  expect(frameDrag).toBeLessThanOrEqual(28);

  const handle = results.locator('[data-ba-handle]');
  const handleBox = await handle.boundingBox();
  if (!handleBox) throw new Error('before and after handle is missing');
  await page.mouse.move(handleBox.x + handleBox.width / 2, handleBox.y + handleBox.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.85, y, { steps: 10 });
  await page.mouse.up();
  const handleDrag = Number(await slider.getAttribute('aria-valuenow'));
  expect(handleDrag).toBeGreaterThanOrEqual(82);
  expect(handleDrag).toBeLessThanOrEqual(88);

  await results.getByRole('button', { name: 'Next pair' }).click();
  await expect(slider).toHaveAttribute('aria-valuenow', '67');
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2018 Chevrolet Silverado, Driver floor & pedals',
  );
});
