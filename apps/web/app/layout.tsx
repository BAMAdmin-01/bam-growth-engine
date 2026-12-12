import type { Metadata, Viewport } from 'next';
import { Ubuntu } from 'next/font/google';
import localFont from 'next/font/local';
import { business } from '@bam/db/catalog';
import { Analytics } from '@/components/Analytics';
import { AttributionCapture } from '@/components/AttributionCapture';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { SiteFooter, SiteHeader, StagingBanner } from '@/components/chrome';
import { isProduction, siteUrl } from '@/lib/env';
import './globals.css';

const ubuntu = Ubuntu({
  subsets: ['latin'],
  weight: ['400', '500', '700'],
  variable: '--font-ubuntu',
  display: 'swap',
});
const cyberion = localFont({
  src: '../fonts/Cyberion-Regular.ttf',
  variable: '--font-cyberion',
  display: 'swap',
  weight: '400',
});

export const viewport: Viewport = {
  themeColor: '#364E9B',
};

export const metadata: Metadata = {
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

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${ubuntu.variable} ${cyberion.variable}`}>
      <body className="font-sans antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-paper focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <StagingBanner show={!isProduction()} />
        <AnnouncementBar />
        <SiteHeader phoneDisplay={business.phoneDisplay} phoneTel={business.phoneTel} />
        <AttributionCapture />
        <Analytics
          enabled={isProduction() && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true'}
        />
        {children}
        <SiteFooter
          legalName={business.legalName}
          city={business.city}
          region={business.region}
          phoneSource={business.hours}
          email={business.email}
          phoneDisplay={business.phoneDisplay}
          phoneTel={business.phoneTel}
        />
      </body>
    </html>
  );
}
