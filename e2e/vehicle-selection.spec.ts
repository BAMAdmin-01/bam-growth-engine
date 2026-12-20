import { existsSync, mkdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

function shot(name: string): string | null {
  if (!existsSync('/opt/cursor/artifacts')) return null;
  mkdirSync('/opt/cursor/artifacts/checkout', { recursive: true });
  return `/opt/cursor/artifacts/checkout/${name}`;
}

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
  await page.getByRole('radio', { name: 'Ford', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Search all makes' })).toHaveValue('Ford');
  await page.getByRole('radio', { name: 'F-150', exact: true }).click();
  await expect(page.getByRole('combobox', { name: 'Search models' })).toHaveValue('F-150');
  await page.getByRole('radio', { name: '2026' }).click();
  await expect(page.getByText('Priced as Truck')).toBeVisible();
  if (test.info().project.name === 'iphone') {
    const bubbles = shot('bubbles-mobile.png');
    if (bubbles) await page.screenshot({ path: bubbles, fullPage: true });
  }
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
  await page.getByRole('radio', { name: 'Ford', exact: true }).click();
  await page.getByRole('radio', { name: 'Transit', exact: true }).click();
  await page.getByRole('radio', { name: '2026' }).click();
  await expect(page.getByText('Vans are quoted, not booked online.')).toBeVisible();
  await expect(page.getByText('Priced as')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Request a quote/ })).toBeVisible();
  await expect(page.getByText('$1.00')).toHaveCount(0);
});

test('a day tile selects that day’s arrival times', async ({ page }) => {
  await page.route('**/api/booking-drafts', async (route) => {
    if (route.request().method() !== 'POST') {
      await route.continue();
      return;
    }
    await route.fulfill({ json: { resumeToken: 'draft', resumePath: '/book?resume=draft' } });
  });
  await page.goto('/book');
  await expect(page.getByText('We bring water, power & equipment').first()).toBeVisible();
  const project = test.info().project.name === 'iphone' ? 'mobile' : 'desktop';
  const save = async (name: string) => {
    const path = shot(`${name}-${project}.png`);
    if (path) await page.screenshot({ path, fullPage: true });
  };
  await save('step-vehicle');
  await page.getByRole('radio', { name: 'Ford', exact: true }).click();
  await page.getByRole('radio', { name: 'F-150', exact: true }).click();
  await page.getByRole('radio', { name: '2026' }).click();
  await expect(page.getByText('Priced as Truck')).toBeVisible();
  await save('step-vehicle-filled');
  if (test.info().project.name === 'iphone') {
    const step = shot('step-1-after-mobile.png');
    if (step) await page.screenshot({ path: step, fullPage: true });
  }
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Bailey Test');
  await page.getByRole('textbox', { name: 'Mobile' }).fill('8595550100');
  await page.getByRole('textbox', { name: 'Email' }).fill('bailey@example.com');
  await save('step-contact');
  if (test.info().project.name === 'iphone') {
    const step = shot('step-2-after-mobile.png');
    if (step) await page.screenshot({ path: step, fullPage: true });
  }
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await expect(page.getByText('Only need half the detail?')).toBeVisible();
  await expect(page.getByText('Most popular')).toBeVisible();
  await save('step-service');
  if (test.info().project.name === 'iphone') {
    const step = shot('step-3-after-mobile.png');
    if (step) await page.screenshot({ path: step, fullPage: true });
  }
  await page.getByText('Only need half the detail?').click();
  await page.getByRole('button', { name: /Essentials Interior/ }).click();
  await page.getByRole('button', { name: /Essentials Detail/ }).click();
  await page.getByRole('button', { name: /Continue with Essentials Detail/ }).click();
  await save('step-addons');
  if (test.info().project.name === 'iphone') {
    const step = shot('step-4-after-mobile.png');
    if (step) await page.screenshot({ path: step, fullPage: true });
  }
  await expect(page.getByRole('button', { name: /Ceramic Sealant/ })).toBeVisible();
  await expect(page.getByText("It's Wrecked")).toHaveCount(0);
  await expect(page.getByRole('button', { name: /Hot Mess/ })).toContainText('$40');
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await page.getByRole('textbox', { name: 'Street address' }).fill('100 East Main Street');
  await page.getByRole('textbox', { name: 'City' }).fill('Lexington');
  await page.getByRole('textbox', { name: 'ZIP code' }).fill('40502');
  await expect(page.getByText('No travel fee')).toBeVisible();
  await save('step-address');
  if (test.info().project.name === 'iphone') {
    const step = shot('step-5-after-mobile.png');
    if (step) await page.screenshot({ path: step, fullPage: true });
  }
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await save('step-time');
  await expect(page.getByRole('radio', { name: /7:30 am|11:00 am/ }).first()).toBeVisible();
  await expect(page.getByText('Estimated finish')).toHaveCount(0);
  await expect(page.getByText(/Arrive \d/)).toHaveCount(0);
  await expect(
    page.getByText("Arrival times may vary slightly. We'll arrive as close to your selected time as possible."),
  ).toBeVisible();
  const daysGroup = page.getByRole('radiogroup', { name: 'Days' });
  await expect(daysGroup.getByText('MON', { exact: true })).toBeVisible();
  await expect(daysGroup.getByText('SUN', { exact: true })).toBeVisible();
  await page.getByRole('tab', { name: 'Month' }).click();
  await expect(page.getByText('THU', { exact: true }).first()).toBeVisible();
  await page.getByRole('tab', { name: 'Day' }).click();
  await expect(page.getByText(/^(MON|TUE|WED|THU|FRI|SAT|SUN)$/).first()).toBeVisible();
  await page.getByRole('tab', { name: 'Week' }).click();
  if (test.info().project.name === 'iphone') {
    const step = shot('step-6-after-mobile.png');
    if (step) await page.screenshot({ path: step, fullPage: true });
  }
  await expect(page.getByRole('button', { name: 'Previous week' })).toBeDisabled();
  const days = page.getByRole('radiogroup', { name: 'Days' });
  const enabledDays = days.getByRole('radio').and(page.locator(':enabled'));
  for (let step = 0; step < 4 && (await enabledDays.count()) === 0; step += 1) {
    await page.getByRole('button', { name: 'Next week' }).click();
  }
  const day = enabledDays.filter({ hasNotText: /SAT|SUN/ }).first();
  await day.click();
  await expect(day).toHaveAttribute('aria-checked', 'true');
  const times = page.getByRole('radiogroup', { name: 'Arrival time' });
  await expect(times.getByRole('radio').and(page.locator(':enabled')).first()).toBeVisible();
  const afternoon = times.getByRole('radio', { name: /2:30 pm|3:00 pm/ });
  await expect(afternoon).toBeVisible();
  await expect(afternoon).toBeDisabled();
  await save('step-time-days');
  const slot = test.info().project.name === 'iphone' ? 0 : 1;
  await page
    .getByRole('radio', { name: /7:30 am|11:00 am/ })
    .nth(slot)
    .click();
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await expect(page.getByRole('heading', { name: /Lock in your detail/i })).toBeVisible();
  await expect(page.getByText("We're holding your slot", { exact: true })).toBeVisible();
  await expect(page.getByText(/^\d:\d\d$/)).toBeVisible();
  await save('step-pay');
  if (test.info().project.name === 'iphone') {
    const after = shot('pay-after-mobile.png');
    const step = shot('step-7-after-mobile.png');
    if (after) await page.screenshot({ path: after, fullPage: true });
    if (step) await page.screenshot({ path: step, fullPage: true });
  }
});

