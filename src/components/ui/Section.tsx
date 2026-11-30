import type { ReactNode } from 'react';
import { cn } from '@/lib/format';
import { Reveal } from './Reveal';
import { Tricolor } from '@/components/brand/Emblem';

/** Rótulo editorial: numeral romano + filete dourado + texto em caixa alta. */
export function Eyebrow({ numeral, children, className }: { numeral?: string; children: ReactNode; className?: string }) {
  return (
    <p className={cn('flex items-center gap-4 text-eyebrow font-semibold uppercase text-flame', className)}>
      {numeral && <span className="font-display text-base italic tracking-normal text-flame/80">{numeral}</span>}
      <Tricolor className="h-[3px] w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-ink/10" />
      <span>{children}</span>
    </p>
  );
}

interface HeadingProps {
  numeral?: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
  tone?: 'dark' | 'light';
}

export function SectionHeading({ numeral, eyebrow, title, lead, align = 'left', as: Tag = 'h2', className, tone = 'dark' }: HeadingProps) {
  return (
    <Reveal className={cn(align === 'center' && 'mx-auto text-center', 'max-w-3xl', className)}>
      <Eyebrow numeral={numeral} className={cn(align === 'center' && 'justify-center', tone === 'light' && 'text-brand')}>
        {eyebrow}
      </Eyebrow>
      <Tag
        className={cn(
          'mt-6 text-balance font-display font-normal leading-[1.06] tracking-[-0.01em]',
          Tag === 'h1' ? 'text-[2.5rem] sm:text-6xl lg:text-[4.2rem]' : 'text-[2.1rem] sm:text-[2.8rem] lg:text-[3.3rem]',
          tone === 'dark' ? 'text-cream' : 'text-ink',
        )}
      >
        {title}
      </Tag>
      {lead && (
        <p
          className={cn(
            'mt-6 text-pretty text-[1.02rem] leading-relaxed sm:text-lg',
            tone === 'dark' ? 'text-cream/70' : 'text-ink/75',
            align === 'center' && 'mx-auto max-w-2xl',
          )}
        >
          {lead}
        </p>
      )}
    </Reveal>
  );
}

/** Ornamento divisor: filete — losango — filete. */
export function Ornament({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn('flex items-center justify-center gap-3 text-flame/70', className)}>
      <span className="h-px w-12 bg-current" />
      <svg width="10" height="10" viewBox="0 0 10 10" className="fill-current">
        <path d="M5 0 10 5 5 10 0 5Z" />
      </svg>
      <span className="h-px w-12 bg-current" />
    </div>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('mx-auto w-full max-w-content px-5 sm:px-8 lg:px-12', className)}>{children}</div>;
}
