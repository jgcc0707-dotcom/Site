import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { site } from '@/config/site';
import { cn } from '@/lib/format';
import { isOpenAt, weeklyHours } from '@/lib/hours';
import { whatsappContactUrl } from '@/modules/cart/whatsapp';

/** Selo "Aberto agora / Fechado" — só aparece quando há horários configurados. */
export function OpenBadge({ className }: { className?: string }) {
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const tick = () => setOpen(isOpenAt(new Date()));
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);
  if (open === null) return null;
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.18em]',
        open ? 'border-emerald-400/30 text-emerald-300' : 'border-cream/20 text-cream/60',
        className,
      )}
    >
      <span className={cn('h-1.5 w-1.5 rounded-full', open ? 'animate-pulse bg-emerald-400' : 'bg-cream/40')} />
      {open ? 'Aberto agora' : 'Fechado agora'}
    </span>
  );
}

export function HoursList({ compact, className }: { compact?: boolean; className?: string }) {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => {
    setToday(new Date().getDay());
  }, []);

  if (!site.openingHours.length) {
    return (
      <div className={cn('text-cream/75', className)}>
        <p className="flex gap-3">
          <Clock className="mt-1 h-4 w-4 shrink-0 text-flame" strokeWidth={1.6} />
          <span>
            Consulte nossos horários de atendimento pelo{' '}
            <a href={site.phone.href} className="text-flame underline decoration-flame/40 underline-offset-4 hover:decoration-flame">
              telefone
            </a>{' '}
            ou{' '}
            <a href={whatsappContactUrl('Olá! Qual o horário de funcionamento hoje?')} target="_blank" rel="noopener noreferrer" className="text-flame underline decoration-flame/40 underline-offset-4 hover:decoration-flame">
              WhatsApp
            </a>
            .
          </span>
        </p>
      </div>
    );
  }

  const days = weeklyHours();
  return (
    <div className={className}>
      <OpenBadge className="mb-5" />
      <dl className={cn('divide-y divide-cream/10', compact ? 'text-sm' : 'text-base')}>
        {days.map((d) => (
          <div
            key={d.day}
            className={cn('flex justify-between gap-6 py-2.5', today === d.day ? 'text-flame' : 'text-cream/75')}
          >
            <dt>
              {compact ? d.name.replace('-feira', '') : d.name}
              {today === d.day && <span className="sr-only"> (hoje)</span>}
            </dt>
            <dd className="tabular-nums">{d.ranges.length ? d.ranges.join(' · ') : 'Fechado'}</dd>
          </div>
        ))}
      </dl>
      {site.hoursNote && <p className="mt-4 text-sm text-cream/65">{site.hoursNote}</p>}
    </div>
  );
}
