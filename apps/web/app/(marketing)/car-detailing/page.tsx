import type { Metadata } from 'next';
import { FullDetailingLanding } from '@/components/FullDetailingLanding';
import { findPath } from '@/content/paths';
import { isProduction } from '@/lib/env';

const page = findPath('/car-detailing');

export const metadata: Metadata = {
  title: page?.title ?? 'Car detailing',
  description: page?.description,
  alternates: { canonical: '/car-detailing' },
  robots: page?.noindex || !isProduction() ? { index: false, follow: false } : { index: true, follow: true },
};

export default function CarDetailingPage() {
  return <FullDetailingLanding />;
}
