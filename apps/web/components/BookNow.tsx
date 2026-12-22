import { AppLink } from './AppLink';
import { pillClass } from './design';

export function BookNow({
  label = 'Book now',
  className = '',
  tone = 'ink',
}: {
  label?: string;
  className?: string;
  tone?: 'ink' | 'yellow';
}) {
  const toneClass =
    tone === 'yellow'
      ? 'inline-flex min-h-12 items-center justify-center rounded-full bg-[#FFF212] px-6 text-sm font-semibold text-ink'
      : pillClass;
  return (
    <AppLink data-cta="book" data-bam-client-nav="1" href="/book" className={`${toneClass} ${className}`}>
      {label}
    </AppLink>
  );
}
