'use client';

import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { applyClarityRoute, createClaritySession, type ClaritySession } from '@/lib/clarity';
import { getAnalyticsStorage } from '@/lib/gtm';

const session: ClaritySession = createClaritySession();

declare global {
  interface Window {
    clarity?: (command: string, value?: boolean) => void;
  }
}

/**
 * Watches the route. clarity_ready is pushed only for an eligible public page
 * when production analytics and consent are on. Moving from that page into
 * /book reloads the document so a Clarity instance cannot keep recording.
 */
export function ClarityRouteGuard({
  production,
  analyticsEnabled,
  gtmActive,
}: {
  production: boolean;
  analyticsEnabled: boolean;
  gtmActive: boolean;
}) {
  const pathname = usePathname();
  useEffect(() => {
    const run = () => {
      const search = window.location.search.replace(/^\?/, '');
      const path = search ? `${pathname}?${search}` : pathname;
      applyClarityRoute({
        production,
        analyticsEnabled,
        gtmActive,
        analyticsStorage: getAnalyticsStorage(),
        path,
        session,
        push: (event) => {
          const layer = window.dataLayer ?? [];
          window.dataLayer = layer;
          layer.push(event);
        },
        stop: () => {
          window.clarity?.('consent', false);
          window.clarity?.('stop');
        },
        hardNavigate: (url) => {
          window.location.assign(url);
        },
      });
    };
    run();
    window.addEventListener('bam-consent', run);
    return () => window.removeEventListener('bam-consent', run);
  }, [pathname, production, analyticsEnabled, gtmActive]);
  return null;
}
