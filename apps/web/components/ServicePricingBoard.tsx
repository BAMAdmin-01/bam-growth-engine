'use client';

import { useLayoutEffect, useState } from 'react';
import { HomeServices } from './HomeServices';
import { PricingSelector } from './PricingSelector';
import type { PricingChoice } from '@/lib/pricing-search';
import { readPricingChoice, writePricingChoice } from '@/lib/pricing-session';
import { fullDetailingHelperText } from '@/lib/pricing-helper';

export function ServicePricingBoard({ group }: { group: 'full' | 'interior' | 'exterior' }) {
  const [choice, setChoice] = useState<PricingChoice | null>(null);

  useLayoutEffect(() => {
    setChoice(readPricingChoice());
  }, []);

  return (
    <div>
      <PricingSelector
        choice={choice}
        helperText={group === 'full' ? fullDetailingHelperText(choice) : undefined}
        onChoice={(next) => {
          setChoice(next);
          writePricingChoice(next);
        }}
      />
      <HomeServices choice={choice} lockedGroup={group} />
    </div>
  );
}
