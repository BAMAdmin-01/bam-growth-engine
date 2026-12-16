import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Staff',
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main id="content" className="mx-auto max-w-xl px-4 py-12">
      <h1 className="font-serif text-4xl">Staff tools are not on yet</h1>
      <p className="mt-4 leading-relaxed">
        Catalog editing waits until Bailey sends the price sheet. This page does not change prices,
        bookings, or any outside system.{' '}
        <a className="font-semibold text-pine underline" href="/admin/gift-cards">
          Gift card ledger
        </a>
      </p>
    </main>
  );
}
