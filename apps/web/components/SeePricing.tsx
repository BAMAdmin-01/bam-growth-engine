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
  label = 'See Pricing',
  className = '',
  sectionId = 'hero',
}: {
  href?: string;
  label?: string;
  className?: string;
  sectionId?: string;
}) {
  return (
    <a
      data-cta="pricing"
      data-cta-track="1"
      data-cta-section={sectionId}
      data-cta-text={label}
      data-cta-type="secondary"
      data-cta-destination="#pricing"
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
