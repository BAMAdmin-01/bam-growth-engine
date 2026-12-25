import { expect, test } from '@playwright/test';

test('the before and after slider sits under the hero and switches the five areas', async ({
  page,
}) => {
  await page.goto('/');
  const hero = page.getByRole('heading', { level: 1 });
  const results = page.locator('#results');
  const how = page.getByRole('heading', { name: /Three steps/i });
  await expect(hero).toBeVisible();
  await expect(results).toBeVisible();
  const heroBox = await hero.boundingBox();
  const resultsBox = await results.boundingBox();
  const howBox = await how.boundingBox();
  if (!heroBox || !resultsBox || !howBox) throw new Error('homepage sections are missing');
  expect(resultsBox.y).toBeGreaterThan(heroBox.y);
  expect(howBox.y).toBeGreaterThan(resultsBox.y);

  await expect(page.getByRole('heading', { name: /Real cars. Real results/i })).toBeVisible();
  await expect(page.getByRole('button', { name: 'All', exact: true })).toHaveCount(0);
  await expect(page.getByRole('button', { name: '2018 Chevrolet Silverado', exact: true })).toHaveCount(
    0,
  );
  await expect(results.getByRole('tab')).toHaveCount(0);
  await expect(results.getByText('1 of 3')).toBeVisible();
  const nextPair = results.getByRole('button', { name: 'Next pair' });
  await expect(nextPair).toHaveCSS('color', 'rgb(17, 24, 39)');
  await expect(results.getByText('Drag to compare')).toBeVisible();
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

  await results.getByRole('button', { name: 'Next pair' }).click();
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2023 Toyota Tacoma, Rear seats & floor',
  );
  await expect(slider).toHaveAttribute('aria-valuenow', '67');
  await expect(before).toHaveAttribute('src', /tacoma-rear-seats-before/);
  await results.getByRole('button', { name: 'Next pair' }).click();
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2018 Chevrolet Silverado, Driver seat',
  );
  await expect(slider).toHaveAttribute('aria-valuenow', '67');
  await results.getByRole('button', { name: 'Previous pair' }).click();
  await expect(slider).toHaveAttribute(
    'aria-label',
    'Compare before and after: 2023 Toyota Tacoma, Rear seats & floor',
  );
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
    'Compare before and after: 2023 Toyota Tacoma, Rear seats & floor',
  );
});

test('a vertical touch on the photo leaves the divider still and a horizontal touch moves it', async ({
  page,
}) => {
  await page.goto('/');
  const slider = page.locator('#results').getByRole('slider');
  await slider.scrollIntoViewIfNeeded();
  await expect(slider).toHaveCSS('touch-action', 'pan-y');
  await expect(slider).toHaveAttribute('aria-valuenow', '67');

  await slider.evaluate((node) => {
    const rect = node.getBoundingClientRect();
    const fire = (type: string, x: number, y: number) => {
      node.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          clientX: x,
          clientY: y,
          pointerId: 7,
          pointerType: 'touch',
          buttons: type === 'pointerup' || type === 'pointercancel' ? 0 : 1,
        }),
      );
    };
    const x = rect.left + rect.width * 0.4;
    const y = rect.top + rect.height * 0.35;
    fire('pointerdown', x, y);
    fire('pointermove', x + 2, y + 36);
    fire('pointerup', x + 2, y + 36);
  });
  await expect(slider).toHaveAttribute('aria-valuenow', '67');

  await slider.evaluate((node) => {
    const rect = node.getBoundingClientRect();
    const fire = (type: string, x: number, y: number) => {
      node.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          clientX: x,
          clientY: y,
          pointerId: 8,
          pointerType: 'touch',
          buttons: type === 'pointerup' ? 0 : 1,
        }),
      );
    };
    const y = rect.top + rect.height * 0.35;
    fire('pointerdown', rect.left + rect.width * 0.4, y);
    fire('pointermove', rect.left + rect.width * 0.55, y + 2);
    fire('pointerup', rect.left + rect.width * 0.55, y + 2);
  });
  const moved = Number(await slider.getAttribute('aria-valuenow'));
  expect(moved).toBeGreaterThan(50);
  expect(moved).toBeLessThan(60);
});
