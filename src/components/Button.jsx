import { forwardRef } from 'react';
import { cx } from '../utils/helpers';

const Button = forwardRef(function Button(
  { children, variant = 'primary', className = '', as = 'button', ...props },
  ref
) {
  const Tag = as;
  const base =
    'inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-cyan focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:opacity-50 disabled:cursor-not-allowed';
  const variants = {
    primary:
      'bg-accent-cyan text-ink hover:shadow-[0_0_24px_rgba(0,229,255,0.35)] hover:-translate-y-0.5',
    secondary:
      'border border-soft text-ink-text hover:border-accent-cyan hover:text-accent-cyan hover:-translate-y-0.5',
    ghost: 'text-ink-text hover:text-accent-cyan',
  };
  return (
    <Tag ref={ref} className={cx(base, variants[variant] || variants.primary, className)} {...props}>
      {children}
    </Tag>
  );
});

export default Button;
