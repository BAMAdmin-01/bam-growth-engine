import { formatFromPrice, lowestPriceCents, services, sizeClasses } from '@bam/db/catalog';
import { publishableMode } from '@bam/integrations';
import { BookingWizard } from '@/components/booking/BookingWizard';
import { isProduction } from '@/lib/env';

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; size?: string; resume?: string }>;
}) {
  const { service, size, resume } = await searchParams;
  const mode = publishableMode(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  const bookable = services.filter((item) => item.kind === 'package' && item.bookable);
  const initial = bookable.find((item) => item.slug === service);
  const initialSize = sizeClasses.find((item) => item.id === size);
  return (
    <BookingWizard
      packages={bookable.map((item) => ({
        id: item.id,
        slug: item.slug,
        name: item.name,
        summary: item.summary,
        priceLabel: formatFromPrice(lowestPriceCents(item.prices)),
      }))}
      addons={services
        .filter((item) => item.kind === 'addon' && item.bookable)
        .map((item) => ({
          id: item.id,
          slug: item.slug,
          name: item.name,
          summary: item.summary,
          priceLabel: formatFromPrice(item.prices.car).replace('From ', ''),
        }))}
      sizes={sizeClasses}
      initialServiceId={initial?.id ?? null}
      initialSizeId={initialSize?.id ?? null}
      quotePrices={Object.fromEntries(bookable.map((item) => [item.id, item.prices]))}
      stripeMode={mode}
      publishableKey={
        mode === 'test' ? (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? null) : null
      }
      analyticsEnabled={isProduction() && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true'}
      resumeToken={resume ?? null}
    />
  );
}
