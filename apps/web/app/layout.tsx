import type { Metadata } from 'next';
import { Fraunces, Outfit } from 'next/font/google';
import { business } from '@bam/db/catalog';
import { AttributionCapture } from '@/components/AttributionCapture';
import { SiteFooter, SiteHeader, StagingBanner } from '@/components/chrome';
import { isProduction, siteUrl } from '@/lib/env';
import './globals.css';

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: 'BAM Mobile Detailing',
    template: '%s · BAM Mobile Detailing',
  },
  description:
    'BAM Mobile Detailing comes to driveways around Lexington, Kentucky. This staging site is still being filled in.',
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${outfit.variable} ${fraunces.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <StagingBanner show={!isProduction()} />
        <SiteHeader phoneDisplay={business.phoneDisplay} phoneTel={business.phoneTel} />
        <AttributionCapture />
        {children}
        <SiteFooter
          legalName={business.legalName}
          city={business.city}
          region={business.region}
          phoneSource={business.phoneSource}
          phoneDisplay={business.phoneDisplay}
          phoneTel={business.phoneTel}
        />
      </body>
    </html>
  );
}
