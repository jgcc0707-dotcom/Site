import { Check, Minus, Plus } from 'lucide-react';
import { useRef, useState, type ReactNode } from 'react';
import type { BagItem } from './bag';
import { Sheet } from './Sheet';
import { adicionais, borda, brand, brl, img, pizzas, type Pizza } from './data';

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
export function PizzaSheet({ first, open, onClose, onAdd }: { first: Pizza; open: boolean; onClose: () => void; onAdd: (i: Omit<BagItem, 'id'>) => void }) {
  const [flavors, setFlavors] = useState<1 | 2>(1);
  const [second, setSecond] = useState<Pizza | null>(null);
  const [withBorda, setWithBorda] = useState(false);
  const [extras, setExtras] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [qty, setQty] = useState(1);
  const [missing, setMissing] = useState(false);
  const secondRef = useRef<HTMLDivElement>(null);

  const two = flavors === 2;
  const base = two && second ? Math.max(first.price, second.price) : first.price;
  const extrasTotal = adicionais.filter((a) => extras.includes(a.code)).reduce((t, a) => t + a.price, 0);
  const unit = base + (withBorda ? borda.price : 0) + extrasTotal;

  const submit = () => {
    if (two && !second) {
      setMissing(true);
      secondRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    const details = [
      two && second ? `½ ${first.name} (${first.code}) + ½ ${second.name} (${second.code})` : `${first.name} (${first.code})`,
      ...(two && second ? [`Vale o sabor de maior preço: ${brl(base)}`] : []),
      withBorda ? `${borda.name} (+ ${brl(borda.price)})` : 'Sem borda recheada',
      ...adicionais.filter((a) => extras.includes(a.code)).map((a) => `Adicional: ${a.name} (+ ${brl(a.price)})`),
      ...(note.trim() ? [`Obs.: ${note.trim()}`] : []),
    ];
    onAdd({ title: two ? 'Pizza 2 sabores' : `Pizza ${first.name}`, details, unit, qty });
  };

  const body = (
      <>
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-linha">
          <img src={img(first.photo)} alt="" className="absolute inset-0 h-full w-full object-cover" />
          {two && second && (
            <div className="absolute inset-0 [clip-path:inset(0_0_0_50%)]">
              <img src={img(second.photo)} alt="" className="h-full w-full object-cover" />
              <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-white" />
            </div>
          )}
          <span className="absolute bottom-2 left-2 rounded bg-black/55 px-1.5 py-0.5 text-[0.62rem] text-white">Imagem ilustrativa</span>
        </div>
        <div className="px-4 pb-4 pt-4">
          <h2 className="text-[1.25rem] font-semibold leading-tight">{first.name}</h2>
          <p className="mt-1.5 text-[0.88rem] leading-relaxed text-tinta-2">{first.desc}</p>
          <p className="mt-3 text-[1.05rem] font-semibold tabular-nums">{brl(first.price)}</p>
        </div>

        <Group title="Quantos sabores?" hint="Escolha 1 opção" required done>
          <Choice type="radio" name="sabores" checked={!two} onChange={() => setFlavors(1)} label="1 sabor" sub={first.name} />
          <Choice type="radio" name="sabores" checked={two} onChange={() => setFlavors(2)} label="2 sabores (meio a meio)" sub={brand.rules[1]} />
        </Group>

        {two && (
          <div ref={secondRef}>
            <Group title="Escolha o 2º sabor" hint="Escolha 1 opção" required done={!!second} error={missing && !second}>
              {pizzas
                .filter((p) => p.code !== first.code)
                .map((p) => (
                  <Choice key={p.code} type="radio" name="segundo" checked={second?.code === p.code} onChange={() => (setSecond(p), setMissing(false))} label={`½ ${p.name}`} sub={p.desc} price={brl(p.price)} />
                ))}
            </Group>
          </div>
        )}

        <Group title="Borda" hint="Escolha 1 opção" required done>
          <Choice type="radio" name="borda" checked={!withBorda} onChange={() => setWithBorda(false)} label="Sem borda recheada" />
          <Choice type="radio" name="borda" checked={withBorda} onChange={() => setWithBorda(true)} label={borda.name} price={`+ ${brl(borda.price)}`} />
        </Group>

        <Group title="Personalize sua pizza" hint={`Adicionais · escolha até ${adicionais.length} opções`}>
          {adicionais.map((a) => (
            <Choice key={a.code} type="checkbox" name="adicionais" checked={extras.includes(a.code)} onChange={() => setExtras((x) => (x.includes(a.code) ? x.filter((c) => c !== a.code) : [...x, a.code]))} label={a.name} price={`+ ${brl(a.price)}`} />
          ))}
        </Group>

        <div className="px-4 pb-6 pt-5">
          <label htmlFor="obs" className="flex items-baseline justify-between text-[0.95rem] font-semibold">
            Alguma observação?
            <span className="text-[0.75rem] font-normal tabular-nums text-tinta-3">{note.length}/140</span>
          </label>
          <textarea id="obs" value={note} maxLength={140} rows={3} onChange={(e) => setNote(e.target.value)} placeholder="Ex.: tirar a cebola, bem assada…" className="mt-2 w-full resize-none rounded-lg border border-linha p-3 text-[0.9rem] outline-none placeholder:text-tinta-3 focus:border-vinho" />
        </div>
      </>
  );
  const footer = (
      <div className="flex items-center gap-3">
        <Stepper value={qty} onChange={setQty} label="Quantidade" />
        <button type="button" onClick={submit} className="flex h-11 flex-1 items-center justify-between rounded-lg bg-vinho px-4 text-[0.92rem] font-semibold text-white transition hover:bg-vinho-deep active:scale-[0.99]">
          <span>Adicionar</span>
          <span className="tabular-nums">{brl(unit * qty)}</span>
        </button>
      </div>
  );
  return (
    <Sheet open={open} onClose={onClose} label={`Montar pizza ${first.name}`} footer={footer}>
      {body}
    </Sheet>
  );
}
