import { Check, Minus, Plus } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import type { BagItem } from './bag';
import { Sheet } from './Sheet';
import { brl, img, photos, type Drink, type Pizza } from './data';

/** Cabeçalho de grupo de opções, no padrão dos apps de delivery. */
function Group({ title, hint, required, done, error, children, id }: { title: string; hint: string; required?: boolean; done?: boolean; error?: boolean; children: ReactNode; id?: string }) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-2">
      <header className={`sticky top-0 z-10 flex items-center justify-between gap-3 py-3 pl-4 pr-14 transition-colors ${error ? 'bg-vinho-soft' : 'bg-fundo'}`}>
        <div>
          <h3 className="text-[0.95rem] font-semibold">{title}</h3>
          <p className={`text-[0.8rem] ${error ? 'font-medium text-vinho' : 'text-tinta-3'}`}>{error ? 'Selecione uma opção para continuar' : hint}</p>
        </div>
        {required &&
          (done ? (
            <span className="grid h-6 w-6 place-items-center rounded-full bg-aberto text-white" aria-label="Concluído">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
          ) : (
            <span className="rounded bg-tinta px-1.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.04em] text-white">Obrigatório</span>
          ))}
      </header>
      <div className="divide-y divide-linha px-4">{children}</div>
    </section>
  );
}

function Choice({ type, name, checked, onChange, label, sub, price }: { type: 'radio' | 'checkbox'; name: string; checked: boolean; onChange: () => void; label: string; sub?: string; price?: string }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3.5">
      <span className="min-w-0">
        <span className="block text-[0.92rem]">{label}</span>
        {sub && <span className="mt-0.5 block text-[0.78rem] leading-snug text-tinta-3">{sub}</span>}
        {price && <span className="mt-0.5 block text-[0.85rem] text-tinta-2">{price}</span>}
      </span>
      <input type={type} name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={`grid h-[22px] w-[22px] shrink-0 place-items-center border-2 transition peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-vinho ${type === 'radio' ? 'rounded-full' : 'rounded-[5px]'} ${checked ? 'border-vinho bg-vinho' : 'border-tinta-3/60 bg-white'}`}
      >
        {checked && (type === 'radio' ? <span className="h-2 w-2 rounded-full bg-white" /> : <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />)}
      </span>
    </label>
  );
}

export function Stepper({ value, onChange, min = 1, label }: { value: number; onChange: (n: number) => void; min?: number; label: string }) {
  return (
    <div role="group" aria-label={label} className="flex h-11 shrink-0 items-center rounded-lg border border-linha">
      <button type="button" aria-label="Diminuir" disabled={value <= min} onClick={() => onChange(value - 1)} className="grid h-full w-10 place-items-center text-vinho disabled:text-tinta-3/50">
        <Minus className="h-4 w-4" strokeWidth={2.4} />
      </button>
      <output aria-live="polite" className="w-6 text-center text-[0.95rem] font-semibold tabular-nums">{value}</output>
      <button type="button" aria-label="Aumentar" disabled={value >= 20} onClick={() => onChange(value + 1)} className="grid h-full w-10 place-items-center text-vinho disabled:text-tinta-3/50">
        <Plus className="h-4 w-4" strokeWidth={2.4} />
      </button>
    </div>
  );
}

/** Montagem da pizza: 1 ou 2 sabores (vale o de maior preço), borda e adicionais. */
export type Product = { kind: 'pizza'; item: Pizza; category: string } | { kind: 'drink'; item: Drink };

