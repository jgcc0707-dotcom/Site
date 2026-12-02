import { Search, X } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { Choice, OptionGroup, Sheet, Stepper, useToast } from '../components/ui';
import { brl, norm } from '../lib/format';
import { asset } from '../lib/image';
import { flavorPrice, pizzaPrice, simplePrice, discountFor } from '../lib/pricing';
import type { Catalog, CartItem, PizzaChoice, Product } from '../lib/types';
import { useCart } from '../state/cart';
import { useCatalog } from '../state/catalog';

const ruleText: Record<Catalog['settings']['flavorPricing'], string> = {
  highest: 'Com mais de um sabor, vale o preço do sabor mais caro.',
  average: 'Com mais de um sabor, o valor é a média dos sabores.',
  proportional: 'Com mais de um sabor, cada fração é cobrada proporcionalmente.',
};

export function ProductPhoto({ product, className = '' }: { product: Product; className?: string }) {
  if (product.imageUrl) return <img src={asset(product.imageUrl)} alt={product.name} className={`h-full w-full object-cover ${className}`} />;
  return (
    <div className={`relative flex h-full w-full items-end overflow-hidden bg-brand-soft p-5 text-brand ${className}`} role="img" aria-label={`${product.name} (sem foto)`}>
      <span aria-hidden className="absolute -right-2 -top-6 font-serif text-[8rem] leading-none text-brand/10">{product.code || product.name[0]}</span>
      <span aria-hidden className="relative font-serif text-[1.6rem] leading-none">{product.name}</span>
    </div>
  );
}

