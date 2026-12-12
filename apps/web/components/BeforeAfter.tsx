'use client';

import Image from 'next/image';
import { useState } from 'react';
import type { ComparisonPair } from '@/content/photos';

export function BeforeAfter({ pairs }: { pairs: ComparisonPair[] }) {
  const [index, setIndex] = useState(0);
  const [position, setPosition] = useState(56);
  const pair = pairs[index] ?? pairs[0];
  if (!pair) return null;

  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden bg-ink">
        <Image
          src={pair.after.src}
          alt={pair.after.alt}
          width={pair.after.width}
          height={pair.after.height}
          className="absolute inset-0 h-full w-full object-cover"
          sizes="(max-width: 768px) 100vw, 960px"
        />
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
          <Image
            src={pair.before.src}
            alt={pair.before.alt}
            width={pair.before.width}
            height={pair.before.height}
            className="absolute inset-0 h-full w-full object-cover"
            sizes="(max-width: 768px) 100vw, 960px"
          />
        </div>
        <span className="pointer-events-none absolute left-3 top-3 bg-ink/80 px-2 py-1 text-xs font-semibold text-paper">
          Before
        </span>
        <span className="pointer-events-none absolute right-3 top-3 bg-paper/90 px-2 py-1 text-xs font-semibold text-ink">
          After
        </span>
        <input
          className="absolute inset-x-0 bottom-3 mx-auto w-[calc(100%-1.5rem)] accent-pine"
          type="range"
          min={8}
          max={92}
          value={position}
          aria-label={`Compare before and after: ${pair.caption}`}
          aria-valuetext={`${position}% before`}
          onChange={(event) => setPosition(Number(event.target.value))}
        />
      </div>
      <p className="sr-only">
        {pair.before.alt} {pair.after.alt}
      </p>
      <p className="mt-3 text-sm">{pair.caption}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {pairs.map((item, itemIndex) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={itemIndex === index}
            className={`min-h-11 border px-3 text-sm ${itemIndex === index ? 'border-pine bg-pine text-paper' : 'border-line bg-paper'}`}
            onClick={() => {
              setIndex(itemIndex);
              setPosition(56);
            }}
          >
            {itemIndex + 1}. {item.caption.split('.')[0]}
          </button>
        ))}
      </div>
    </div>
  );
}
