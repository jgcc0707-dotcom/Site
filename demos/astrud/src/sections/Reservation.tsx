import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { astrud } from '../config/astrud';
import { Reveal } from '../components/Brand';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { reservationMessage, waUrl, type Reservation as R } from '../order/messages';

const empty: R = { name: '', people: '2', date: '', time: '', phone: '', notes: '' };
const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

const maskPhone = (v: string) => {
  const d = v.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d ? `(${d}` : '';
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
};

export function Reservation() {
  const [f, setF] = useState<R>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof R, string>>>({});
  const [sent, setSent] = useState<string | null>(null);
  const set = (k: keyof R, v: string) => {
    setF((x) => ({ ...x, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: typeof errors = {};
    if (f.name.trim().length < 2) err.name = 'Informe seu nome.';
    if (!f.date) err.date = 'Escolha a data.';
    else if (f.date < today()) err.date = 'Escolha uma data a partir de hoje.';
    if (!f.time) err.time = 'Escolha o horário.';
    if (f.phone.replace(/\D/g, '').length < 10) err.phone = 'Informe um telefone com DDD.';
    const n = Number(f.people);
    if (!n || n < 1 || n > 40) err.people = 'Entre 1 e 40 pessoas.';
    setErrors(err);
    if (Object.keys(err).length) {
      document.querySelector<HTMLElement>('#reservas [aria-invalid="true"]')?.focus();
      return;
    }
    setSent(waUrl(reservationMessage(f)));
  };

  const field = 'mt-1.5 w-full rounded-xl border bg-white/70 px-4 py-3 text-forest outline-none transition focus:border-tangerine focus:ring-2 focus:ring-tangerine/30';
  const label = 'text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-forest/65';
  const err = (k: keyof R) =>
    errors[k] ? (
      <span id={`err-${k}`} className="mt-1 block text-xs font-medium text-[#B81D30]">
        {errors[k]}
      </span>
    ) : null;
  const a11y = (k: keyof R) => ({ 'aria-invalid': !!errors[k] || undefined, 'aria-describedby': errors[k] ? `err-${k}` : undefined });

  return (
    <section id="reservas" className="scroll-mt-16 bg-cream-2 py-24 sm:py-32" aria-labelledby="res-title">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 sm:px-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-tangerine-deep">Reservas</p>
          <h2 id="res-title" className="mt-4 font-logo text-5xl leading-[1.02] text-forest sm:text-6xl">
            Reserve sua mesa <span className="text-tangerine-deep">ou seu evento.</span>
          </h2>
          <p className="mt-5 max-w-md text-forest/70">
            Preencha os dados e envie pelo WhatsApp. A reserva só está garantida depois da <strong className="font-semibold text-forest">confirmação do Astrud</strong>.
          </p>
          <p className="mt-6 text-sm text-forest/60">
            Prefere ligar?{' '}
            <a href={astrud.phone.href} className="font-semibold text-forest underline-offset-4 hover:underline">
              {astrud.phone.display}
            </a>
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="rounded-2xl bg-cream p-6 shadow-[0_30px_70px_-40px_rgba(11,42,30,0.6)] ring-1 ring-forest/10 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="sm:col-span-2">
                <span className={label}>Nome</span>
                <input autoComplete="name" value={f.name} onChange={(e) => set('name', e.target.value)} className={`${field} ${errors.name ? 'border-[#B81D30]' : 'border-forest/15'}`} {...a11y('name')} />
                {err('name')}
              </label>
              <label>
                <span className={label}>Pessoas</span>
                <input type="number" min={1} max={40} inputMode="numeric" value={f.people} onChange={(e) => set('people', e.target.value)} className={`${field} ${errors.people ? 'border-[#B81D30]' : 'border-forest/15'}`} {...a11y('people')} />
                {err('people')}
              </label>
              <label>
                <span className={label}>Telefone</span>
                <input type="tel" inputMode="tel" autoComplete="tel-national" placeholder="(18) 99999-9999" value={f.phone} onChange={(e) => set('phone', maskPhone(e.target.value))} className={`${field} ${errors.phone ? 'border-[#B81D30]' : 'border-forest/15'}`} {...a11y('phone')} />
                {err('phone')}
              </label>
              <label>
                <span className={label}>Data</span>
                <input type="date" min={today()} value={f.date} onChange={(e) => set('date', e.target.value)} className={`${field} ${errors.date ? 'border-[#B81D30]' : 'border-forest/15'}`} {...a11y('date')} />
                {err('date')}
              </label>
              <label>
                <span className={label}>Horário</span>
                <input type="time" value={f.time} onChange={(e) => set('time', e.target.value)} className={`${field} ${errors.time ? 'border-[#B81D30]' : 'border-forest/15'}`} {...a11y('time')} />
                {err('time')}
              </label>
              <label className="sm:col-span-2">
                <span className={label}>Observações (opcional)</span>
                <textarea rows={3} value={f.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Ex.: aniversário, Happy Wine, cadeira para bebê…" className={`${field} resize-none border-forest/15`} />
              </label>
            </div>
            <button type="submit" className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-forest text-sm font-semibold text-cream transition hover:bg-forest-light">
              <WhatsAppIcon className="h-4 w-4" /> Solicitar reserva pelo WhatsApp
            </button>
            <AnimatePresence>
              {sent && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className="mt-5 rounded-xl bg-forest/5 p-4 text-sm text-forest">
                  <p className="flex items-center gap-2 font-semibold">
                    <Check className="h-4 w-4 text-tangerine-deep" /> Mensagem pronta.
                  </p>
                  <p className="mt-1 text-forest/70">Abra o WhatsApp e toque em enviar. O Astrud responde confirmando ou sugerindo outro horário.</p>
                  <a href={sent} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex h-11 items-center gap-2 rounded-full bg-tangerine px-5 font-semibold text-forest-deep">
                    <WhatsAppIcon className="h-4 w-4" /> Abrir WhatsApp
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
