import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { cn } from '@/lib/format';

type Variant = 'primary' | 'outline' | 'ghost' | 'wine';
type Size = 'md' | 'lg' | 'sm';

const base =
  'group relative inline-flex select-none items-center justify-center gap-2.5 overflow-hidden whitespace-nowrap font-sans font-semibold uppercase tracking-[0.2em] transition-[color,background-color,border-color,transform,box-shadow] duration-300 ease-lux focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-ink active:scale-[0.97] disabled:pointer-events-none disabled:opacity-45';

const variants: Record<Variant, string> = {
  primary:
    'bg-gold text-ink hover:bg-gold-soft shadow-[0_10px_30px_-12px_rgba(198,163,106,0.6)] hover:shadow-[0_16px_40px_-14px_rgba(198,163,106,0.75)]',
  wine: 'bg-wine text-cream hover:bg-wine-bright shadow-[0_10px_30px_-12px_rgba(121,31,43,0.8)]',
  outline: 'border border-cream/35 text-cream hover:border-gold hover:text-gold backdrop-blur-sm',
  ghost: 'text-cream/80 hover:text-gold',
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
