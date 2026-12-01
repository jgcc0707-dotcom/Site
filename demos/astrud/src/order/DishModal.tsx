import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { Dialog } from '../components/Dialog';
import { menuItems, type MenuItem } from '../data/menu';
import { brl, useOrder } from './OrderContext';

const asset = (f: string) => `${import.meta.env.BASE_URL}foto/${f}`;
const Ctx = createContext<(id: string) => void>(() => undefined);
export const useOpenDish = () => useContext(Ctx);

function DishBody({ item, onDone }: { item: MenuItem; onDone: () => void }) {
  const { add, setOpen } = useOrder();
  const [option, setOption] = useState(item.options?.[0]?.id ?? '');
  const [choice, setChoice] = useState(item.choice?.values[0] ?? '');
  const [qty, setQty] = useState(1);
  const opt = item.options?.find((o) => o.id === option);
  const unit = opt?.price ?? item.price ?? 0;

  const confirm = () => {
    const variant = [opt?.label, item.choice ? choice : ''].filter(Boolean).join(' · ') || undefined;
    add({ itemId: item.id, name: item.name, variant, unitPrice: unit }, qty);
    onDone();
  };

  return (
    <div className="grid min-h-0 overflow-y-auto md:grid-cols-2">
      <figure className="relative aspect-[4/3] md:aspect-auto md:min-h-[30rem]">
        <img src={asset(item.image)} alt={`${item.name} (imagem ilustrativa)`} className="absolute inset-0 h-full w-full object-cover" />
        {item.imageIsIllustrative && (
          <figcaption className="absolute bottom-3 left-3 rounded-full bg-forest-night/70 px-3 py-1 text-[0.62rem] uppercase tracking-[0.18em] text-cream backdrop-blur">Imagem ilustrativa</figcaption>
        )}
      </figure>
      <div className="flex flex-col p-6 sm:p-8">
        {item.featured && <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-tangerine-deep">Destaque da casa</p>}
        <h3 className="mt-2 pr-10 font-logo text-4xl leading-tight">{item.name}</h3>
        {item.description && <p className="mt-3 text-forest/75">{item.description}</p>}
        {item.details && (
          <ul className="mt-4 space-y-1.5 text-sm text-forest/80">
            {item.details.map((d) => (
              <li key={d} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-gold" />
                {d}
              </li>
            ))}
          </ul>
        )}

        {item.options && (
          <fieldset className="mt-6">
            <legend className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-forest/60">Opção</legend>
            <div className="mt-2 grid gap-2">
              {item.options.map((o) => (
                <label key={o.id} className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-tangerine ${option === o.id ? 'border-tangerine bg-tangerine/10' : 'border-forest/15 hover:border-forest/35'}`}>
                  <span className="flex items-center gap-3">
                    <input type="radio" name="opt" className="sr-only" checked={option === o.id} onChange={() => setOption(o.id)} />
                    <span className={`grid h-4 w-4 place-items-center rounded-full border ${option === o.id ? 'border-tangerine-deep bg-tangerine' : 'border-forest/35'}`}>{option === o.id && <Check className="h-3 w-3 text-forest-deep" />}</span>
                    <span>
                      <span className="block font-semibold">{o.label}</span>
                      {o.detail && <span className="block text-xs text-forest/60">{o.detail}</span>}
                    </span>
                  </span>
                  <span className="font-semibold tabular-nums">{brl(o.price)}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {item.choice && (
          <fieldset className="mt-5">
            <legend className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-forest/60">{item.choice.label}</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {item.choice.values.map((v) => (
                <label key={v} className={`cursor-pointer rounded-full border px-4 py-2 text-sm transition has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-tangerine ${choice === v ? 'border-forest bg-forest text-cream' : 'border-forest/20 hover:border-forest/45'}`}>
                  <input type="radio" name="choice" className="sr-only" checked={choice === v} onChange={() => setChoice(v)} />
                  {v}
                </label>
              ))}
            </div>
          </fieldset>
        )}

        <div className="mt-auto flex items-center gap-3 pt-8">
          <div role="group" aria-label="Quantidade" className="inline-flex items-center rounded-full border border-forest/20">
            <button type="button" aria-label="Diminuir" disabled={qty <= 1} onClick={() => setQty(qty - 1)} className="grid h-11 w-11 place-items-center disabled:opacity-30">
              <Minus className="h-4 w-4" />
            </button>
            <output className="w-8 text-center font-semibold tabular-nums">{qty}</output>
            <button type="button" aria-label="Aumentar" onClick={() => setQty(Math.min(30, qty + 1))} className="grid h-11 w-11 place-items-center">
              <Plus className="h-4 w-4" />
            </button>
          </div>
          <button type="button" onClick={confirm} className="inline-flex h-12 min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-forest px-4 text-sm font-semibold text-cream transition hover:bg-forest-light">
            <ShoppingBag className="h-4 w-4 shrink-0" /> Adicionar · {brl(unit * qty)}
          </button>
        </div>
        <button type="button" onClick={() => (onDone(), setOpen(true))} className="mt-3 self-center text-xs text-forest/60 underline-offset-4 hover:underline">
          Ver meu pedido
        </button>
      </div>
    </div>
  );
}

export function DishModalProvider({ children }: { children: ReactNode }) {
  const [id, setId] = useState<string | null>(null);
  const item = menuItems.find((m) => m.id === id) ?? null;
  // reinicia as escolhas quando outro prato é aberto
  const [nonce, setNonce] = useState(0);
  useEffect(() => setNonce((n) => n + 1), [id]);
  return (
    <Ctx.Provider value={setId}>
      {children}
      <Dialog open={!!item} onClose={() => setId(null)} label={item?.name ?? 'Prato'}>
        {item && <DishBody key={`${item.id}-${nonce}`} item={item} onDone={() => setId(null)} />}
      </Dialog>
    </Ctx.Provider>
  );
}
