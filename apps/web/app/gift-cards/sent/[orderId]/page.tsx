import { notFound } from 'next/navigation';
import { getGiftLedger } from '@bam/booking-core';

export const metadata = {
  title: 'Gift card',
  robots: { index: false, follow: false },
};

function dollars(cents: number): string {
  return cents % 100 === 0 ? `$${cents / 100}` : `$${(cents / 100).toFixed(2)}`;
}

export default async function GiftPreviewPage({
  params,
}: {
  params: Promise<{ orderId: string }>;
}) {
  const { orderId } = await params;
  const card = getGiftLedger().preview(orderId);
  if (!card) notFound();
  return (
    <main id="content" className="min-h-screen bg-cream px-4 py-10 text-ink">
      <article className="mx-auto max-w-xl rounded-3xl bg-pine p-6 text-paper">
        <p className="text-xs font-semibold tracking-wide">BAM MOBILE DETAILING</p>
        <h1 className="mt-3 font-serif text-4xl leading-none">A detail, on us</h1>
        <p className="mt-4 text-3xl font-semibold text-[#FFF212]">{dollars(card.amountCents)}</p>
        <p className="mt-4 font-mono text-2xl tracking-wide">{card.code}</p>
        <p className="mt-4 text-sm">To {card.recipientName}</p>
        {card.message ? <p className="mt-2 text-sm">{card.message}</p> : null}
        {card.certificate.wantsPersonalizedCertificate ? (
          <div className="mt-4 text-sm" data-certificate-summary="">
            <p>
              A printable personalized gift certificate will be emailed to you or directly to the
              recipient.
            </p>
            <p className="mt-1">Occasion: {card.certificate.occasion}</p>
            {card.certificate.to ? <p className="mt-1">To {card.certificate.to}</p> : null}
            {card.certificate.from ? <p className="mt-1">From {card.certificate.from}</p> : null}
            {card.certificate.details ? <p className="mt-1">{card.certificate.details}</p> : null}
          </div>
        ) : null}
        <p className="mt-4 text-sm">Gift cards never expire. Use this code when you book.</p>
        {card.deliverOn ? <p className="mt-2 text-sm">Deliver on {card.deliverOn}</p> : null}
      </article>
      <p className="mx-auto mt-4 max-w-xl text-sm">
        Email sending is off on this preview. This page is the gift card that would have been sent
        to {card.recipientEmail}.
      </p>
    </main>
  );
}
