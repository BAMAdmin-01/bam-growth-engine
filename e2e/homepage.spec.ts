import { expect, test } from '@playwright/test';

test('the homepage shows the new layout, carousel, and booking links', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: /Detailing that comes to you/i })).toBeVisible();
  await expect(
    page.getByText(
      "Book online in minutes. Our trained tech comes to you with water, power, and equipment—you don't even need to be home.",
    ),
  ).toBeVisible();
  await expect(page.locator('[data-section="hero"]').getByRole('link', { name: 'Book Now' })).toHaveAttribute(
    'href',
    '/book',
  );
  const heroPricing = page.locator('[data-section="hero"] a[data-cta="pricing"]');
  await expect(heroPricing).toHaveAttribute('href', '#pricing');
  await heroPricing.click();
  await expect(page.locator('#pricing-vehicle')).toBeFocused();
  await expect(page.getByRole('heading', { name: /Pick your vehicle/i })).toBeVisible();
  await expect(
    page.locator('[data-section="hero"] img[src*="bam-hero-van-driveway"]').filter({ visible: true }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /Real cars. Real results/i })).toBeVisible();
  await expect(page.locator('#results').getByText('1 of 3')).toBeVisible();
  await expect(page.getByLabel('Year, make, and model')).toHaveCount(1);
  await expect(page.getByRole('tab', { name: 'Full detailing' })).toHaveCount(0);
  await expect(page.getByText(/side job/i)).toHaveCount(0);

  const trust = page.locator('[data-trust="stats"]');
  await expect(trust.getByText('100+')).toBeVisible();
  await expect(trust.getByText('5-star Google reviews')).toBeVisible();
  await expect(trust.getByText('Pay by text')).toHaveCount(0);
  await expect(trust.getByText('Contactless option')).toHaveCount(0);
  await expect(trust.locator('li')).toHaveCount(3);
  const trustItems = trust.locator('li');
  const firstTrust = await trustItems.nth(0).boundingBox();
  const lastTrust = await trustItems.nth(2).boundingBox();
  if (!firstTrust || !lastTrust) throw new Error('hero trust badges are missing');
  expect(Math.abs(firstTrust.y - lastTrust.y)).toBeLessThan(4);
  await expect(trust.getByText('24hr')).toBeVisible();
  await expect(trust.getByRole('link', { name: /Guarantee/i })).toHaveAttribute(
    'href',
    '/satisfaction-guarantee',
  );
  await expect(trust.getByText('500+')).toHaveCount(0);
  await expect(page.getByRole('tab', { name: 'Full Detail' })).toBeVisible();
  await expect(trust.getByText('IDA', { exact: true })).toBeVisible();
  await expect(trust.getByText('certified & insured')).toBeVisible();
  await expect(trust.getByText('BAM Mobile Detailing LLC')).toHaveCount(0);
  await expect(trust.getByText('✓')).toHaveCount(0);
  await expect(trust.locator('.rounded-full')).toHaveCount(0);

  const resultsBook = page.locator('#results').locator('xpath=following::a[@data-cta="book"][1]');
  await expect(resultsBook).toHaveAttribute('href', /\/book\?service=interior-deluxe/);

  await expect(page.locator('[data-service="essentials"]').getByText('$249', { exact: true })).toBeVisible();
  await expect(page.getByText('From $249')).toHaveCount(0);
  await expect(page.getByText('by vehicle size')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Essentials Detail' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Deluxe Detail' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'BAM Detail' })).toBeVisible();
  const essentials = page.locator('[data-service="essentials"]');
  await expect(essentials.getByRole('button', { name: 'See everything included' })).toBeVisible();
  for (const inclusion of [
    'Hand wash, with wax on the paint',
    'Wheels and tires cleaned',
    'Dash, panels, and console cleaned',
    'Interior vacuum',
  ]) {
    await expect(essentials.getByRole('listitem').filter({ hasText: inclusion })).toBeVisible();
  }
  await expect(essentials.getByRole('listitem').filter({ hasText: 'Tires dressed' })).toBeHidden();
  await expect(essentials.getByRole('listitem').filter({ hasText: 'Door jambs cleaned' })).toBeHidden();
  await essentials.getByRole('button', { name: 'See everything included' }).click();
  for (const inclusion of [
    'Tires dressed',
    'Air blowout of cup holders and crevices',
    'Dash, panels, and console cleaned',
    'Windows inside and out',
    'Door jambs cleaned',
  ]) {
    await expect(essentials.getByRole('listitem').filter({ hasText: inclusion })).toBeVisible();
  }
  await essentials.getByRole('button', { name: 'Hide full inclusions' }).click();
  const deluxe = page.locator('[data-service="deluxe"]');
  await expect(deluxe.getByText('MOST POPULAR')).toBeVisible();
  await expect(deluxe.getByText('$319', { exact: true })).toBeVisible();
  await expect(deluxe.getByText('3.5 hr')).toBeVisible();
  await expect(page.locator('[data-service="essentials"]').getByText('3 hr', { exact: true })).toBeVisible();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Gtechniq 6-month ceramic sealant' })).toBeVisible();
  await expect(deluxe.getByText(/dry shampoo/i)).toHaveCount(0);
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Cloth seats & carpets shampooed' })).toBeVisible();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Leather seats exfoliated' })).toBeVisible();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Dash, panels, and console cleaned, with UV protectant' })).toBeVisible();
  await expect(deluxe.getByRole('listitem').filter({ hasText: /^Hand wash$/ })).toHaveCount(0);
  await expect(page.getByText(/heated extraction/i)).toHaveCount(0);
  await deluxe.getByRole('button', { name: 'View full inclusions' }).click();
  await expect(deluxe.getByRole('listitem').filter({ hasText: 'Hand wash' })).toBeVisible();
  await deluxe.getByRole('button', { name: 'Hide full inclusions' }).click();
  await expect(page.locator('[data-service="bam-detail"]').getByText('$449', { exact: true })).toBeVisible();
  await expect(page.locator('[data-service="bam-detail"]').getByText('5 hr', { exact: true })).toBeVisible();
  await expect(page.getByText('Hand wash, with wax on the paint')).toBeVisible();
  await expect(page.getByText('Everything in Essentials +')).toBeVisible();
  await expect(page.getByText('Everything in Deluxe +')).toBeVisible();
  const bamDetail = page.locator('[data-service="bam-detail"]');
  await expect(bamDetail.getByRole('listitem').filter({ hasText: 'Machine-applied wax' })).toBeVisible();
  await expect(bamDetail.getByRole('listitem').filter({ hasText: 'Full interior steam clean & cabin decontamination' })).toBeVisible();
  await expect(bamDetail.getByRole('listitem').filter({ hasText: 'Cloth seats & carpets shampooed & steam cleaned' })).toBeVisible();
  await expect(bamDetail.getByRole('listitem').filter({ hasText: /^Hand wash$/ })).toHaveCount(0);
  await expect(page.getByText('Single-step machine polish and paint enhancement')).toHaveCount(0);
  await expect(
    page.getByText(
      'Need pet hair removal, stain treatment, odor removal or additional protection? Customize your detail during booking.',
    ),
  ).toBeVisible();
  await expect(page.locator('#services a[data-cta="pricing"]')).toHaveCount(0);
  await page.locator('#pricing-vehicle').fill('2022 BMW X5');
  await page.getByRole('option', { name: /2022 BMW X5/ }).click();
  await expect(deluxe.getByText('$339')).toBeVisible();
  await expect(deluxe.getByText('for your 2022 BMW X5')).toBeVisible();
  await expect(page.locator('[data-service="essentials"]').getByText('$269')).toBeVisible();
  await expect(page.locator('[data-service="bam-detail"]').getByText('$499')).toBeVisible();
  await expect(page.locator('[data-service="deluxe"] a[data-cta="book-service"]')).toHaveAttribute(
    'href',
    '/book?service=deluxe&size=suv&year=2022&make=BMW&model=X5',
  );
  await page.getByRole('tab', { name: 'Interior Only' }).click();
  await expect(page.getByRole('heading', { name: 'Essentials Interior' })).toBeVisible();
  await expect(
    page.getByText('Best for well-kept vehicles that need a thorough interior refresh.'),
  ).toBeVisible();
  await expect(
    page.getByText('Best for family vehicles, stains, buildup, or vehicles that need a deeper interior clean.'),
  ).toBeVisible();
  await expect(page.locator('[data-service="interior"]').getByText('for your 2022 BMW X5')).toBeVisible();
  const essentialsInterior = page.locator('[data-service="interior"]');
  await expect(essentialsInterior.getByRole('button', { name: 'See everything included' })).toBeVisible();
  for (const inclusion of [
    'Interior vacuum',
    'Air blowout of cup holders and crevices',
    'Dash, panels, and console cleaned',
    'Interior windows cleaned',
  ]) {
    await expect(essentialsInterior.getByRole('listitem').filter({ hasText: inclusion })).toBeVisible();
  }
  await expect(essentialsInterior.getByRole('listitem').filter({ hasText: 'Door jambs cleaned' })).toBeHidden();
  await essentialsInterior.getByRole('button', { name: 'See everything included' }).click();
  await expect(essentialsInterior.getByRole('listitem').filter({ hasText: 'Door jambs cleaned' })).toBeVisible();
  await essentialsInterior.getByRole('button', { name: 'Hide full inclusions' }).click();
  const deluxeInterior = page.locator('[data-service="interior-deluxe"]');
  await expect(deluxeInterior.getByRole('button', { name: 'View full inclusions' })).toBeVisible();
  await expect(deluxeInterior.getByRole('listitem').filter({ hasText: 'Dash, panels, and console cleaned, with UV protectant' })).toBeVisible();
  await expect(deluxeInterior.getByRole('listitem').filter({ hasText: 'Cloth seats & carpets shampooed' })).toBeVisible();
  await expect(deluxeInterior.getByRole('listitem').filter({ hasText: 'Leather seats exfoliated' })).toBeVisible();
  await expect(deluxeInterior.getByRole('listitem').filter({ hasText: /^Interior vacuum$/ })).toHaveCount(0);
  await page.getByRole('tab', { name: 'Exterior Only' }).click();
  const bamExterior = page.locator('[data-service="bam-exterior"]');
  await expect(bamExterior.getByRole('listitem').filter({ hasText: 'Gtechniq 6-month ceramic sealant' })).toBeVisible();
  await expect(bamExterior.getByRole('listitem').filter({ hasText: 'Single-step machine polish and paint enhancement' })).toBeVisible();
  await expect(bamExterior.getByRole('listitem').filter({ hasText: 'Exterior windows cleaned' })).toHaveCount(0);
  await bamExterior.getByRole('button', { name: 'View full inclusions' }).click();
  await expect(bamExterior.getByRole('listitem').filter({ hasText: 'Exterior windows cleaned' })).toBeVisible();
  await page.getByRole('tab', { name: 'Full Detail' }).click();
  await expect(deluxe.getByText('for your 2022 BMW X5')).toBeVisible();
  await page.getByRole('button', { name: 'Clear' }).click();
  await page.getByRole('button', { name: /Pick the closest size/ }).click();
  await expect(page.getByRole('button', { name: 'Car', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Compact / Mid SUV' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Large / XL SUV' })).toBeVisible();
  await page.getByRole('button', { name: 'Large / XL SUV' }).click();
  await expect(deluxe.getByText('$359')).toBeVisible();
  await expect(deluxe.getByText('for a Large / XL SUV')).toBeVisible();
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(deluxe.getByText('$319', { exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: /Three steps/i })).toBeVisible();
  await expect(
    page.getByText('Walk out to a freshly detailed vehicle—the remaining invoice is sent via text when the job is done.'),
  ).toBeVisible();
  await expect(page.locator('[data-carousel="detail-photos"]')).toHaveCount(0);
  await expect(page.locator('[data-section="professional_detailing"] img[src*="bam-mat-wash-table"]')).toHaveCount(1);
  await expect(page.locator('[data-section="professional_detailing"] img[src*="bam-van-rear-setup"]')).toHaveCount(1);
  await expect(page.locator('[data-section="professional_detailing"] img[src*="bam-hellcat-widebody"]')).toHaveCount(1);
  await expect(page.locator('[data-section="hero"] img[src*="bam-hero-van-driveway"]:visible')).toHaveCount(1);

  await expect(
    page.getByRole('heading', { name: /Trained in-house and IDA-certified technicians/i }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /We bring water, power, and equipment/i })).toBeVisible();
  await expect(page.getByRole('heading', { name: '24-hour satisfaction guarantee' })).toBeVisible();

  await expect(page.getByText('Prices shown are for cars. Standalone services start at $179.')).toBeVisible();
  await page.getByRole('button', { name: "Don't see your vehicle? Pick the closest size." }).click();
  await page.getByRole('button', { name: 'Compact / Mid SUV' }).click();
  await expect(page.getByText('Prices shown are for SUVs. Standalone services start at $199.')).toBeVisible();
  await page.getByRole('button', { name: 'Truck', exact: true }).click();
  await expect(page.getByText('Prices shown are for trucks. Standalone services start at $199.')).toBeVisible();
  await page.getByRole('button', { name: 'Minivan' }).click();
  await expect(page.getByText('Prices shown are for minivans. Standalone services start at $249.')).toBeVisible();
  await page.mouse.move(0, 0);
  const faqQuestions = [
    'Which detailing service should I book?',
    'Do I need to be home or provide anything?',
    'How long does a detail take?',
    'What areas do you serve?',
    'What happens if it rains?',
    'Is a deposit required to book?',
    'Do you remove pet hair?',
  ];
  for (const question of faqQuestions) {
    await expect(page.getByText(question, { exact: true })).toBeVisible();
  }
  await expect(page.getByText("What if I'm not satisfied with my detail?")).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Book Now' }).first()).toHaveAttribute(
    'href',
    '/book',
  );

  await expect(page.getByRole('heading', { name: /Trusted by Central Kentucky/i })).toBeVisible();
  await expect(page.locator('[data-section="trusted_by_central_kentucky"]').getByText('5.0 · 100+ 5-star Google reviews')).toBeVisible();
  await expect(page.locator('[data-section="trusted_by_central_kentucky"]').getByRole('link', { name: 'Read All Reviews on Google', exact: true })).toHaveAttribute(
    'href',
    'https://search.google.com/local/reviews?placeid=ChIJB56UkpZFiKoR8GWke6RgKPE',
  );
  const reviews = page.locator('[data-section="trusted_by_central_kentucky"]');
  const carousel = reviews.locator('[data-carousel="google-reviews"]');
  await expect(carousel).toBeVisible();
  await expect(reviews.getByText('Angelina D.').first()).toBeVisible();
  const track = carousel.locator('.bam-marquee');
  const start = await track.evaluate((node) => getComputedStyle(node).transform);
  await expect
    .poll(async () => track.evaluate((node) => getComputedStyle(node).transform))
    .not.toBe(start);
  await carousel.hover();
  await expect(track).toHaveAttribute('data-paused', 'true');
  await expect(track).toHaveCSS('animation-play-state', 'paused');
  await expect(page.getByText('Best for well-kept vehicles that need a thorough interior and exterior refresh.')).toBeVisible();
  await expect(page.getByText('Best for family vehicles, stains, buildup, or vehicles that need a deeper clean.')).toBeVisible();
  await expect(
    page.getByText(
      'Our most comprehensive service for a deeply cleaned, polished, showroom-style finish, inside and out.',
    ),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: /Any additional questions/i })).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Check My ZIP Code' })).toBeVisible();
  await page.locator('#zip-code').fill('40502');
  await page.getByRole('button', { name: 'Check My ZIP Code' }).click();
  await expect(page.getByRole('status')).toContainText('free within 25 miles');
  await expect(page.getByRole('heading', { name: /A cleaner car/i })).toBeVisible();
  await expect(page.locator('[data-review-toast]')).toHaveCount(0);
});
