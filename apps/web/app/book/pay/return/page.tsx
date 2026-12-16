import { publishableMode } from '@bam/integrations';
import { PayReturn } from '@/components/booking/PayReturn';

export default function PayReturnPage() {
  const mode = publishableMode(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);
  return (
    <PayReturn
      publishableKey={mode === 'test' ? (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? null) : null}
    />
  );
}
