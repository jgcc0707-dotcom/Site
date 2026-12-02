import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Minus, Plus, X } from 'lucide-react';
import { createContext, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { adicionais, bebidas, borda, brand, brl, img, pizzas, wa, type Pizza } from '../data/lafratelli';

export interface Line { key: string; title: string; details: string[]; unit: number; qty: number }
interface Ctx { count: number; total: number; openPizza: (code: string) => void; addDrink: (code: string) => void; openCart: () => void }
const C = createContext<Ctx | null>(null);
export const useOrder = () => useContext(C)!;

/* modal acessível */
function Modal({ open, onClose, label, side, children }: { open: boolean; onClose: () => void; label: string; side?: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    setTimeout(() => ref.current?.querySelector<HTMLElement>('button,input,a')?.focus(), 60);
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
        <div className={`fixed inset-0 z-[80] flex ${side ? 'justify-end' : 'items-end justify-center md:items-center md:p-8'}`}>
          <motion.div className="absolute inset-0 bg-black/80 backdrop-blur-[3px]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={ref}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={side ? { x: '100%' } : { y: 50, opacity: 0 }}
            animate={side ? { x: 0 } : { y: 0, opacity: 1 }}
            exit={side ? { x: '100%' } : { y: 40, opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className={`relative flex flex-col bg-noite-2 text-creme ${side ? 'h-full w-full max-w-md' : 'max-h-[94dvh] w-full max-w-4xl overflow-hidden'}`}
          >
            <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 z-20 grid h-11 w-11 place-items-center bg-noite-3 text-creme hover:bg-vinho">
              <X className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

const sectionLabel = 'font-display text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-ouro';

/** Monte sua pizza: 1 ou 2 sabores (vale o maior preço), borda e adicionais. */
function Builder({ first, onAdd }: { first: Pizza; onAdd: (l: Omit<Line, 'key'>) => void }) {
  const [two, setTwo] = useState(false);
  const [second, setSecond] = useState<Pizza | null>(null);
  const [withBorda, setBorda] = useState(false);
  const [extras, setExtras] = useState<string[]>([]);
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const base = two && second ? Math.max(first.price, second.price) : first.price;
  const extrasTotal = adicionais.filter((a) => extras.includes(a.code)).reduce((t, a) => t + a.price, 0);
  const unit = base + (withBorda ? borda.price : 0) + extrasTotal;
  const blocked = two && !second;

  const add = () => {
    const title = two && second ? `Pizza 2 sabores: ½ ${first.name} + ½ ${second.name}` : `Pizza ${first.name}`;
    const details = [
      two && second ? `${first.code} + ${second.code} (vale o sabor de maior preço: ${brl(base)})` : `${first.code} · ${brl(first.price)}`,
      ...(withBorda ? [`${borda.name} (+${brl(borda.price)})`] : []),
      ...adicionais.filter((a) => extras.includes(a.code)).map((a) => `Adicional ${a.name} (+${brl(a.price)})`),
      ...(note.trim() ? [`Obs.: ${note.trim()}`] : []),
    ];
    onAdd({ title, details, unit, qty });
  };

  return (
    <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[1fr_1.05fr] md:overflow-hidden">
      {/* foto: metade/metade quando são 2 sabores */}
      <div className="relative aspect-[16/10] md:aspect-auto md:h-full">
        <img src={img(first.photo)} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <AnimatePresence>
          {two && second && (
            <motion.div key={second.code} initial={{ clipPath: 'inset(0 0 0 100%)' }} animate={{ clipPath: 'inset(0 0 0 50%)' }} exit={{ clipPath: 'inset(0 0 0 100%)' }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }} className="absolute inset-0">
              <img src={img(second.photo)} alt="" className="h-full w-full object-cover" />
              <span className="absolute inset-y-0 left-1/2 w-px bg-noite-2" />
            </motion.div>
          )}
        </AnimatePresence>
        <span className="absolute bottom-3 left-3 bg-black/70 px-2 py-1 text-[0.62rem] uppercase tracking-[0.14em] text-creme">Imagem ilustrativa</span>
      </div>

      <div className="flex min-h-0 flex-col md:overflow-y-auto">
        <div className="flex-1 space-y-7 p-6 md:p-9">
          <div>
            <p className="label text-creme/50">{first.code} · Especialidade</p>
            <h3 className="title mt-2 pr-10 text-4xl md:text-5xl">{first.name}</h3>
            <p className="mt-3 text-[0.95rem] leading-snug text-creme/70">{first.desc}</p>
            <p className="mt-3 font-display text-2xl font-semibold tabular-nums text-ouro">{brl(first.price)}</p>
          </div>

          <fieldset>
            <legend className={sectionLabel}>Sabores</legend>
            <div className="mt-3 grid grid-cols-2 border border-creme/15">
              {[false, true].map((v) => (
                <button key={String(v)} type="button" aria-pressed={two === v} onClick={() => setTwo(v)} className={`py-3 text-sm font-semibold transition ${two === v ? 'bg-vinho text-creme' : 'hover:bg-noite-3'}`}>
                  {v ? '2 sabores' : '1 sabor'}
                </button>
              ))}
            </div>
            {two && (
              <div className="mt-3">
                <p className="text-xs text-creme/60">{brand.rules[1]}</p>
                <ul className="mt-2 max-h-56 divide-y divide-creme/10 overflow-y-auto border-y border-creme/10">
                  {pizzas
                    .filter((p) => p.code !== first.code)
                    .map((p) => (
                      <li key={p.code}>
                        <label className={`flex cursor-pointer items-center justify-between gap-3 px-1 py-2.5 text-sm has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-ouro ${second?.code === p.code ? 'text-ouro' : ''}`}>
                          <span className="flex items-center gap-3">
                            <input type="radio" name="segundo" className="sr-only" checked={second?.code === p.code} onChange={() => setSecond(p)} />
                            <span className={`grid h-4 w-4 place-items-center rounded-full border ${second?.code === p.code ? 'border-ouro' : 'border-creme/35'}`}>{second?.code === p.code && <span className="h-2 w-2 rounded-full bg-vinho" />}</span>
                            ½ {p.name}
                          </span>
                          <span className="tabular-nums text-creme/60">{brl(p.price)}</span>
                        </label>
                      </li>
                    ))}
                </ul>
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend className={sectionLabel}>Borda</legend>
            <label className="mt-3 flex cursor-pointer items-center justify-between border-b border-creme/10 py-2.5 text-sm">
              <span className="flex items-center gap-3">
                <input type="checkbox" checked={withBorda} onChange={(e) => setBorda(e.target.checked)} className="h-4 w-4 accent-[#9E2536]" />
                {borda.name}
              </span>
              <span className="tabular-nums">+ {brl(borda.price)}</span>
            </label>
          </fieldset>

          <fieldset>
            <legend className={sectionLabel}>Personalize sua pizza (adicionais)</legend>
            <div className="mt-3">
              {adicionais.map((a) => (
                <label key={a.code} className="flex cursor-pointer items-center justify-between border-b border-creme/10 py-2.5 text-sm">
                  <span className="flex items-center gap-3">
                    <input type="checkbox" checked={extras.includes(a.code)} onChange={(e) => setExtras((x) => (e.target.checked ? [...x, a.code] : x.filter((c) => c !== a.code)))} className="h-4 w-4 accent-[#9E2536]" />
                    {a.name}
                  </span>
                  <span className="tabular-nums">+ {brl(a.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className="block">
            <span className={sectionLabel}>Observações</span>
            <input value={note} maxLength={140} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: sem cebola" className="mt-2 w-full border-b border-creme/25 bg-transparent py-2 outline-none focus:border-ouro" />
          </label>
        </div>

        <div className="sticky bottom-0 flex items-center gap-3 border-t border-creme/10 bg-noite-2 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:px-9">
          <div role="group" aria-label="Quantidade" className="inline-flex items-center border border-creme/20">
            <button type="button" aria-label="Diminuir" disabled={qty < 2} onClick={() => setQty(qty - 1)} className="grid h-12 w-11 place-items-center disabled:opacity-30">
              <Minus className="h-4 w-4" />
            </button>
            <output className="w-6 text-center font-semibold tabular-nums">{qty}</output>
            <button type="button" aria-label="Aumentar" onClick={() => setQty(Math.min(20, qty + 1))} className="grid h-12 w-11 place-items-center">
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button type="button" disabled={blocked} onClick={add} className="h-12 min-w-0 flex-1 bg-vinho px-4 text-sm font-semibold uppercase tracking-[0.12em] text-creme transition hover:bg-vinho-deep disabled:bg-creme/15">
            {blocked ? 'Escolha o 2º sabor' : `Adicionar · ${brl(unit * qty)}`}
          </button>
        </div>
      </div>
    </div>
  );
}

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<Line[]>(() => {
    try {
      return JSON.parse(localStorage.getItem('lafratelli:pedido') || '[]');
    } catch {
      return [];
    }
  });
  const [building, setBuilding] = useState<Pizza | null>(null);
  const [cart, setCart] = useState(false);
  const [toast, setToast] = useState('');
  const [name, setName] = useState('');
  const [mode, setMode] = useState<string>(brand.modes[0] ?? '');
  const [addr, setAddr] = useState('');
  const [notes, setNotes] = useState('');
  const [err, setErr] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('lafratelli:pedido', JSON.stringify(lines));
    } catch {
      /* sem armazenamento */
    }
  }, [lines]);

  const total = lines.reduce((t, l) => t + l.unit * l.qty, 0);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const push = (l: Omit<Line, 'key'>) => {
    const key = `${l.title}|${l.details.join('|')}`;
    setLines((ls) => (ls.some((x) => x.key === key) ? ls.map((x) => (x.key === key ? { ...x, qty: x.qty + l.qty } : x)) : [...ls, { ...l, key }]));
    setToast(`${l.qty}× ${l.title}`);
    setTimeout(() => setToast(''), 2600);
  };
  const setQty = (key: string, q: number) => setLines((ls) => (q < 1 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: q } : l))));

  const value = useMemo<Ctx>(
    () => ({
      count,
      total,
      openPizza: (code) => setBuilding(pizzas.find((p) => p.code === code) ?? null),
      addDrink: (code) => {
        const b = bebidas.find((x) => x.code === code)!;
        push({ title: `${b.name}${b.note ? ` (${b.note})` : ''}`, details: [b.code], unit: b.price, qty: 1 });
      },
      openCart: () => setCart(true),
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [count, total],
  );

  const message = () => {
    const out = ['Olá, La Fratelli! Gostaria de fazer um pedido:', ''];
    lines.forEach((l, i) => {
      out.push(`${i + 1}. ${l.qty}x ${l.title} — ${brl(l.unit * l.qty)}`);
      l.details.forEach((d) => out.push(`   • ${d}`));
    });
    out.push('', `Total: ${brl(total)}`, '', `Nome: ${name.trim()}`);
    if (mode) out.push(mode === 'entrega' ? `Entrega: ${addr.trim()}` : 'Retirada no local');
    if (notes.trim()) out.push(`Observações: ${notes.trim()}`);
    return out.join('\n');
  };
  const send = async () => {
    if (name.trim().length < 2) return setErr('Informe seu nome.');
    if (mode === 'entrega' && addr.trim().length < 6) return setErr('Informe o endereço de entrega.');
    setErr('');
    const url = wa(message());
    if (url) {
      window.open(url, '_blank', 'noopener');
      return;
    }
    try {
      await navigator.clipboard.writeText(message());
      setCopied(true);
    } catch {
      setErr('Não foi possível copiar. Selecione o texto do pedido manualmente.');
    }
  };

  const field = 'mt-1 w-full border-b border-creme/25 bg-transparent py-2 outline-none focus:border-ouro';

  return (
    <C.Provider value={value}>
      {children}
      <Modal open={!!building} onClose={() => setBuilding(null)} label={building ? `Montar pizza ${building.name}` : 'Pizza'}>
        {building && (
          <Builder
            key={building.code}
            first={building}
            onAdd={(l) => {
              push(l);
              setBuilding(null);
            }}
          />
        )}
      </Modal>

      <Modal open={cart} onClose={() => setCart(false)} label="Seu pedido" side>
        <div className="border-b border-noite-line bg-noite px-6 pb-5 pt-7">
          <p className="font-brush text-xl text-ouro">La Fratelli Pizza · apenas delivery</p>
          <h2 className="title mt-1 text-4xl">Seu <span className="text-ouro">pedido</span></h2>
        </div>
        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="py-16 text-center">
              <p className="title text-2xl">Nenhum item ainda.</p>
              <a href="#cardapio" onClick={() => setCart(false)} className="mt-6 inline-block border-b border-creme pb-1 text-sm font-semibold uppercase tracking-[0.14em]">
                Explore nosso cardápio
              </a>
            </div>
          ) : (
            <>
              <ul className="divide-y divide-creme/10">
                {lines.map((l) => (
                  <li key={l.key} className="py-5">
                    <div className="flex justify-between gap-4">
                      <p className="title text-[1.05rem] leading-snug">{l.title}</p>
                      <p className="shrink-0 font-display text-lg font-semibold tabular-nums">{brl(l.unit * l.qty)}</p>
                    </div>
                    <ul className="mt-1 space-y-0.5 text-xs text-creme/60">
                      {l.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                    <div className="mt-3 flex items-center justify-between">
                      <div role="group" aria-label={`Quantidade de ${l.title}`} className="inline-flex items-center border border-creme/20">
                        <button type="button" aria-label="Diminuir" onClick={() => setQty(l.key, l.qty - 1)} className="grid h-9 w-9 place-items-center">
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <output className="w-6 text-center text-sm font-semibold">{l.qty}</output>
                        <button type="button" aria-label="Aumentar" onClick={() => setQty(l.key, l.qty + 1)} className="grid h-9 w-9 place-items-center">
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button type="button" aria-label={`Remover ${l.title}`} onClick={() => setQty(l.key, 0)} className="text-xs uppercase tracking-[0.12em] text-creme/55 hover:text-ouro">
                        Remover
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="space-y-5 py-6">
                <label className="block text-sm">
                  <span className={sectionLabel}>Seu nome</span>
                  <input value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={field} />
                </label>
                {brand.modes.length > 1 && (
                  <div role="group" aria-label="Entrega ou retirada" className="flex border border-creme/15">
                    {brand.modes.map((m) => (
                      <button key={m} type="button" aria-pressed={mode === m} onClick={() => setMode(m)} className={`flex-1 py-3 text-sm font-semibold capitalize ${mode === m ? 'bg-vinho text-creme' : ''}`}>
                        {m}
                      </button>
                    ))}
                  </div>
                )}
                {mode === 'entrega' && (
                  <label className="block text-sm">
                    <span className={sectionLabel}>Endereço de entrega</span>
                    <input value={addr} onChange={(e) => setAddr(e.target.value)} autoComplete="street-address" className={field} />
                  </label>
                )}
                <label className="block text-sm">
                  <span className={sectionLabel}>Observações</span>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={2} className={`${field} resize-none`} />
                </label>
                {err && <p role="alert" className="text-sm font-semibold text-ouro">{err}</p>}
              </div>
            </>
          )}
        </div>
        {lines.length > 0 && (
          <div className="border-t border-creme/15 bg-noite-3 px-6 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5">
            <div className="flex items-baseline justify-between">
              <span className={sectionLabel}>Total</span>
              <span className="font-display text-3xl font-semibold tabular-nums text-ouro">{brl(total)}</span>
            </div>
            <button type="button" onClick={send} className="mt-4 flex h-12 w-full items-center justify-center gap-2 bg-vinho text-sm font-semibold uppercase tracking-[0.14em] text-creme transition hover:bg-vinho-deep">
              {brand.whatsapp ? 'Enviar pedido pelo WhatsApp' : copied ? (<><Check className="h-4 w-4" /> Pedido copiado</>) : (<><Copy className="h-4 w-4" /> Copiar pedido</>)}
            </button>
            <p className="mt-2 text-center text-[0.7rem] text-creme/55">
              {brand.whatsapp ? 'A pizzaria confirma o pedido pelo WhatsApp.' : `WhatsApp oficial a confirmar. Envie o pedido copiado pelo Instagram ${brand.instagram.handle}.`}
            </p>
          </div>
        )}
      </Modal>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4">
        <AnimatePresence>
          {toast && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="pointer-events-auto flex items-center gap-4 border border-creme/15 bg-noite-3 px-5 py-3 text-sm text-creme shadow-2xl">
              <span>{toast} adicionado</span>
              <button type="button" onClick={() => setCart(true)} className="font-semibold text-creme underline underline-offset-4">
                Ver pedido
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </C.Provider>
  );
}
