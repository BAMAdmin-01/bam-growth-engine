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
  it('keeps the slider, drops the vehicle selector, and adds the new sections', async () => {
    const { default: HomePage } = await import('./page');
    const html = renderToStaticMarkup(createElement(HomePage) as ReactElement);
    expect(html).toContain('Work from real visits');
    expect(html).toContain('Floor &amp; pedals');
    expect(html).toContain('Dash &amp; passenger');
    expect(html).not.toContain('Pick the vehicle');
    expect(html).not.toContain('>Year<');
    expect(html).not.toContain('side job');
    expect(html).not.toContain('packages');
    expect(html).toContain('data-trust="plain"');
    const trustStart = html.indexOf('data-trust="plain"');
    const trust = html.slice(trustStart, html.indexOf('</p>', trustStart));
    expect(trust).toContain('Insured');
    expect(trust).toContain('100+ Google reviews');
    expect(trust).not.toContain('BAM Mobile Detailing LLC');
    expect(trust).not.toContain('✓');
    expect(html).toContain('data-carousel="detail-photos"');
    expect(html).not.toContain('camry-rear-seats.webp');
    expect(html).not.toContain('driveway-bmw-van.webp');
    expect(html).not.toContain('van-rear-equipment.webp');
    expect(html).not.toContain('community-booth.webp');
    expect(html).toContain('rav4-reflections.webp');
    expect(html).toContain('Full details');
    expect(html).toContain('Interior only');
    expect(html).toContain('Exterior only');
    expect(html).toContain('Starting price');
    expect(html).toContain('Trained technicians');
    expect(html).toContain('<details');
    expect(html).toContain('100+ Google reviews');
    expect(html).not.toContain('five-star');
    const bookLinks = html.match(/href="\/book"/g) ?? [];
    expect(bookLinks.length).toBeGreaterThanOrEqual(5);
  });
});
