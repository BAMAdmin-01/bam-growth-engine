import type { ReactNode } from 'react';

export function Container({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto w-full max-w-5xl px-4 ${className}`}>{children}</div>;
}

export function Button({
  children,
  href,
  type = 'button',
  variant = 'primary',
  disabled,
  onClick,
  className = '',
}: {
  children: ReactNode;
  href?: string;
  type?: 'button' | 'submit';
  variant?: 'primary' | 'secondary' | 'quiet';
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  const classes =
    variant === 'primary'
      ? 'bg-pine text-paper hover:bg-pine-deep active:bg-pine-active'
      : variant === 'secondary'
        ? 'border border-ink/20 bg-paper text-ink hover:border-ink/40'
        : 'text-pine underline-offset-4 hover:underline';
  const shared = `inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2 text-center text-sm font-semibold tracking-wide transition disabled:cursor-not-allowed disabled:opacity-50 ${classes} ${className}`;
  if (href) {
    return (
      <a className={shared} href={href}>
        {children}
      </a>
    );
  }
  return (
    <button className={shared} type={type} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
