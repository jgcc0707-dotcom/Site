import { ImagePlus, Loader2, Trash2 } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { brl, parseMoney } from '../lib/format';
import { asset } from '../lib/image';

export function Toggle({ checked, onChange, label, id }: { checked: boolean; onChange: (v: boolean) => void; label: string; id?: string }) {
  return (
    <label htmlFor={id} className="inline-flex cursor-pointer items-center gap-2.5 text-[0.9rem]">
      <input id={id} type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span aria-hidden className={`relative h-6 w-10 rounded-full transition peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand ${checked ? 'bg-ok' : 'bg-line'}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition ${checked ? 'left-[18px]' : 'left-0.5'}`} />
      </span>
      {label}
    </label>
  );
}

/** Campo de dinheiro: aceita "45,90"; vazio = null. */
export function MoneyInput({ id, value, onChange, placeholder = '0,00', invalid }: { id: string; value: number | null; onChange: (v: number | null) => void; placeholder?: string; invalid?: boolean }) {
  const fmt = (v: number | null) => (v == null ? '' : v.toFixed(2).replace('.', ','));
  const [text, setText] = useState(fmt(value));
  useEffect(() => setText(fmt(value)), [value]);
  return (
    <div className="relative">
      <span aria-hidden className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[0.85rem] text-ink-3">R$</span>
      <input
        id={id}
        inputMode="decimal"
        value={text}
        placeholder={placeholder}
        aria-invalid={invalid}
        onChange={(e) => setText(e.target.value)}
        onBlur={() => {
          const v = text.trim() ? parseMoney(text) : null;
          onChange(v != null && v >= 0 ? Math.round(v * 100) / 100 : null);
          setText(fmt(v != null && v >= 0 ? v : null));
        }}
        className={`input pl-9 ${invalid ? 'border-brand' : ''}`}
      />
    </div>
  );
}

export function ImageInput({ value, onChange, upload, label = 'Foto' }: { value: string | null; onChange: (v: string | null) => void; upload: (f: File) => Promise<string | null>; label?: string }) {
  const [busy, setBusy] = useState(false);
  return (
    <div>
      <p className="label">{label}</p>
      <div className="mt-1 flex items-center gap-3">
        <span className="grid h-20 w-20 shrink-0 place-items-center overflow-hidden rounded-xl border border-line bg-paper text-ink-3">
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : value ? <img src={asset(value)} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-5 w-5" />}
        </span>
        <div className="flex flex-col gap-2">
          <label className="btn-ghost h-9 cursor-pointer px-3 text-[0.85rem]">
            {value ? 'Trocar foto' : 'Enviar foto'}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f) return;
                setBusy(true);
                const url = await upload(f);
                setBusy(false);
                if (url) onChange(url);
              }}
            />
          </label>
          {value && (
            <button type="button" onClick={() => onChange(null)} className="inline-flex items-center gap-1 text-[0.8rem] text-ink-3 hover:text-brand">
              <Trash2 className="h-3.5 w-3.5" /> Remover
            </button>
          )}
        </div>
      </div>
      <p className="mt-1 text-[0.72rem] text-ink-3">JPG, PNG ou WebP. A foto é otimizada automaticamente.</p>
    </div>
  );
}

export function Section({ title, desc, action, children }: { title: string; desc?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="mb-8">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-serif text-[1.9rem] leading-none">{title}</h2>
          {desc && <p className="mt-1 max-w-2xl text-[0.85rem] text-ink-3">{desc}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export const money = (v: number | null | undefined) => (v == null ? '—' : brl(v));

/** Cria id legível a partir do nome (único na lista). */
export function makeId(name: string, taken: string[]) {
  const base = name.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'item';
  let id = base;
  let n = 2;
  while (taken.includes(id)) id = `${base}-${n++}`;
  return id;
}

export function Badge({ on, children }: { on: boolean; children: ReactNode }) {
  return <span className={`inline-flex rounded-full px-2 py-0.5 text-[0.72rem] font-medium ${on ? 'bg-[#E3F3EA] text-ok' : 'bg-paper-2 text-ink-3'}`}>{children}</span>;
}
