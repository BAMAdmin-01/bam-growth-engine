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
    expect(html).toContain('Work from real visits');
    expect(html).toContain('Floor &amp; pedals');
    expect(html).toContain('Dash &amp; passenger');
    expect(html).toContain('DETAILING THAT COMES TO YOU.');
    expect(html).toContain('Our trained tech comes to you with water, power, and');
    expect(html).toContain('See pricing');
    expect(html).toContain('href="#services"');
    expect(html).toContain('Google reviews');
    expect(html).toContain('cars detailed');
    expect(html).toContain('satisfaction guarantee');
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
    expect(trust).toContain('Google reviews');
    expect(trust).toContain('500+');
    expect(trust).toContain('cars detailed');
    expect(trust).toContain('24-hr');
    expect(trust).toContain('satisfaction guarantee');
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
    expect(html).toContain('Only need half the detail?');
    expect(html).toContain('Interior only');
    expect(html).toContain('Exterior only');
    expect(html).toContain('From $179');
    expect(html).toContain('From $199');
    expect(html).toContain('From $399');
    expect(html).toContain('Trained in-house and IDA-certified technicians');
    expect(html).toContain('data-carousel="detail-photos"');
    expect(html).toContain('ghl-16-bmw-cream-interior-bam-van.webp');
    expect(html).not.toContain('bam-tech-blackwing-van.webp');
    expect(html).toContain('bam-blackwing-hellcat-pair.webp');
    expect(html).toContain('community-booth.webp');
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
    const bookLinks = html.match(/href="\/book"/g) ?? [];
    expect(bookLinks.length).toBeGreaterThanOrEqual(5);
  });
});