test('a gift card is issued on this site and can be entered at pay', async ({ page }) => {
  await page.goto('/gift-cards');
  await page.getByRole('radio', { name: '$100', exact: true }).click();
  await page.getByLabel('Your name').fill('Bailey Test');
  await page.getByRole('textbox', { name: 'Your email' }).fill('bailey@example.com');
  if (test.info().project.name === 'iphone') {
    const purchase = shot('gift-purchase-mobile.png');
    if (purchase) await page.screenshot({ path: purchase, fullPage: true });
  }
  await page.getByRole('button', { name: /Pay \$100/ }).click();
  await expect(page.getByText(/BAM-[A-Z2-9]{4}-[A-Z2-9]{4}/)).toBeVisible();
  const code = (await page.locator('p.font-mono').textContent()) ?? '';
  if (test.info().project.name === 'iphone') {
    const preview = shot('gift-email-preview-mobile.png');
    if (preview) await page.screenshot({ path: preview, fullPage: true });
  }
  await page.route('**/api/booking-drafts', (route) => {
    if (route.request().method() !== 'POST') return route.continue();
    return route.fulfill({ json: { resumeToken: 'draft', resumePath: '/book?resume=draft' } });
  });
  await page.goto('/book');
  await page.getByRole('radio', { name: 'Ford', exact: true }).click();
  await page.getByRole('radio', { name: 'F-150', exact: true }).click();
  await page.getByRole('radio', { name: '2026' }).click();
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Bailey Test');
  await page.getByRole('textbox', { name: 'Mobile' }).fill('8595550100');
  await page.getByRole('textbox', { name: 'Email' }).fill('bailey@example.com');
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await page.getByRole('button', { name: /Continue with/ }).click();
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await page.getByRole('textbox', { name: 'Street address' }).fill('100 East Main Street');
  await page.getByRole('textbox', { name: 'City' }).fill('Lexington');
  await page.getByRole('textbox', { name: 'ZIP code' }).fill('40502');
  await page.getByText('No travel fee').waitFor();
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  await page
    .getByRole('radio', { name: /7:30 am|11:00 am/, disabled: false })
    .first()
    .click();
  await page.getByRole('button', { name: /^Continue →$/ }).click();
  if (await page.getByText('That arrival window was just taken. Please pick another one.').isVisible()) {
    await page
      .getByRole('radio', { name: /7:30 am|11:00 am/, disabled: false })
      .nth(1)
      .click();
    await page.getByRole('button', { name: /^Continue →$/ }).click();
  }
  await page.getByRole('button', { name: 'Have a gift card?' }).click();
  await page.getByRole('textbox', { name: 'Gift card code' }).fill(code.trim());
  await page.getByRole('button', { name: 'Apply gift card' }).click();
  await expect(page.getByText(/Remaining card balance/)).toHaveCount(1);
  if (test.info().project.name === 'iphone') {
    const redeem = shot('gift-redeem-mobile.png');
    if (redeem) await page.screenshot({ path: redeem, fullPage: true });
  }
});
