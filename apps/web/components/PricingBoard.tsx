'use client';

import { useState } from 'react';
import { HomeServices } from './HomeServices';
import { PricingSelector } from './PricingSelector';
import type { PricingChoice } from '@/lib/pricing-search';

export function PricingBoard() {
  const [choice, setChoice] = useState<PricingChoice | null>(null);
  return (
    <div>
      <PricingSelector choice={choice} onChoice={setChoice} />
      <HomeServices choice={choice} />
    </div>
  );
}
