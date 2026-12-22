import { expect, test } from '@playwright/test';

test('every service-area bubble opens a real page', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href^="/service-areas/"]').evaluateAll((nodes) =>
    nodes.map((node) => (node as HTMLAnchorElement).getAttribute('href') ?? ''),
  );
  expect(hrefs.length).toBeGreaterThan(15);
  expect(hrefs.length).toBeLessThan(30);
  const allAreas = await request.get('/service-area');
  expect(allAreas.status()).toBe(200);
  expect(new Set(hrefs).size).toBe(hrefs.length);
  for (const href of hrefs) {
    const response = await request.get(href);
    expect(response.status(), href).toBe(200);
  }
  await page.goto('/service-areas/lexington-ky');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(/Lexington/i);
  await expect(page.getByText(/Travel is included|based on the ZIP/).first()).toBeVisible();
  await page.goto('/satisfaction-guarantee');
  await expect(page.getByRole('heading', { level: 1, name: /Satisfaction guarantee/i })).toBeVisible();
});
