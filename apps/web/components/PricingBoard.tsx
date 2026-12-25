'use client';

import { useLayoutEffect, useState } from 'react';
import { HomeServices } from './HomeServices';
import { PricingSelector } from './PricingSelector';
import type { PricingChoice } from '@/lib/pricing-search';
import { readPricingChoice, writePricingChoice } from '@/lib/pricing-session';

export function PricingBoard() {
  const [choice, setChoice] = useState<PricingChoice | null>(null);

  useLayoutEffect(() => {
    setChoice(readPricingChoice());
  }, []);

  return (
    <div>
      <PricingSelector
        choice={choice}
        onChoice={(next) => {
          setChoice(next);
          writePricingChoice(next);
        }}
      />
      <HomeServices choice={choice} compact />
    </div>
  );
}