/** Escolha de tamanho (pizza) ou opção (bebida), quantidade e observação. */
export function ProductSheet({ product, open, onClose, onAdd }: { product: Product; open: boolean; onClose: () => void; onAdd: (i: Omit<BagItem, 'id'>) => void }) {
  const isPizza = product.kind === 'pizza';
  const sizes: [string, number][] = isPizza
    ? ([['Broto', product.item.broto], ['Grande', product.item.grande]].filter((s) => s[1] != null) as [string, number][])
    : [];
  const options = product.kind === 'drink' ? product.item.options : [];
  const [size, setSize] = useState<string | null>(null);
  const [option, setOption] = useState<string | null>(null);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [missing, setMissing] = useState(false);
  const groupRef = useRef<HTMLDivElement>(null);

  const noPrice = isPizza && sizes.length === 0;
  const unit = isPizza ? (sizes.find((s) => s[0] === size)?.[1] ?? 0) : product.item.price;
  const needs = isPizza ? !size : options.length > 0 && !option;
  const photo = isPizza ? photos[product.item.name] : undefined;

  const submit = () => {
    if (needs) {
      setMissing(true);
      groupRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    if (product.kind === 'pizza') {
      onAdd({
        title: `Pizza ${product.item.name}`,
        details: [`${size} · nº ${product.item.n} · ${product.category}`, ...(note.trim() ? [`Obs.: ${note.trim()}`] : [])],
        unit,
        qty,
      });
    } else {
      onAdd({ title: product.item.name, details: [...(option ? [option] : []), ...(note.trim() ? [`Obs.: ${note.trim()}`] : [])], unit, qty });
    }
  };

  const body = (
    <>
      {photo ? (
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-linha">
          <img src={img(photo)} alt={`Pizza ${product.item.name}`} className="h-full w-full object-cover" />
        </div>
      ) : (
        <div className="relative flex h-24 items-end overflow-hidden bg-vinho px-4 pb-3 text-white">
          <span aria-hidden className="absolute -right-3 -top-6 font-serif text-[7rem] leading-none text-white/10">{isPizza ? product.item.n : ''}</span>
          <span className="relative text-[0.75rem] font-medium uppercase tracking-[0.12em] text-white/75">{isPizza ? product.category : 'Bebidas'}</span>
        </div>
      )}
      <div className="px-4 pb-4 pt-4">
        {isPizza && photo && <p className="text-[0.78rem] font-medium tabular-nums text-tinta-3">Nº {product.item.n} · {product.category}</p>}
        {isPizza && !photo && <p className="text-[0.78rem] font-medium tabular-nums text-tinta-3">Nº {product.item.n}</p>}
        <h2 className="mt-0.5 pr-10 text-[1.3rem] font-semibold leading-tight">{product.item.name}</h2>
        {product.item.desc && <p className="mt-1.5 text-[0.88rem] leading-relaxed text-tinta-2">{product.item.desc}</p>}
        <p className="mt-3 text-[1rem] font-semibold tabular-nums">
          {noPrice ? 'Preço sob consulta' : isPizza ? `${sizes.map((s) => `${s[0]} ${brl(s[1])}`).join(' · ')}` : brl(product.item.price)}
        </p>
      </div>

      {sizes.length > 0 && (
        <div ref={groupRef}>
          <Group title="Escolha o tamanho" hint="Escolha 1 opção" required done={!!size} error={missing && !size}>
            {sizes.map(([s, v]) => (
              <Choice key={s} type="radio" name="tamanho" checked={size === s} onChange={() => (setSize(s), setMissing(false))} label={s} price={brl(v)} />
            ))}
          </Group>
        </div>
      )}
      {options.length > 0 && (
        <div ref={groupRef}>
          <Group title="Escolha o sabor" hint="Escolha 1 opção" required done={!!option} error={missing && !option}>
            {options.map((o) => (
              <Choice key={o} type="radio" name="opcao" checked={option === o} onChange={() => (setOption(o), setMissing(false))} label={o} />
            ))}
          </Group>
        </div>
      )}

      {!noPrice && (
        <div className="px-4 pb-6 pt-5">
          <label htmlFor="obs" className="flex items-baseline justify-between text-[0.95rem] font-semibold">
            Alguma observação?
            <span className="text-[0.75rem] font-normal tabular-nums text-tinta-3">{note.length}/140</span>
          </label>
          <textarea id="obs" value={note} maxLength={140} rows={3} onChange={(e) => setNote(e.target.value)} placeholder={isPizza ? 'Ex.: tirar a cebola, bem assada…' : 'Ex.: bem gelada'} className="mt-2 w-full resize-none rounded-lg border border-linha p-3 text-[0.9rem] outline-none placeholder:text-tinta-3 focus:border-vinho" />
        </div>
      )}
      {noPrice && <p className="px-4 pb-8 text-[0.88rem] text-tinta-2">O site da pizzaria não informa o preço deste sabor. Consulte pelo WhatsApp.</p>}
    </>
  );

  const footer = noPrice ? undefined : (
    <div className="flex items-center gap-3">
      <Stepper value={qty} onChange={setQty} label="Quantidade" />
      <button type="button" onClick={submit} className="flex h-11 flex-1 items-center justify-between rounded-lg bg-vinho px-4 text-[0.92rem] font-semibold text-white transition hover:bg-vinho-deep active:scale-[0.99]">
        <span>Adicionar</span>
        <span className="tabular-nums">{unit ? brl(unit * qty) : ''}</span>
      </button>
    </div>
  );

  return (
    <Sheet open={open} onClose={onClose} label={`Pedir ${product.item.name}`} footer={footer}>
      {body}
    </Sheet>
  );
}
