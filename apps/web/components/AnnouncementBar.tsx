'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { announcement } from '@bam/db/catalog';
import { announcementFor } from '@/lib/announcement';
import { dispatchMarketingEvent, gtmIsLoaded } from '@/lib/dispatch-marketing-event';

const dismissKey = 'bam-gift-announcement-dismissed';

/** Gift-card bar above the header. Hidden on booking, admin, and gift checkout. */
export function AnnouncementBar() {
  const path = usePathname() ?? '/';
  const live = announcementFor(announcement, new Date(), path);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(dismissKey) === '1') setDismissed(true);
  }, []);

  if (!live || dismissed) return null;

  return (
    <div
      data-announcement-bar
      role="region"
      aria-label="Gift cards"
      className="border-b-4 border-[#FFF212] bg-pine text-paper"
    >
      <div className="mx-auto flex min-h-9 max-w-5xl items-center gap-1 px-2 py-0.5 sm:min-h-11 sm:py-1">
        <a
          href={live.href}
          className="min-w-0 flex-1 text-balance text-center text-[11px] font-semibold leading-tight tracking-wide text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF212] sm:text-xs"
          onClick={() => {
            if (!gtmIsLoaded()) return;
            dispatchMarketingEvent('announcement_click', { href: live.href }, { gtm: true });
          }}
        >
          {live.message}
        </a>
        <button
          type="button"
          className="grid h-9 w-9 shrink-0 place-items-center text-lg leading-none text-paper focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF212] sm:h-11 sm:w-11"
          aria-label="Dismiss announcement"
          onClick={() => {
            sessionStorage.setItem(dismissKey, '1');
            document.documentElement.setAttribute('data-bam-announce', 'off');
            setDismissed(true);
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}
