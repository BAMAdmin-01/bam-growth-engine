import { expect, test } from '@playwright/test';

test('personalized certificate fields stay hidden until requested', async ({ page }) => {
  await page.goto('/gift-cards');
  await expect(page.getByRole('checkbox', { name: /Email a personalized gift certificate/ })).toBeVisible();
  await expect(
    page.getByText("We'll email a printable personalized gift certificate to you or directly to your recipient."),
  ).toBeVisible();
  await expect(page.locator('[data-certificate-fields]')).toHaveCount(0);
  await expect(page.getByLabel('Occasion')).toHaveCount(0);

  await page.getByRole('checkbox', { name: /Email a personalized gift certificate/ }).check();
  await expect(page.locator('[data-certificate-fields]')).toBeVisible();
  await expect(page.getByLabel('Occasion')).toBeVisible();
  await expect(page.getByLabel('To', { exact: true })).toBeVisible();
  await expect(page.getByLabel('From', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Personal message or special details')).toBeVisible();

  await page.getByLabel('Occasion').selectOption('Other');
  await expect(page.getByLabel('Other occasion')).toBeVisible();

  await page.getByRole('checkbox', { name: /Email a personalized gift certificate/ }).uncheck();
  await expect(page.locator('[data-certificate-fields]')).toHaveCount(0);
  await expect(page.getByLabel('Occasion')).toHaveCount(0);
});

test('a requested certificate is saved with the gift card', async ({ page }) => {
  await page.goto('/gift-cards');
  await page.getByRole('radio', { name: '$100', exact: true }).click();
  await page.getByLabel('Your name').fill('Bailey Test');
  await page.getByRole('textbox', { name: 'Your email' }).fill('bailey@example.com');
  await page.getByRole('checkbox', { name: /Email a personalized gift certificate/ }).check();
  await page.getByLabel('Occasion').selectOption('Birthday');
  await page.getByLabel('To', { exact: true }).fill('Alex');
  await page.getByLabel('From', { exact: true }).fill('Bailey');
  await page.getByLabel('Personal message or special details').fill('Happy birthday');
  await page.getByRole('button', { name: /Pay \$100/ }).click();
  await expect(page.locator('[data-certificate-summary]')).toContainText(
    'to you or directly to the recipient',
  );
  await expect(page.locator('[data-certificate-summary]')).toContainText('Birthday');
  await expect(page.locator('[data-certificate-summary]')).toContainText('To Alex');
  await expect(page.locator('[data-certificate-summary]')).toContainText('From Bailey');
  await expect(page.getByText('Gift cards never expire')).toBeVisible();
});
