import type { Metadata } from 'next';
import { isProduction, siteUrl } from './env';

/** Root metadata. Layout calls this so tests can read it without loading fonts. */
export function rootMetadata(): Metadata {
  return {
    metadataBase: new URL(siteUrl()),
    title: {
      default: 'BAM Mobile Detailing',
      template: '%s · BAM Mobile Detailing',
    },
    description:
      'Mobile car detailing at your home or workplace in Lexington, Kentucky. Book online. We bring water, power, and the equipment.',
    robots: isProduction()
      ? { index: true, follow: true }
      : { index: false, follow: false, nocache: true },
    openGraph: {
      title: 'BAM Mobile Detailing',
      description: 'Detailing that meets you outside. Lexington, Kentucky.',
      locale: 'en_US',
      type: 'website',
    },
  };
}
