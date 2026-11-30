import { forwardRef, useId, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/format';

const control =
  'w-full border bg-graphite/60 px-4 py-3 text-[0.95rem] text-cream placeholder:text-cream/45 transition duration-300 ease-lux focus:border-flame focus:bg-graphite focus:outline-none focus:ring-1 focus:ring-flame';

interface FieldShellProps {
  label: string;
  error?: string;
  hint?: string;
  optional?: boolean;
  className?: string;
  children: (ids: { id: string; describedBy?: string }) => ReactNode;
}

function FieldShell({ label, error, hint, optional, className, children }: FieldShellProps) {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = error ? `${id}-err` : undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 flex items-baseline justify-between text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/70">
        {label}
        {optional && <span className="text-[0.62rem] font-medium normal-case tracking-normal text-cream/60">opcional</span>}
      </label>
      {children({ id, describedBy: [hintId, errId].filter(Boolean).join(' ') || undefined })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-cream/60">
          {hint}
        </p>
      )}
      {error && (
        <p id={errId} role="alert" className="mt-1.5 text-xs font-medium text-[#f0a3ad]">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string; hint?: string; optional?: boolean; wrapperClassName?: string };

export const TextField = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, optional, wrapperClassName, className, ...rest }, ref) => (
    <FieldShell label={label} error={error} hint={hint} optional={optional} className={wrapperClassName}>
      {({ id, describedBy }) => (
        <input
          ref={ref}
          id={id}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className={cn(control, error ? 'border-[#e0707e]' : 'border-cream/15', className)}
          {...rest}
        />
      )}
    </FieldShell>
  ),
);
TextField.displayName = 'TextField';

type AreaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string; error?: string; hint?: string; optional?: boolean; wrapperClassName?: string };

export const TextArea = forwardRef<HTMLTextAreaElement, AreaProps>(
  ({ label, error, hint, optional, wrapperClassName, className, ...rest }, ref) => (
    <FieldShell label={label} error={error} hint={hint} optional={optional} className={wrapperClassName}>
      {({ id, describedBy }) => (
        <textarea
          ref={ref}
          id={id}
          aria-invalid={!!error || undefined}
          aria-describedby={describedBy}
          className={cn(control, 'min-h-[5.5rem] resize-y', error ? 'border-[#e0707e]' : 'border-cream/15', className)}
          {...rest}
        />
      )}
    </FieldShell>
  ),
);
TextArea.displayName = 'TextArea';

/** Grupo de opções em "pílulas" (radio acessível). */
export function ChoiceGroup<T extends string>({
  legend,
  value,
  onChange,
  options,
  name,
  className,
}: {
  legend: string;
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string; detail?: string }[];
  name: string;
  className?: string;
}) {
  return (
    <fieldset className={className}>
      <legend className="mb-2 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/70">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const checked = o.value === value;
          return (
            <label
              key={o.value}
              className={cn(
                'relative flex min-h-11 cursor-pointer items-center gap-2 border px-4 py-2 text-sm transition duration-300 ease-lux has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-flame',
                checked ? 'border-flame bg-flame/10 text-flame' : 'border-cream/15 text-cream/75 hover:border-cream/40',
              )}
            >
              <input
                type="radio"
                name={name}
                value={o.value}
                checked={checked}
                onChange={() => onChange(o.value)}
                className="sr-only"
              />
              <span className="font-medium">{o.label}</span>
              {o.detail && <span className="text-xs text-cream/60">{o.detail}</span>}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
