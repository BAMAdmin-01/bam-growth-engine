export const primaryCtaClass =
  'inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-6 text-sm font-semibold text-ink';

const secondaryLightClass =
  'inline-flex min-h-12 items-center justify-center rounded-full border border-pine bg-transparent px-6 text-sm font-semibold text-pine';

const secondaryDarkClass =
  'inline-flex min-h-12 items-center justify-center rounded-full border border-paper bg-transparent px-6 text-sm font-semibold text-paper';

export function ctaClass(kind: 'primary' | 'secondary', tone: 'light' | 'dark' = 'light'): string {
  if (kind === 'primary') return primaryCtaClass;
  return tone === 'dark' ? secondaryDarkClass : secondaryLightClass;
}
