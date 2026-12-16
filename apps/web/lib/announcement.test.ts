import { describe, expect, it } from 'vitest';
import { announcement } from '@bam/db/catalog';
import { announcementFor, announcementHidden } from './announcement';

const evergreen = {
  enabled: true,
  message: 'GIVE THE PERFECT GIFT! — SHOP GIFT CARDS →',
  href: '/gift-cards',
  startsOn: null,
  endsOn: null,
  seasonal: {
    message: 'Seasonal line',
    href: '/gift-cards',
    startsOn: '2026-12-01',
    endsOn: '2026-12-24',
  },
};

describe('gift card announcement', () => {
  it('uses the evergreen line and keeps bonuses off', () => {
    expect(announcement.enabled).toBe(true);
    expect(announcement.message).toBe('GIVE THE PERFECT GIFT! — SHOP GIFT CARDS →');
    expect(announcement.href).toBe('/gift-cards');
    expect(announcement.seasonal).toBeNull();
    expect(announcement.message).not.toMatch(/bonus|%|holiday|sale|clean car/i);
  });

  it('switches to the seasonal line only inside its dates', () => {
    const seasonal = announcementFor(evergreen, new Date('2026-12-10T18:00:00Z'), '/');
    const later = announcementFor(evergreen, new Date('2026-12-26T18:00:00Z'), '/');
    expect(seasonal?.message).toBe('Seasonal line');
    expect(later?.message).toBe('GIVE THE PERFECT GIFT! — SHOP GIFT CARDS →');
  });

  it('stays off when disabled or before the start date', () => {
    expect(announcementFor({ ...evergreen, enabled: false }, new Date('2026-06-01T16:00:00Z'), '/')).toBeNull();
    expect(
      announcementFor(
        { ...evergreen, seasonal: null, startsOn: '2026-12-20', endsOn: '2026-12-31' },
        new Date('2026-12-01T17:00:00Z'),
        '/',
      ),
    ).toBeNull();
  });

  it('stays off checkout, admin, and gift-card pages', () => {
    const now = new Date('2026-06-01T16:00:00Z');
    for (const path of ['/book', '/book/requested/abc', '/admin', '/admin/gift-cards', '/gift-cards', '/gift-cards/sent/1']) {
      expect(announcementHidden(path)).toBe(true);
      expect(announcementFor(announcement, now, path)).toBeNull();
    }
    expect(announcementFor(announcement, now, '/')).not.toBeNull();
  });
});
