import type { Metadata } from 'next';
import { publishableMode } from '@bam/integrations';
import { GiftPurchase } from '@/components/gift/Purchase';

export const metadata: Metadata = {
  title: 'Gift cards',
  description:
    'Gift cards never expire and can be used toward any detailing service. Buy one on this site. There is no bonus and no sale price.',
  robots: { index: false, follow: false },
};

export default function GiftCardsPage() {
  const mode = publishableMode(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  return (
    <main id="content" className="min-h-screen bg-cream text-ink">
      <GiftPurchase
        mode={mode === 'refused' ? 'refused' : mode}
        publishableKey={
          mode === 'test' ? (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? null) : null
        }
      />
    </main>
  );
}
