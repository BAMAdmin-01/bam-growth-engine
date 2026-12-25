'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';

/** The booking flow has its own header. The marketing chrome stays on the rest of the site. */
export function SiteFrame({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const path = usePathname();
  const booking = path === '/book';
  return (
    <>
      {booking ? null : header}
      {children}
      {booking ? null : footer}
    </>
  );
}
