import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Magnetic } from './Magnetic';

type Variant = 'primary' | 'ghost' | 'glass';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  icon?: ReactNode;
  children: ReactNode;
}

const styles: Record<Variant, string> = {
  primary:
    'bg-crimson text-white shadow-[0_10px_40px_-10px_rgb(229_9_20/0.8)] hover:shadow-[0_14px_50px_-8px_rgb(229_9_20/1)] hover:bg-[#f01420]',
  ghost: 'text-white border border-white/15 hover:border-crimson/60 hover:bg-crimson/10',
  glass: 'glass text-white hover:bg-white/10',
};

/** Pill link with a magnetic pull, sheen sweep and orbiting border on hover. */
export function ButtonLink({ variant = 'primary', icon, children, className, ...rest }: ButtonLinkProps) {
  return (
    <Magnetic>
      <a
        {...rest}
        className={cn(
          'border-orbit group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full px-6 py-3 font-display text-sm font-medium tracking-wide transition-[background,box-shadow,border-color] duration-500',
          styles[variant],
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-[var(--ease-cinema)] group-hover:left-[120%] group-hover:opacity-100"
        />
        <span className="relative">{children}</span>
        {icon && <span className="relative transition-transform duration-500 group-hover:translate-x-1">{icon}</span>}
      </a>
    </Magnetic>
  );
}
