import { formatFromPrice, lowestPriceCents, services, sizeClasses } from '@bam/db/catalog';
import { publishableMode } from '@bam/integrations';
import { BookingWizard } from '@/components/booking/BookingWizard';

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const mode = publishableMode(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  const initial = services.find((item) => item.slug === service && item.kind === 'package');
  return (
    <BookingWizard
      packages={services
        .filter((item) => item.kind === 'package' && item.bookable)
        .map((item) => ({
          id: item.id,
          name: item.name,
          summary: item.summary,
          priceLabel: formatFromPrice(lowestPriceCents(item.prices)),
        }))}
      addons={services
        .filter((item) => item.kind === 'addon' && item.bookable)
        .map((item) => ({
          id: item.id,
          name: item.name,
          summary: item.summary,
          priceLabel: formatFromPrice(item.prices.car).replace('From ', ''),
        }))}
      sizes={sizeClasses}
      initialServiceId={initial?.id ?? null}
      stripeMode={mode}
      publishableKey={
        mode === 'test' ? (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? null) : null
      }
    />
  );
}
