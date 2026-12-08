import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My booking',
  robots: { index: false, follow: false },
};

export default function MyBookingLayout({ children }: { children: React.ReactNode }) {
  return children;
}
