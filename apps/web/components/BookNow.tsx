import { pillClass } from './design';

export function BookNow({
  label = 'Book now',
  className = '',
}: {
  label?: string;
  className?: string;
}) {
  return (
    <a data-cta="book" href="/book" className={`${pillClass} ${className}`}>
      {label}
    </a>
  );
}
