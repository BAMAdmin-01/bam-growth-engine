import { formatFromPrice, services, sizeClasses } from '@bam/db/catalog';
import { publishableMode } from '@bam/integrations';
import { Checkout } from '@/components/booking/Checkout';
import { isProduction } from '@/lib/env';

export default async function BookPage({
  searchParams,
}: {
  searchParams: Promise<{
    service?: string;
    size?: string;
    year?: string;
    make?: string;
    model?: string;
    resume?: string;
    zip?: string;
  }>;
}) {
  const { service, size, year, make, model, resume, zip } = await searchParams;
  const initialZip = zip && /^\d{5}$/.test(zip) ? zip : null;
  const mode = publishableMode(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  const bookable = services.filter((item) => item.kind === 'package' && item.bookable);
  const initial = bookable.find((item) => item.slug === service);
  const initialSize = sizeClasses.find((item) => item.id === size);
  const initialYear = year && /^\d{4}$/.test(year) ? Number(year) : null;
  const initialMake = make?.trim() || null;
  const initialModel = model?.trim() || null;
  return (
    <Checkout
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
      initialYear={initialYear}
      initialMake={initialMake}
      initialModel={initialModel}
      initialZip={initialZip}
      stripeMode={mode}
      publishableKey={
        mode === 'test' ? (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? null) : null
      }
      analyticsEnabled={isProduction() && process.env.NEXT_PUBLIC_ANALYTICS_ENABLED === 'true'}
      resumeToken={resume ?? null}
    />
  );
}
