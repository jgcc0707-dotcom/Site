import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { brl, img } from '../data/brasita';
import { categories, drinks, photoFor } from '../data/menu';
import { useOrder } from '../order/Order';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const tabs = [...categories.map((c) => ({ id: c.id, label: c.title.replace('Pizzas ', '') })), { id: 'bebidas', label: 'Bebidas' }];

export function Menu() {
  const [tab, setTab] = useState(categories[0].id);
  const [q, setQ] = useState('');
  const { pick } = useOrder();
  const query = norm(q.trim());
  const cat = categories.find((c) => c.id === tab);

  const results = useMemo(() => {
    if (!query) return null;
    const pizzas = categories.flatMap((c) => c.items.filter((i) => norm(`${i.name} ${i.desc} ${i.n}`).includes(query)).map((i) => ({ i, c })));
    const ds = drinks.filter((d) => norm(`${d.name} ${d.desc}`).includes(query));
    return { pizzas, ds };
  }, [query]);

  const PizzaRow = ({ i, c }: { i: (typeof categories)[number]['items'][number]; c: (typeof categories)[number] }) => (
    <li>
      <button type="button" onClick={() => pick({ kind: 'pizza', item: i, category: c.title })} className="group flex h-full w-full items-start gap-4 rounded-2xl border border-ink/8 bg-white/70 p-4 text-left transition hover:-translate-y-0.5 hover:border-wine/40 hover:shadow-[0_20px_40px_-25px_rgba(20,8,7,0.6)]">
        {photoFor[i.name] ? (
          <img src={img(photoFor[i.name])} alt="" loading="lazy" className="h-16 w-16 shrink-0 rounded-xl object-cover" />
        ) : (
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-paper-2 font-display text-xl text-wine">{i.n}</span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block font-display text-xl uppercase leading-tight text-ink">
            {photoFor[i.name] && <span className="mr-1 text-wine">{i.n}.</span>}
            {i.name}
          </span>
          <span className="mt-1 line-clamp-2 block text-sm text-ink/60">{i.desc}</span>
          <span className="mt-2 block text-sm font-bold text-wine">
            {i.broto != null ? `Broto ${brl(i.broto)} · Grande ${brl(i.grande!)}` : 'Consulte o valor'}
          </span>
        </span>
        <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-wine text-paper transition group-hover:rotate-90 group-hover:bg-mustard group-hover:text-ink">
          <Plus className="h-4 w-4" />
        </span>
      </button>
    </li>
  );
  const DrinkRow = ({ d }: { d: (typeof drinks)[number] }) => (
    <li>
      <button type="button" onClick={() => pick({ kind: 'drink', item: d })} className="group flex w-full items-center gap-4 rounded-2xl border border-ink/8 bg-white/70 p-4 text-left transition hover:border-wine/40">
        <span className="min-w-0 flex-1">
          <span className="block font-bold">{d.name}</span>
          {d.desc && <span className="block text-sm text-ink/60">{d.desc}</span>}
        </span>
        <span className="font-bold tabular-nums text-wine">{brl(d.price)}</span>
        <span aria-hidden className="grid h-9 w-9 place-items-center rounded-full bg-wine text-paper group-hover:bg-mustard group-hover:text-ink">
          <Plus className="h-4 w-4" />
        </span>
      </button>
    </li>
  );

  return (
    <section id="cardapio" className="scroll-mt-16 bg-paper py-24 sm:py-32" aria-labelledby="cardapio-t">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.35em] text-wine">Cardápio</p>
            <h2 id="cardapio-t" className="mt-3 font-display text-[clamp(3rem,8vw,6.5rem)] uppercase leading-[0.9] text-ink">
              O que vai <span className="text-wine">ser hoje?</span>
            </h2>
            <p className="mt-3 text-ink/65">Toque no sabor, escolha o tamanho e monte seu pedido. Ele chega pronto no nosso WhatsApp.</p>
          </div>
          <div className="relative w-full lg:w-80">
            <label htmlFor="busca" className="sr-only">Buscar sabor ou ingrediente</label>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" />
            <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor ou ingrediente" className="h-12 w-full rounded-full border-2 border-ink/10 bg-white pl-11 pr-10 outline-none focus:border-wine [&::-webkit-search-cancel-button]:hidden" />
            {q && (
              <button type="button" aria-label="Limpar busca" onClick={() => setQ('')} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-ink/50">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {!results && (
          <div role="group" aria-label="Categorias" className="no-scrollbar sticky top-16 z-20 -mx-5 mt-10 flex gap-2 overflow-x-auto bg-paper/95 px-5 py-3 backdrop-blur sm:mx-0 sm:px-0">
            {tabs.map((t) => (
              <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className="relative shrink-0 rounded-full px-5 py-2.5 text-sm font-bold">
                {tab === t.id && <motion.span layoutId="tab" className="absolute inset-0 rounded-full bg-wine" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className={`relative ${tab === t.id ? 'text-paper' : 'text-ink/65 hover:text-ink'}`}>{t.label}</span>
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={results ? `q-${query}` : tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-6">
            {results ? (
              <>
                <p aria-live="polite" className="mb-4 text-sm text-ink/60">{results.pizzas.length + results.ds.length} resultado(s)</p>
                <ul className="grid gap-3 md:grid-cols-2">
                  {results.pizzas.map(({ i, c }) => (
                    <PizzaRow key={`${c.id}-${i.n}-${i.name}`} i={i} c={c} />
                  ))}
                  {results.ds.map((d) => (
                    <DrinkRow key={d.name} d={d} />
                  ))}
                </ul>
              </>
            ) : cat ? (
              <>
                <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-3xl uppercase">{cat.title}</h3>
                  <span className="text-sm font-semibold text-ink/55">{cat.items.length} sabores · {cat.subtitle}</span>
                </div>
                <ul className="grid gap-3 md:grid-cols-2">
                  {cat.items.map((i) => (
                    <PizzaRow key={`${i.n}-${i.name}`} i={i} c={cat} />
                  ))}
                </ul>
              </>
            ) : (
              <ul className="grid gap-3 md:grid-cols-2">
                {drinks.map((d) => (
                  <DrinkRow key={d.name} d={d} />
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
