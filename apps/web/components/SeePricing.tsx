'use client';

export function focusPricingSearch() {
  const section = document.getElementById('pricing');
  section?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.setTimeout(() => {
    document.getElementById('pricing-vehicle')?.focus();
  }, 250);
}

export function SeePricing({
  href = '#pricing',
  label = 'See pricing',
  className = '',
}: {
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      data-cta="pricing"
      href={href}
      className={className}
      onClick={(event) => {
        if (href !== '#pricing') return;
        if (!document.getElementById('pricing')) return;
        event.preventDefault();
        history.replaceState(null, '', '#pricing');
        focusPricingSearch();
      }}
    >
      {label}
    </a>
  );
}
