import type { Metadata, Viewport } from 'next';
import { Ubuntu } from 'next/font/google';
import Script from 'next/script';
import localFont from 'next/font/local';
import { business } from '@bam/db/catalog';
import { Analytics } from '@/components/Analytics';
import { ClarityRouteGuard } from '@/components/ClarityRouteGuard';
import { GoogleTagManager } from '@/components/GoogleTagManager';
import { AttributionCapture } from '@/components/AttributionCapture';
import { CtaTracker } from '@/components/CtaTracker';
import { AnnouncementBar } from '@/components/AnnouncementBar';
import { GuaranteeStrip, StickyTopStrips } from '@/components/StickyTopStrips';
import { SiteFooter, SiteHeader, StagingBanner } from '@/components/chrome';
import { NavigationClient } from '@/components/NavigationClient';
import { SiteFrame } from '@/components/SiteFrame';
import { isProduction } from '@/lib/env';
import { resolveGtm } from '@/lib/gtm';
import { rootMetadata } from '@/lib/site-metadata';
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
  viewportFit: 'cover',
};

export function generateMetadata(): Metadata {
  return rootMetadata();
}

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
        <Script id="bam-announce-dismiss" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem('bam-gift-announcement-dismissed')==='1')document.documentElement.setAttribute('data-bam-announce','off')}catch(e){}`}
        </Script>
        <NavigationClient />
        <StagingBanner show={!isProduction()} />
        <SiteFrame
          header={
            <>
              <StickyTopStrips>
                <AnnouncementBar />
                <GuaranteeStrip />
              </StickyTopStrips>
              <SiteHeader phoneDisplay={business.phoneDisplay} phoneTel={business.phoneTel} />
            </>
          }
          footer={
            <SiteFooter
              legalName={business.legalName}
              city={business.city}
              region={business.region}
              phoneSource={business.hours}
              email={business.email}
              phoneDisplay={business.phoneDisplay}
              phoneTel={business.phoneTel}
            />
          }
        >
          <AttributionCapture />
          <CtaTracker />
          <GoogleTagManager />
          <Analytics
            enabled={isProduction() && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true'}
            gtm={
              resolveGtm({
                production: process.env.PRODUCTION,
                analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED,
                containerId: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID,
              }).load
            }
          />
          <ClarityRouteGuard
            production={isProduction()}
            analyticsEnabled={process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true'}
            gtmActive={
              resolveGtm({
                production: process.env.PRODUCTION,
                analyticsEnabled: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED,
                containerId: process.env.NEXT_PUBLIC_GTM_CONTAINER_ID,
              }).load
            }
          />
          {children}
        </SiteFrame>
      </body>
    </html>
  );
}
