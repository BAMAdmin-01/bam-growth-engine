import { expect, test } from '@playwright/test';

test('the before and after slider moves and switches pairs', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#results');
  await section.scrollIntoViewIfNeeded();
  await expect(page.getByRole('heading', { name: /Work from real visits/i })).toBeVisible();

  const before = section.locator('[data-ba-before]');
  const after = section.locator('[data-ba-after]');
  await expect(before).toBeVisible();
  await expect(after).toBeVisible();
  await expect
    .poll(async () => before.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect
    .poll(async () => after.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);

  const slider = section.getByRole('slider');
  await expect(slider).toHaveAttribute('aria-valuenow', '50');
  await slider.focus();
  await page.keyboard.press('ArrowRight');
  await expect(slider).toHaveAttribute('aria-valuenow', '55');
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

  await section.getByRole('button', { name: '2023 Toyota Tacoma', exact: true }).click();
  await expect(section.getByText('Driver front wide')).toBeVisible();
  await section.getByRole('button', { name: 'Next pair' }).click();
  await expect(section.getByText('Center console top-down')).toBeVisible();
  await section.getByRole('button', { name: '2018 Chevrolet Silverado', exact: true }).click();
  await section.getByRole('button', { name: '2018 Chevrolet Silverado, Driver seat' }).click();
  await expect(section.getByText('Driver seat')).toBeVisible();
  await expect(section.getByRole('link', { name: 'Book Deluxe Interior' })).toHaveAttribute(
    'href',
    '/book?service=interior-deluxe',
  );
});
