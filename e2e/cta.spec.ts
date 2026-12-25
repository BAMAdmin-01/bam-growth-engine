import { expect, test } from '@playwright/test';

const googleReviews =
  'https://search.google.com/local/reviews?placeid=ChIJB56UkpZFiKoR8GWke6RgKPE';

async function expectPrimary(locator: import('@playwright/test').Locator) {
  await expect(locator).toBeVisible();
  await expect(locator).toHaveCSS('background-color', 'rgb(255, 242, 18)');
  await expect(locator).toHaveCSS('color', 'rgb(32, 32, 32)');
}

test('homepage sections use the specified CTAs and keep booking state', async ({ page }) => {
  await page.goto('/');

  const hero = page.locator('[data-section="hero"]');
  await expectPrimary(hero.getByRole('link', { name: 'Book Now' }));
  await expect(hero.getByRole('link', { name: 'Book Now' })).toHaveAttribute('href', '/book');
  await expect(hero.getByRole('link', { name: 'See Pricing' })).toHaveAttribute('href', '#pricing');
  await expect(hero.getByRole('link', { name: 'See Pricing' })).toHaveText('See Pricing');

  const results = page.locator('[data-section="real_cars_real_results"]');
  await expectPrimary(results.getByRole('link', { name: 'Get Results Like These' }));
  await expect(results.getByRole('link', { name: 'Book Now' })).toHaveCount(0);
  await expect(results.getByRole('link', { name: 'Get Results Like These' })).toHaveAttribute(
    'href',
    /service=interior-deluxe/,
  );

  const pricing = page.locator('[data-section="upfront_pricing"]');
  await expect(pricing.getByRole('link', { name: 'Book Now' })).toHaveCount(3);
  await expect(pricing.locator('a[data-cta="book-service"]')).toHaveText(['Book Now', 'Book Now', 'Book Now']);

  const reviews = page.locator('[data-section="trusted_by_central_kentucky"]');
  await expectPrimary(reviews.getByRole('link', { name: 'Book Your Detail' }));
  const google = reviews.getByRole('link', { name: 'Read All Reviews on Google' });
  await expect(google).toHaveAttribute('href', googleReviews);
  await expect(google).toHaveAttribute('target', '_blank');
  await expect(google).toHaveAttribute('rel', 'noopener noreferrer');

  const steps = page.locator('[data-section="three_steps"]');
  await expectPrimary(steps.getByRole('link', { name: 'Schedule Your Detail' }));

  const why = page.locator('[data-section="professional_detailing"]');
  await expectPrimary(why.getByRole('link', { name: 'Book With Confidence' }));

  const area = page.locator('[data-section="service_area"]');
  await expectPrimary(area.getByRole('button', { name: 'Check My ZIP Code' }));
  await expect(area.getByRole('link', { name: 'View All Service Areas' })).toHaveAttribute(
    'href',
    '/service-area',
  );
  await expect(area.getByRole('link', { name: 'Check My ZIP Code' })).toHaveCount(0);

  const faq = page.locator('[data-section="faq"]');
  await expectPrimary(faq.getByRole('link', { name: 'Book Now' }));
  await expect(faq.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact-us');
  const contact = await page.request.get('/contact-us');
  expect(contact.status()).toBe(200);

  const finalCta = page.locator('[data-section="final_cta"]');
  await expectPrimary(finalCta.getByRole('link', { name: 'Book Now' }));
  await expect(finalCta.getByRole('link', { name: 'Call or Text Us' })).toHaveAttribute(
    'href',
    'tel:+18597101320',
  );

  await page.locator('#pricing-vehicle').fill('2022 BMW X5');
  await page.getByRole('option', { name: /2022 BMW X5/ }).click();
  await page.locator('#zip-code').fill('40502');
  await area.getByRole('button', { name: 'Check My ZIP Code' }).click();
  await expect(area.getByRole('status')).toContainText('free within 25 miles');
  await page.locator('[data-service="deluxe"] a[data-cta="book-service"]').click();
  await expect(page).toHaveURL(/\/book\?/);
  await expect(page).toHaveURL(/service=deluxe/);
  await expect(page).toHaveURL(/size=suv/);
  await expect(page).toHaveURL(/zip=40502/);
});

test('ZIP checker discloses each travel tier and blocks unsupported ZIPs', async ({ page }) => {
  await page.goto('/');
  const area = page.locator('[data-section="service_area"]');
  const check = async (zip: string, text: RegExp) => {
    await page.locator('#zip-code').fill(zip);
    await area.getByRole('button', { name: 'Check My ZIP Code' }).click();
    await expect(area.getByRole('status')).toContainText(text);
  };

  await check('40502', /free within 25 miles/);
  await expect(area.getByRole('link', { name: 'Continue to booking' })).toBeVisible();
  await check('40324', /free within 30 miles/);
  await check('40403', /\$35/);
  await check('40372', /\$50/);
  await check('90210', /outside instant online booking/);
  await expect(area.getByRole('link', { name: 'Continue to booking' })).toHaveCount(0);
  await expect(area.getByRole('link', { name: 'Call' })).toHaveAttribute('href', 'tel:+18597101320');
  await check('40484', /outside instant online booking/);
});

test('cta_click is recorded separately from booking_start', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-section="hero"]').getByRole('link', { name: 'Book Now' }).click();
  await expect(page).toHaveURL(/\/book/);
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const log = JSON.parse(sessionStorage.getItem('bam-analytics-log') ?? '[]') as Array<{ event: string }>;
        return log.filter((event) => event.event === 'booking_start').length;
      }),
    )
    .toBe(1);
  const log = await page.evaluate(() => JSON.parse(sessionStorage.getItem('bam-analytics-log') ?? '[]'));
  const clicks = log.filter((event: { event: string }) => event.event === 'cta_click');
  const starts = log.filter((event: { event: string }) => event.event === 'booking_start');
  expect(clicks).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        section_id: 'hero',
        cta_text: 'Book Now',
        cta_type: 'primary',
        destination: '/book',
      }),
    ]),
  );
  expect(starts).toHaveLength(1);
  expect(starts[0]).toMatchObject({
    source_section_id: 'hero',
    source_cta_text: 'Book Now',
  });
  expect(clicks.some((event: { event: string }) => event.event === 'booking_start')).toBe(false);

  await page.goto('/book');
  const again = await page.evaluate(() => JSON.parse(sessionStorage.getItem('bam-analytics-log') ?? '[]'));
  expect(again.filter((event: { event: string }) => event.event === 'booking_start')).toHaveLength(1);
});