function Header({ product, cat }: { product: Product; cat: Catalog }) {
  const off = discountFor(product, cat);
  return (
    <>
      <div className="relative aspect-[16/9] w-full bg-paper-2 md:aspect-[16/8]">
        <ProductPhoto product={product} />
        {off > 0 && <span className="absolute left-3 top-3 rounded-md bg-accent px-2 py-1 text-[0.75rem] font-bold text-ink">-{off}%</span>}
      </div>
      <div className="px-4 pb-4 pt-4 md:px-5">
        {product.code && <p className="text-[0.75rem] font-medium text-ink-3">Nº {product.code}</p>}
        <h2 className="pr-10 font-serif text-[1.9rem] leading-none">{product.name}</h2>
        {product.description && <p className="mt-2 text-[0.9rem] leading-relaxed text-ink-2">{product.description}</p>}
        {product.ingredients.length > 0 && (
          <ul aria-label="Ingredientes" className="mt-3 flex flex-wrap gap-1.5">
            {product.ingredients.map((i) => (
              <li key={i} className="rounded-full bg-paper px-2.5 py-1 text-[0.75rem] text-ink-2">{i}</li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}

/* ---------------------------------------------------------------- Pizza */
function usePizzaBuilder({ product, item, cat, onDone }: { product: Product; item?: CartItem; cat: Catalog; onDone: (it: Omit<CartItem, 'id'>) => void }) {
  const init = item?.choice.kind === 'pizza' ? item.choice : null;
  const sizes = cat.sizes.filter((s) => product.sizePrices[s.id] != null);
  const [sizeId, setSizeId] = useState<string | null>(init?.sizeId ?? (sizes.length === 1 ? sizes[0].id : null));
  const [flavorIds, setFlavorIds] = useState<string[]>(init?.flavorIds ?? [product.id]);
  const [crustId, setCrustId] = useState<string | null>(init?.crustId ?? null);
  const [extraIds, setExtraIds] = useState<string[]>(init?.extraIds ?? []);
  const [notes, setNotes] = useState(item?.notes ?? '');
  const [qty, setQty] = useState(item?.quantity ?? 1);
  const [q, setQ] = useState('');
  const [missing, setMissing] = useState(false);
  const sizeRef = useRef<HTMLDivElement>(null);

  const size = cat.sizes.find((s) => s.id === sizeId) ?? null;
  const max = size?.maxFlavors ?? 1;
  const pizzaCatIds = cat.categories.filter((c) => c.kind === 'pizza').map((c) => c.id);
  const crusts = size ? cat.crusts.filter((c) => c.sizePrices[size.id] != null) : [];

  const pickSize = (id: string) => {
    const s = cat.sizes.find((x) => x.id === id)!;
    setSizeId(id);
    setMissing(false);
    setFlavorIds((f) => f.filter((fid) => cat.products.find((p) => p.id === fid)?.sizePrices[id] != null).slice(0, s.maxFlavors));
    if (crustId && cat.crusts.find((c) => c.id === crustId)?.sizePrices[id] == null) setCrustId(null);
  };

  const candidates = useMemo(() => {
    if (!size) return [];
    const t = norm(q);
    return cat.products.filter((p) => pizzaCatIds.includes(p.categoryId) && p.sizePrices[size.id] != null && !flavorIds.includes(p.id) && (!t || norm(`${p.code} ${p.name} ${p.description}`).includes(t)));
  }, [cat, size, flavorIds, q, pizzaCatIds]);

  const choice: PizzaChoice | null = size && flavorIds.length ? { kind: 'pizza', sizeId: size.id, flavorIds, crustId, extraIds } : null;
  const breakdown = choice ? pizzaPrice(choice, cat) : null;

  const submit = () => {
    if (!choice) {
      setMissing(true);
      sizeRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onDone({ choice, quantity: qty, notes: notes.trim() });
  };

  return {
    body: (
      <>
        <Header product={product} cat={cat} />
        <div ref={sizeRef}>
          <OptionGroup title="Escolha o tamanho" hint="Escolha 1 opção" required done={!!size} error={missing && !size}>
            {sizes.map((s) => (
              <Choice
                key={s.id}
                type="radio"
                name="tamanho"
                checked={sizeId === s.id}
                onChange={() => pickSize(s.id)}
                label={s.name}
                sub={[s.detail, s.maxFlavors > 1 ? `até ${s.maxFlavors} sabores` : ''].filter(Boolean).join(' · ') || undefined}
                price={brl(flavorPrice(product, s.id, cat)!)}
              />
            ))}
          </OptionGroup>
        </div>

        {size && max > 1 && (
          <OptionGroup title={`Sabores (até ${max})`} hint={ruleText[cat.settings.flavorPricing]} required done>
            <ul className="py-2">
              {flavorIds.map((id, i) => {
                const p = cat.products.find((x) => x.id === id)!;
                return (
                  <li key={id} className="flex items-center justify-between gap-3 py-2">
                    <span className="text-[0.92rem]">
                      <span className="mr-2 inline-grid h-6 min-w-6 place-items-center rounded-full bg-brand-soft px-1 text-[0.72rem] font-semibold text-brand">{flavorIds.length > 1 ? `1/${flavorIds.length}` : '1'}</span>
                      {p.name}
                      <span className="ml-2 text-[0.82rem] text-ink-3">{brl(flavorPrice(p, size.id, cat)!)}</span>
                    </span>
                    {i > 0 && (
                      <button type="button" onClick={() => setFlavorIds((f) => f.filter((x) => x !== id))} aria-label={`Remover ${p.name}`} className="grid h-8 w-8 place-items-center rounded-full text-ink-3 hover:bg-paper hover:text-brand">
                        <X className="h-4 w-4" />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
            {flavorIds.length < max && (
              <div className="py-3">
                <label htmlFor="busca-sabor" className="label">Adicionar outro sabor</label>
                <div className="relative mt-1">
                  <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
                  <input id="busca-sabor" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor" className="input pl-9" autoComplete="off" />
                </div>
                <ul className="mt-2 max-h-64 divide-y divide-line overflow-y-auto rounded-lg border border-line">
                  {candidates.map((p) => (
                    <li key={p.id}>
                      <button type="button" onClick={() => (setFlavorIds((f) => [...f, p.id]), setQ(''))} className="flex w-full items-center justify-between gap-3 px-3 py-2.5 text-left text-[0.88rem] hover:bg-paper">
                        <span>
                          {p.code && <span className="mr-2 text-[0.72rem] text-ink-3">{p.code}</span>}
                          {p.name}
                        </span>
                        <span className="shrink-0 text-ink-2">{brl(flavorPrice(p, size.id, cat)!)}</span>
                      </button>
                    </li>
                  ))}
                  {!candidates.length && <li className="px-3 py-4 text-center text-[0.85rem] text-ink-3">Nenhum sabor encontrado.</li>}
                </ul>
              </div>
            )}
          </OptionGroup>
        )}

        {size && crusts.length > 0 && (
          <OptionGroup title="Borda" hint="Escolha 1 opção" required done>
            <Choice type="radio" name="borda" checked={!crustId} onChange={() => setCrustId(null)} label="Sem borda recheada" />
            {crusts.map((c) => (
              <Choice key={c.id} type="radio" name="borda" checked={crustId === c.id} onChange={() => setCrustId(c.id)} label={c.name} price={`+ ${brl(c.sizePrices[size.id])}`} />
            ))}
          </OptionGroup>
        )}

        {size && cat.extras.length > 0 && (
          <OptionGroup title="Ingredientes extras" hint="Opcional">
            {cat.extras.map((e) => (
              <Choice key={e.id} type="checkbox" name="extras" checked={extraIds.includes(e.id)} onChange={() => setExtraIds((x) => (x.includes(e.id) ? x.filter((v) => v !== e.id) : [...x, e.id]))} label={e.name} price={`+ ${brl(e.price)}`} />
            ))}
          </OptionGroup>
        )}

        <Notes value={notes} onChange={setNotes} placeholder="Ex.: sem cebola, bem assada…" />

        {breakdown && (breakdown.crust > 0 || breakdown.extras > 0 || flavorIds.length > 1) && (
          <dl className="mx-4 mb-6 space-y-1 rounded-xl bg-paper p-3 text-[0.85rem] md:mx-5">
            <div className="flex justify-between"><dt className="text-ink-2">{flavorIds.length > 1 ? `${flavorIds.length} sabores` : 'Pizza'}</dt><dd className="">{brl(breakdown.base)}</dd></div>
            {breakdown.crust > 0 && <div className="flex justify-between"><dt className="text-ink-2">Borda</dt><dd className="">+ {brl(breakdown.crust)}</dd></div>}
            {breakdown.extras > 0 && <div className="flex justify-between"><dt className="text-ink-2">Extras</dt><dd className="">+ {brl(breakdown.extras)}</dd></div>}
          </dl>
        )}
      </>
    ),
    footer: <Footer qty={qty} setQty={setQty} total={breakdown ? breakdown.unit * qty : null} onSubmit={submit} editing={!!item} />,
  };
}

/* ---------------------------------------------------------------- Simples */
function useSimpleBuilder({ product, item, cat, onDone }: { product: Product; item?: CartItem; cat: Catalog; onDone: (it: Omit<CartItem, 'id'>) => void }) {
  const init = item?.choice.kind === 'simple' ? item.choice : null;
  const [option, setOption] = useState<string | null>(init?.option ?? (product.options.length === 1 ? product.options[0] : null));
  const [notes, setNotes] = useState(item?.notes ?? '');
  const [qty, setQty] = useState(item?.quantity ?? 1);
  const [missing, setMissing] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const price = simplePrice(product, cat);

  const submit = () => {
    if (product.options.length && !option) {
      setMissing(true);
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onDone({ choice: { kind: 'simple', productId: product.id, option }, quantity: qty, notes: notes.trim() });
  };

  return {
    body: (
      <>
        <Header product={product} cat={cat} />
        {product.options.length > 0 && (
          <div ref={ref}>
            <OptionGroup title="Escolha uma opção" hint="Escolha 1 opção" required done={!!option} error={missing && !option}>
              {product.options.map((o) => (
                <Choice key={o} type="radio" name="opcao" checked={option === o} onChange={() => (setOption(o), setMissing(false))} label={o} />
              ))}
            </OptionGroup>
          </div>
        )}
        <Notes value={notes} onChange={setNotes} placeholder="Alguma observação?" />
      </>
    ),
    footer: <Footer qty={qty} setQty={setQty} total={price != null ? price * qty : null} onSubmit={submit} editing={!!item} />,
  };
}

function Notes({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div className="px-4 pb-6 pt-5 md:px-5">
      <label htmlFor="obs-item" className="flex items-baseline justify-between text-[0.95rem] font-semibold">
        Alguma observação?
        <span className="text-[0.75rem] font-normal text-ink-3">{value.length}/140</span>
      </label>
      <textarea id="obs-item" value={value} maxLength={140} rows={2} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="input mt-2 h-auto resize-none py-2.5" />
    </div>
  );
}

function Footer({ qty, setQty, total, onSubmit, editing }: { qty: number; setQty: (n: number) => void; total: number | null; onSubmit: () => void; editing: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <Stepper value={qty} onChange={setQty} label="Quantidade" />
      <button type="button" onClick={onSubmit} className="btn-primary h-12 flex-1 justify-between px-4">
        <span>{editing ? 'Salvar' : 'Adicionar'}<span className="hidden sm:inline">{editing ? ' alterações' : ' ao pedido'}</span></span>
        <span className="">{total != null ? brl(total) : ''}</span>
      </button>
    </div>
  );
}

type BuilderProps = { product: Product; item?: CartItem; cat: Catalog; onDone: (it: Omit<CartItem, 'id'>) => void; open: boolean; onClose: () => void };

function PizzaSheet({ open, onClose, ...p }: BuilderProps) {
  const { body, footer } = usePizzaBuilder(p);
  return <Sheet open={open} onClose={onClose} label={p.product.name} footer={footer}>{body}</Sheet>;
}
function SimpleSheet({ open, onClose, ...p }: BuilderProps) {
  const { body, footer } = useSimpleBuilder(p);
  return <Sheet open={open} onClose={onClose} label={p.product.name} footer={footer}>{body}</Sheet>;
}
function NoPriceSheet({ open, onClose, product, cat }: BuilderProps) {
  return (
    <Sheet open={open} onClose={onClose} label={product.name}>
      <Header product={product} cat={cat} />
      <p className="px-5 pb-8 text-[0.9rem] text-ink-2">Este item está sem preço cadastrado. Consulte a pizzaria pelo WhatsApp.</p>
    </Sheet>
  );
}

/** Folha de produto: decide entre montagem de pizza, produto simples ou item sem preço. */
export function ProductSheet() {
  const { catalog } = useCatalog();
  const { editing, closeProduct, add, replace, setCartOpen } = useCart();
  const toast = useToast();
  // mantém o último produto montado durante a animação de fechamento
  const [last, setLast] = useState(editing);
  if (editing && editing !== last) setLast(editing);
  const current = editing ?? last;
  if (!catalog || !current) return null;
  const { product, item } = current;
  const isPizza = catalog.categories.find((c) => c.id === product.categoryId)?.kind === 'pizza';
  const noPrice = isPizza ? Object.keys(product.sizePrices).length === 0 : product.price == null;

  const onDone = (it: Omit<CartItem, 'id'>) => {
    if (item) {
      replace(item.id, it);
      toast({ text: 'Item atualizado' });
    } else {
      add(it);
      toast({ text: `${it.quantity}x ${product.name} no pedido`, action: { label: 'Ver pedido', run: () => setCartOpen(true) } });
    }
    closeProduct();
  };
  const props: BuilderProps = { product, item, cat: catalog, onDone, open: !!editing, onClose: closeProduct };
  const key = product.id + (item?.id ?? '');
  if (noPrice) return <NoPriceSheet key={key} {...props} />;
  return isPizza ? <PizzaSheet key={key} {...props} /> : <SimpleSheet key={key} {...props} />;
}
