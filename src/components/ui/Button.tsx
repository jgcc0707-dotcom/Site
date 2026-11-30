import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/format';

type Variant = 'primary' | 'outline' | 'ghost' | 'green';
type Size = 'md' | 'lg' | 'sm';

const base =
  'group relative inline-flex select-none items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap font-sans font-semibold uppercase tracking-[0.2em] transition-[color,background-color,border-color,transform,box-shadow] duration-300 ease-lux focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45';

const variants: Record<Variant, string> = {
  primary:
    'bg-brand text-cream ring-1 ring-inset ring-cream/15 hover:bg-brand-bright shadow-[0_12px_32px_-12px_rgba(158,27,43,0.85)] hover:shadow-[0_18px_44px_-14px_rgba(184,36,58,0.9)]',
  green: 'bg-basil text-cream ring-1 ring-inset ring-cream/15 hover:bg-basil-light shadow-[0_12px_32px_-12px_rgba(31,74,51,0.9)]',
  outline: 'border border-cream/35 text-cream hover:border-flame hover:text-flame backdrop-blur-sm',
  ghost: 'text-cream/80 hover:text-flame',
};

const sizes: Record<Size, string> = {
  sm: 'h-10 px-4 text-[0.66rem]',
  md: 'h-12 px-6 text-[0.7rem]',
  lg: 'h-14 px-8 text-[0.74rem]',
};

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', className?: string) =>
  cn(base, variants[variant], sizes[size], className);

/** Brilho que atravessa o botão no hover. */
const Sheen = () => (
  <span
    aria-hidden
    className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-lux group-hover:translate-x-[400%]"
  />
);

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', className, children, type = 'button', ...rest }, ref) => (
    <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...rest}>
      {variant !== 'ghost' && <Sheen />}
      {children}
    </button>
  ),
);
Button.displayName = 'Button';

export function ButtonLink({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: LinkProps & { variant?: Variant; size?: Size }) {
  return (
    <Link className={buttonClass(variant, size, className)} {...rest}>
      {variant !== 'ghost' && <Sheen />}
      {children}
    </Link>
  );
}

export function ButtonAnchor({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { variant?: Variant; size?: Size }) {
  return (
    <a className={buttonClass(variant, size, className)} {...rest}>
      {variant !== 'ghost' && <Sheen />}
      {children}
    </a>
  );
}