test('Get Results Like These preselects Deluxe Interior and keeps vehicle and ZIP', async ({
  page,
}) => {
  await page.route('**/api/vehicle-models**', async (route) => {
    const make = new URL(route.request().url()).searchParams.get('make');
    const models = make === 'Ford' ? ['F-150', 'Mustang'] : [];
    await route.fulfill({ json: { models, unavailable: false } });
  });
  await page.goto('/');
  await page.getByRole('button', { name: "Don't see your vehicle? Pick the closest size." }).click();
  await page.getByRole('button', { name: 'Compact / Mid SUV' }).click();
  await page.locator('#zip-code').fill('40502');
  await page.getByRole('button', { name: 'Check My ZIP Code' }).click();
  await expect(page.locator('[data-section="service_area"]').getByRole('status')).toContainText(
    'free within 25 miles',
  );
  await page
    .locator('[data-section="real_cars_real_results"]')
    .getByRole('link', { name: 'Get Results Like These' })
    .click();
  await expect(page).toHaveURL(/service=interior-deluxe/);
  await expect(page).toHaveURL(/size=suv/);
  await expect(page).toHaveURL(/zip=40502/);
  const log = await page.evaluate(() => JSON.parse(sessionStorage.getItem('bam-analytics-log') ?? '[]'));
  expect(log).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        event: 'cta_click',
        section_id: 'real_cars_real_results',
        cta_text: 'Get Results Like These',
        cta_type: 'primary',
      }),
    ]),
  );
  await expect
    .poll(async () =>
      page.evaluate(() => {
        const events = JSON.parse(sessionStorage.getItem('bam-analytics-log') ?? '[]') as Array<{
          event: string;
          source_section_id?: string;
        }>;
        return events.find((event) => event.event === 'booking_start')?.source_section_id ?? '';
      }),
    )
    .toBe('real_cars_real_results');
  await page.getByRole('radio', { name: 'Ford', exact: true }).click();
  await page.getByRole('radio', { name: 'F-150', exact: true }).click();
  await page.getByRole('radio', { name: '2026' }).click();
  await page.getByRole('button', { name: /^Next$/ }).click();
  await page.getByRole('textbox', { name: 'Full name' }).fill('Bailey Test');
  await page.getByRole('textbox', { name: 'Mobile' }).fill('8595550100');
  await page.getByRole('textbox', { name: 'Email' }).fill('bailey@example.com');
  await page.getByRole('button', { name: /^Next$/ }).click();
  await page.getByText('Only need half the detail?').click();
  await expect(page.getByRole('button', { name: /Deluxe Interior/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: 'Next', exact: true })).toBeEnabled();
});
