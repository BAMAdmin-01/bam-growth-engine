import type { Metadata } from 'next';
import Image from 'next/image';
import { publishableMode } from '@bam/integrations';
import { GiftPurchase } from '@/components/gift/Purchase';
import { escaladePhoto } from '@/content/photos';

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
      <div className="mx-auto max-w-3xl px-4 pt-8">
        <Image
          src={escaladePhoto.src}
          alt={escaladePhoto.alt}
          width={escaladePhoto.width}
          height={escaladePhoto.height}
          className="h-52 w-full rounded-3xl object-cover"
          sizes="(max-width: 768px) 100vw, 720px"
        />
      </div>
      <GiftPurchase
        mode={mode === 'refused' ? 'refused' : mode}
        publishableKey={
          mode === 'test' ? (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? null) : null
        }
      />
    </main>
  );
}
