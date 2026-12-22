import { createElement, type ReactElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/image', () => ({
  default: (props: { alt?: string; src?: string }) =>
    createElement('img', {
      alt: props.alt ?? '',
      src: typeof props.src === 'string' ? props.src : '',
    }),
}));

describe('homepage layout', () => {
  it('keeps the slider and shows the centered bands, service cards, and Why BAM columns', async () => {
    const { default: HomePage } = await import('./page');
    const html = renderToStaticMarkup(createElement(HomePage) as ReactElement);
    expect(html).toContain('REAL CARS. REAL RESULTS.');
    expect(html).toContain('Dash &amp; passenger');
    expect(html).toContain('1 of 3');
    expect(html).toContain('DETAILING THAT COMES TO YOU.');
    expect(html).toContain('Our trained tech comes to you with water, power, and');
    expect(html).toContain('See pricing');
    expect(html).toContain('href="#pricing"');
    expect(html).toContain('id="pricing"');
    expect(html).toContain('PICK YOUR VEHICLE. SEE YOUR PRICE.');
    expect(html).toContain('The balance is electronically invoiced when the job is done.');
    expect(html).toContain('Book Now');
    expect(html).not.toContain('Get Pricing &amp; Availability');
    expect(html).toContain('5-star Google reviews');
    expect(html).toContain('24-hour satisfaction guarantee');
    expect(html).toContain('certified &amp; insured');
    expect(html).not.toContain('hero-kia-telluride.webp');
    expect(html).not.toContain('Pick the vehicle');
    expect(html).not.toContain('>Year<');
    expect(html).not.toContain('side job');
    expect(html).not.toContain('packages');
    expect(html).toContain('data-trust="stats"');
    const trustStart = html.indexOf('data-trust="stats"');
    const trust = html.slice(trustStart, html.indexOf('</section>', trustStart));
    expect(trust).toContain('100+');
    expect(trust).toContain('5-star Google reviews');
    expect(trust).not.toContain('Pay by text');
    expect(trust).not.toContain('Contactless option');
    expect(trust).toContain('24hr');
    expect(trust).toContain('Guarantee');
    expect(trust).not.toContain('24-hr');
    expect(trust).not.toContain('Satisfaction guarantee');
    expect(trust).toContain('/satisfaction-guarantee');
    expect(trust).not.toContain('500+');
    expect(trust).not.toContain('no need to be home');
    expect(trust).toContain('IDA');
    expect(trust).toContain('certified &amp; insured');
    expect(trust).not.toContain('BAM Mobile Detailing LLC');
    expect(trust).not.toContain('✓');
    expect(html).toContain('Essentials Detail');
    expect(html).toContain('Deluxe Detail');
    expect(html).toContain('BAM Detail');
    expect(html).toContain('From $249');
    expect(html).toContain('From $319');
    expect(html).toContain('From $449');
    expect(html).toContain('$249–$299');
    expect(html).toContain('$319–$379');
    expect(html).toContain('$449–$599');
    expect(html).toContain('MOST POPULAR');
    expect(html).toContain('data-popular="true"');
    expect(html).not.toContain('RECOMMENDED');
    expect(html).toContain('Everything in Essentials +');
    expect(html).toContain('Everything in Deluxe +');
    expect(html).toContain(
      'Need pet hair removal, stain treatment, odor removal or additional protection? Customize your detail during booking.',
    );
    expect(html).toContain('Full Detail');
    expect(html).toContain('View full inclusions');
    expect(html).toContain('Read all on Google');
    expect(html).toContain('Know before you book');
    expect(html).toContain('Which detailing service should I book?');
    expect(html).toContain('Do I need to be home or provide anything?');
    expect(html).toContain('How long does a detail take?');
    expect(html).toContain('What areas do you serve?');
    expect(html).toContain('What happens if it rains?');
    expect(html).toContain('Is a deposit required to book?');
    expect(html).toContain('Do you remove pet hair?');
    expect(html).toContain('Pet Hair Removal is a $50 upgrade.');
    expect(html).toContain('Book Now');
    expect(html).not.toContain('Get Pricing &amp; Availability');
    expect(html).toContain('Prices shown are for cars. Standalone services start at $179.');
    expect(html).not.toContain("What if I&#x27;m not satisfied with my detail?");
    expect(html).not.toContain('How do I pay?');
    expect(html).not.toContain('Can I buy a gift card?');
    expect(html).not.toContain('Do you offer a military or first responder discount?');
    expect(html).not.toContain('ANY ADDITIONAL QUESTIONS?');
    expect(html).toContain('LEXINGTON NEIGHBORHOODS');
    expect(html).toContain('SURROUNDING COMMUNITIES');
    expect(html).toContain('Chevy Chase');
    expect(html).toContain('Check My ZIP Code');
    expect(html).toContain('/service-area');
    expect(html).not.toContain('/service-areas/lexington-ky');
    expect(html).toContain('Gtechniq 6-month ceramic sealant');
    expect(html).not.toContain('dry shampoo');
    expect(html).toContain('Cloth seats &amp; carpets shampooed');
    expect(html).toContain('Leather seats exfoliated');
    expect(html).toContain('Hand wash, with wax on the paint');
    expect(html).toContain('Door jambs cleaned');
    expect(html).toContain('Windows inside and out');
    expect(html).toContain('Machine-applied wax');
    expect(html).not.toContain('Single-step machine polish and paint enhancement');
    expect(html).toContain('Full interior steam clean &amp; cabin decontamination');
    expect(html).not.toContain('heated extraction');
    expect(html).toContain('Headliner cleaning is not included');
    expect(html).toContain('Interior Only');
    expect(html).toContain('Exterior Only');
    expect(html).toContain('Standalone services start at $179.');
    expect(html).toContain('Trained in-house and IDA-certified technicians');
    expect(html).not.toContain('data-carousel="detail-photos"');
    expect(html).toContain('data-carousel="google-reviews"');
    expect(html).toContain('bam-marquee');
    expect(html).toContain('TRUSTED BY CENTRAL KENTUCKY.');
    expect(html).toContain('Best for well-kept vehicles that need a thorough interior and exterior refresh.');
    expect(html).toContain('Best for family vehicles, stains, buildup, or vehicles that need a deeper clean.');
    expect(html).toContain(
      'Our most comprehensive service for a deeply cleaned, polished, showroom-style finish, inside and out.',
    );
    expect(html).toContain('Angelina D.');
    expect(html).toContain('Incredible, would recommend to all friends and family! Absolutely stunning detail service!');
    expect(html).toContain('Manny G.');
    expect(html).toContain('Debbie R.');
    expect(html).toContain('Wes P.');
    expect(html).not.toContain('Henry J.');
    expect(html).not.toContain('2026-12-01');
    expect(html).toContain('A CLEANER CAR. MORE TIME FOR YOU.');
    expect(html).toContain('BOOK IN MINUTES.');
    expect(html).toContain(
      'Walk out to a freshly detailed vehicle—the remaining invoice is sent via text when the job is done.',
    );
    expect(html).not.toContain('Get back to a freshly detailed vehicle without interrupting your day.');
    expect(html).not.toContain('spotless vehicle');
    expect(html).toContain('PROFESSIONAL DETAILING. WITHOUT THE GUESSWORK.');
    expect(html).toContain('Google review');
    expect(html).toContain('100+ 5-star Google reviews');
    expect(html).not.toContain('100+ Google reviews');
    expect(html).not.toContain('100+ reviews');
    expect(html).not.toContain('ghl-16-bmw-cream-interior-bam-van.webp');
    expect(html).toContain('bam-tech-blackwing-van.webp');
    expect(html).toContain('bam-hellcat-and-van.webp');
    expect(html).not.toContain('community-booth.webp');
    expect(html).not.toContain('The people at your car');
    expect(html).not.toContain('Meet the team');
    expect(html).toContain('bam-hellcat-and-van.webp');
    expect(html).toContain('bam-hellcat-widebody.webp');
    expect(html).not.toContain('camry-rear-seats.webp');
    expect(html).not.toContain('driveway-bmw-van.webp');
    expect(html).not.toContain('rav4-reflections.webp');
    expect(html).not.toContain('tacoma-front.webp');
    expect(html).not.toContain('ghl-11-tesla-white-interior-front.webp');
    expect(html).not.toContain('ghl-01-black-suv-side-profile-glossy.webp');
    expect(html).not.toContain('ghl-07-white-f250-tremor-front.webp');
    expect(html).not.toContain('ghl-09-silver-lexus-sedan-profile.webp');
    expect(html).not.toContain('ghl-14-tesla-white-interior-wide.webp');
    expect(html).not.toContain('five-star');
    expect(html).not.toContain('data-review-toast');
    expect(html).not.toContain('2026-12-01');
    const bookLinks = html.match(/href="\/book"/g) ?? [];
    expect(bookLinks.length).toBeGreaterThanOrEqual(3);
  });
});
