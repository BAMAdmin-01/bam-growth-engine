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
    expect(html).toContain('Full details from $249');
    expect(html).toContain('100+ Google reviews');
    expect(html).not.toContain('Pick the vehicle');
    expect(html).not.toContain('>Year<');
    expect(html).not.toContain('side job');
    expect(html).not.toContain('packages');
    expect(html).toContain('data-trust="plain"');
    const trustStart = html.indexOf('data-trust="plain"');
    const trust = html.slice(trustStart, html.indexOf('</p>', trustStart));
    expect(trust).toContain('Insured');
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
    expect(html).not.toContain('camry-rear-seats.webp');
    expect(html).not.toContain('driveway-bmw-van.webp');
    expect(html).not.toContain('five-star');
    expect(html).not.toContain('data-review-toast');
    const bookLinks = html.match(/href="\/book"/g) ?? [];
    expect(bookLinks.length).toBeGreaterThanOrEqual(5);
  });
});
