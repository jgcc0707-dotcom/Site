import { AnimatePresence, motion } from 'framer-motion';
import { Check, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { brasita, brl, img, wa } from '../data/brasita';
import { photoFor, type Drink, type Pizza } from '../data/menu';

export interface Line { key: string; label: string; detail: string; unit: number; qty: number; note?: string }
type Pick = { kind: 'pizza'; item: Pizza; category: string } | { kind: 'drink'; item: Drink };

interface Ctx {
  lines: Line[];
  count: number;
  total: number;
  pick: (p: Pick) => void;
  openCart: () => void;
}
const C = createContext<Ctx | null>(null);
export const useOrder = () => useContext(C)!;
const KEY = 'brasita:pedido:v1';

/* ---------- modal genérico acessível ---------- */
function Modal({ open, onClose, label, children, side }: { open: boolean; onClose: () => void; label: string; children: ReactNode; side?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    setTimeout(() => ref.current?.querySelector<HTMLElement>('button,input,select,textarea,a')?.focus(), 50);
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', k);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', k);
      prev?.focus();
    };
  }, [open, onClose]);
  return (
    <AnimatePresence>
      {open && (
        <div className={`fixed inset-0 z-[80] flex ${side ? 'justify-end' : 'items-end justify-center sm:items-center sm:p-6'}`}>
          <motion.div className="absolute inset-0 bg-ink/75 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={side ? { x: '100%' } : { y: 60, opacity: 0 }}
            animate={side ? { x: 0 } : { y: 0, opacity: 1 }}
            exit={side ? { x: '100%' } : { y: 40, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.2, 0.8, 0.2, 1] }}
            className={`relative flex flex-col bg-paper text-ink shadow-2xl ${side ? 'h-full w-full max-w-md' : 'max-h-[92dvh] w-full max-w-2xl overflow-hidden rounded-t-2xl sm:rounded-lg'}`}
          >
            <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-paper/90 shadow ring-1 ring-ink/10 hover:bg-mustard">
              <X className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function PickBody({ p, onAdd }: { p: Pick; onAdd: (l: Omit<Line, 'key'>) => void }) {
  const sizes =
    p.kind === 'pizza'
      ? ([p.item.broto != null && ['Broto', p.item.broto], p.item.grande != null && ['Grande', p.item.grande]].filter(Boolean) as [string, number][])
      : [];
  const [size, setSize] = useState(sizes[1]?.[0] ?? sizes[0]?.[0] ?? '');
  const [opt, setOpt] = useState(p.kind === 'drink' ? p.item.options[0] ?? '' : '');
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const unit = p.kind === 'drink' ? p.item.price : sizes.find((s) => s[0] === size)?.[1] ?? 0;
  const photo = p.kind === 'pizza' ? photoFor[p.item.name] : undefined;
  const noPrice = p.kind === 'pizza' && sizes.length === 0;

  return (
    <div className="overflow-y-auto">
      {photo && <img src={img(photo)} alt={p.item.name} className="aspect-[16/9] w-full object-cover" />}
      <div className="p-6 sm:p-8">
        {p.kind === 'pizza' && <p className="text-xs font-bold uppercase tracking-[0.25em] text-wine">{p.category} · nº {p.item.n}</p>}
        <h3 className="mt-2 pr-12 font-display text-4xl uppercase leading-none">{p.item.name}</h3>
        {p.item.desc && <p className="mt-3 text-ink/70">{p.item.desc}</p>}

        {sizes.length > 0 && (
          <fieldset className="mt-6">
            <legend className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">Tamanho</legend>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {sizes.map(([s, v]) => (
                <label key={s} className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 px-4 py-3 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-mustard ${size === s ? 'border-wine bg-wine/5' : 'border-ink/10 hover:border-ink/30'}`}>
                  <input type="radio" name="size" className="sr-only" checked={size === s} onChange={() => setSize(s)} />
                  <span className="font-bold">{s}</span>
                  <span className="flex items-center gap-2 font-semibold tabular-nums">
                    {brl(v)} {size === s && <Check className="h-4 w-4 text-wine" />}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}
        {p.kind === 'drink' && p.item.options.length > 0 && (
          <label className="mt-6 block">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">Opção</span>
            <select value={opt} onChange={(e) => setOpt(e.target.value)} className="mt-2 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 font-semibold outline-none focus:border-wine">
              {p.item.options.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        )}
        {noPrice ? (
          <p className="mt-6 rounded-2xl bg-mustard/20 p-4 text-sm">Preço não informado no cardápio — consulte pelo WhatsApp.</p>
        ) : (
          <>
            {p.kind === 'pizza' && (
              <label className="mt-5 block">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">Observação (opcional)</span>
                <input value={note} maxLength={120} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: sem cebola" className="mt-2 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 outline-none focus:border-wine" />
              </label>
            )}
            <div className="mt-7 flex items-center gap-3">
              <div role="group" aria-label="Quantidade" className="inline-flex items-center rounded-full border-2 border-ink/10 bg-white">
                <button type="button" aria-label="Diminuir" disabled={qty < 2} onClick={() => setQty(qty - 1)} className="grid h-12 w-12 place-items-center disabled:opacity-30">
                  <Minus className="h-4 w-4" />
                </button>
                <output className="w-6 text-center font-bold tabular-nums">{qty}</output>
                <button type="button" aria-label="Aumentar" onClick={() => setQty(Math.min(20, qty + 1))} className="grid h-12 w-12 place-items-center">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() =>
                  onAdd({
                    label: p.kind === 'pizza' ? `Pizza ${p.item.name} (${p.item.n})` : p.item.name,
                    detail: p.kind === 'pizza' ? size : opt,
                    unit,
                    qty,
                    note: note.trim() || undefined,
                  })
                }
                className="inline-flex h-12 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap bg-wine px-4 font-bold text-paper transition hover:bg-wine-red"
              >
                <ShoppingBag className="h-4 w-4 shrink-0" /> Adicionar · {brl(unit * qty)}
              </button>
            </div>
          </>
        )}
        {noPrice && (
          <a href={wa(`Olá, Brasita! Qual o valor da pizza ${p.item.name}?`)} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex h-12 items-center bg-wine px-6 font-bold text-paper">
            Perguntar no WhatsApp
          </a>
        )}
      </div>
    </div>
  );
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '[]');
    } catch {
      return [];
    }
  });
  const [picking, setPicking] = useState<Pick | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [mode, setMode] = useState<'entrega' | 'retirada'>('entrega');
  const [name, setName] = useState('');
  const [addr, setAddr] = useState('');
  const [notes, setNotes] = useState('');
  const [err, setErr] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* sem armazenamento */
    }
  }, [lines]);

  const total = lines.reduce((t, l) => t + l.unit * l.qty, 0);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const value = useMemo(() => ({ lines, count, total, pick: setPicking, openCart: () => setCartOpen(true) }), [lines, count, total]);

  const add = (l: Omit<Line, 'key'>) => {
    const key = `${l.label}|${l.detail}|${l.note ?? ''}`;
    setLines((ls) => (ls.some((x) => x.key === key) ? ls.map((x) => (x.key === key ? { ...x, qty: x.qty + l.qty } : x)) : [...ls, { ...l, key }]));
    setPicking(null);
    setToast(`${l.qty}× ${l.label} adicionada`);
    setTimeout(() => setToast(null), 2500);
  };
  const setQty = (key: string, q: number) => setLines((ls) => (q < 1 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: q } : l))));

  const message = () => {
    const out = ['Olá, Brasita! Gostaria de pedir:', ''];
    lines.forEach((l) => {
      out.push(`${l.qty} ${l.label}${l.detail ? ` — ${l.detail}` : ''} — ${brl(l.unit * l.qty)}`);
      if (l.note) out.push(`   Obs.: ${l.note}`);
    });
    out.push('', `Total do cardápio: ${brl(total)}`, '', `Nome: ${name.trim()}`);
    out.push(mode === 'entrega' ? `Para entrega: ${addr.trim()}` : 'Para retirada no balcão.');
    if (notes.trim()) out.push(`Observações: ${notes.trim()}`);
    return out.join('\n');
  };
  const send = () => {
    if (name.trim().length < 2) return setErr('Informe seu nome.');
    if (mode === 'entrega' && addr.trim().length < 6) return setErr('Informe o endereço de entrega.');
    setErr('');
    window.open(wa(message()), '_blank', 'noopener');
  };

  return (
    <C.Provider value={value}>
      {children}
      <Modal open={!!picking} onClose={() => setPicking(null)} label={picking?.item.name ?? 'Item'}>
        {picking && <PickBody key={picking.item.name} p={picking} onAdd={add} />}
      </Modal>

      <Modal open={cartOpen} onClose={() => setCartOpen(false)} label="Seu pedido" side>
        <div className="border-b border-ink/10 px-6 pb-4 pt-6">
          <h2 className="font-display text-4xl uppercase">Comanda</h2>
          <p className="text-sm text-ink/60">Brasita Pizzaria Delivery · {brasita.phone.display}</p>
        </div>
        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl uppercase">Nada aqui ainda</p>
              <a href="#cardapio" onClick={() => setCartOpen(false)} className="mt-6 inline-flex h-11 items-center bg-wine px-6 font-bold text-paper">
                Ver cardápio
              </a>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-dashed divide-ink/25 font-mono text-[0.92rem]">
                {lines.map((l) => (
                  <li key={l.key} className="py-4">
                    <div className="flex justify-between gap-3">
                      <div>
                        <p className="font-bold">{l.label}</p>
                        <p className="text-sm text-ink/60">
                          {l.detail}
                          {l.note ? ` · ${l.note}` : ''}
                        </p>
                      </div>
                      <p className="font-bold tabular-nums">{brl(l.unit * l.qty)}</p>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div role="group" aria-label={`Quantidade de ${l.label}`} className="inline-flex items-center rounded-full border border-ink/15 bg-white">
                        <button type="button" aria-label="Diminuir" onClick={() => setQty(l.key, l.qty - 1)} className="grid h-9 w-9 place-items-center">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <output className="w-6 text-center text-sm font-bold">{l.qty}</output>
                        <button type="button" aria-label="Aumentar" onClick={() => setQty(l.key, l.qty + 1)} className="grid h-9 w-9 place-items-center">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button type="button" aria-label={`Remover ${l.label}`} onClick={() => setQty(l.key, 0)} className="inline-flex items-center gap-1 text-xs text-ink/55 hover:text-wine">
                        <Trash2 className="h-3.5 w-3.5" /> Remover
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="space-y-4 py-5">
                <div className="grid grid-cols-2 gap-2" role="group" aria-label="Entrega ou retirada">
                  {(['entrega', 'retirada'] as const).map((m) => (
                    <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`h-11 rounded-full border-2 text-sm font-bold capitalize ${mode === m ? 'border-wine bg-wine text-paper' : 'border-ink/15'}`}>
                      {m}
                    </button>
                  ))}
                </div>
                <label className="block text-sm">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">Nome</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-1 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 outline-none focus:border-wine" />
                </label>
                {mode === 'entrega' && (
                  <label className="block text-sm">
                    <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">Endereço de entrega</span>
                    <input value={addr} onChange={(e) => setAddr(e.target.value)} autoComplete="street-address" placeholder="Rua, número, bairro" className="mt-1 w-full rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 outline-none focus:border-wine" />
                  </label>
                )}
                {mode === 'retirada' && <p className="text-sm text-ink/65">Retirada em {brasita.address}.</p>}
                <label className="block text-sm">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-ink/55">Observações (opcional)</span>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className="mt-1 w-full resize-none rounded-2xl border-2 border-ink/10 bg-white px-4 py-3 outline-none focus:border-wine" />
                </label>
                {err && <p role="alert" className="text-sm font-semibold text-wine">{err}</p>}
              </div>
            </>
          )}
        </div>
        {lines.length > 0 && (
          <div className="border-t-2 border-dashed border-ink/30 bg-paper-2 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-sm uppercase text-ink/65">Total ({count} itens)</span>
              <span className="font-display text-3xl tabular-nums">{brl(total)}</span>
            </div>
            <button type="button" onClick={send} className="mt-3 flex h-12 w-full items-center justify-center bg-[#1FAF5A] font-bold text-white transition hover:brightness-110">
              Enviar pedido pelo WhatsApp
            </button>
            <p className="mt-2 text-center text-[0.7rem] text-ink/55">A Brasita confirma o pedido e a entrega pelo WhatsApp.</p>
          </div>
        )}
      </Modal>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pointer-events-auto flex items-center gap-3 rounded-full bg-ink px-5 py-3 text-sm text-paper shadow-2xl">
              <Check className="h-4 w-4 text-mustard" /> {toast}
              <button type="button" onClick={() => setCartOpen(true)} className="font-bold text-mustard underline-offset-4 hover:underline">
                Ver pedido
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </C.Provider>
  );
}
