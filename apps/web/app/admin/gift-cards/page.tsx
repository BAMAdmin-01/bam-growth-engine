import { getGiftLedger } from '@bam/booking-core';
import { GiftAdjust } from '@/components/gift/Adjust';

export const metadata = {
  title: 'Gift cards',
  robots: { index: false, follow: false },
};

function dollars(cents: number): string {
  return cents % 100 === 0 ? `$${cents / 100}` : `$${(cents / 100).toFixed(2)}`;
}

export default function AdminGiftCardsPage() {
  const cards = getGiftLedger().listCards();
  return (
    <main id="content" className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="font-serif text-4xl">Gift cards</h1>
      <p className="mt-3 text-sm">
        Codes stay hashed. This list shows the last four characters, the balance, and the ledger.
        Nothing here writes to Urable.
      </p>
      <ul className="mt-6 grid gap-4">
        {cards.length === 0 ? <li>No gift cards have been issued on this preview.</li> : null}
        {cards.map((card) => (
          <li key={card.id} className="rounded-3xl border border-line bg-paper p-4">
            <p className="font-semibold">
              ••••{card.codeLast4} · {card.status} · {dollars(card.remainingCents)} left of{' '}
              {dollars(card.originalCents)}
            </p>
            <p className="mt-1 text-sm">
              {card.buyerName} · {card.buyerEmail}
            </p>
            <ul className="mt-2 text-sm">
              {getGiftLedger()
                .ledgerFor(card.id)
                .map((row) => (
                  <li key={row.id}>
                    {row.entryType} {dollars(Math.abs(row.amountCents))}
                    {row.reason ? ` · ${row.reason}` : ''}
                  </li>
                ))}
            </ul>
            <GiftAdjust cardId={card.id} />
          </li>
        ))}
      </ul>
    </main>
  );
}
