import Link from 'next/link';
import type { ComponentProps } from 'react';

/** Internal route link. Next.js client navigation keeps the visit jump-free. */
export function AppLink(props: ComponentProps<typeof Link>) {
  return <Link {...props} />;
}
