import { Minus, Plus } from 'lucide-react';
import { cn } from '@/lib/format';

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 50,
  label,
  size = 'md',
}: {
  value: number;
  onChange: (n: number) => void;
  min?: number;
  max?: number;
  label: string;
  size?: 'sm' | 'md';
}) {
  const btn = cn(
    'grid place-items-center text-cream/80 transition hover:bg-flame/10 hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-flame active:scale-90 disabled:opacity-30 disabled:hover:bg-transparent',
    size === 'sm' ? 'h-9 w-9' : 'h-11 w-11',
  );
  return (
    <div role="group" aria-label={label} className="inline-flex items-center border border-cream/15">
      <button
        type="button"
        className={btn}
        onClick={() => onChange(value - 1)}
        disabled={value <= min}
        aria-label={value - 1 < 1 ? 'Remover' : 'Diminuir quantidade'}
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <output aria-live="polite" className={cn('text-center font-semibold tabular-nums', size === 'sm' ? 'w-8 text-sm' : 'w-10')}>
        {value}
      </output>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Aumentar quantidade">
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
