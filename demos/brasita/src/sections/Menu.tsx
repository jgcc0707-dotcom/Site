import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { img } from '../data/brasita';
import { categories, drinks } from '../data/menu';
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

  const money = (n: number) => n.toFixed(2).replace('.', ',');
  const PizzaRow = ({ i, c }: { i: (typeof categories)[number]['items'][number]; c: (typeof categories)[number] }) => (
    <li className="border-b border-dashed border-ink/20">
      <button type="button" onClick={() => pick({ kind: 'pizza', item: i, category: c.title })} className="group grid w-full grid-cols-[2.2rem_minmax(0,1fr)] gap-x-3 py-4 sm:grid-cols-[2.6rem_minmax(0,1fr)_auto] text-left">
        <span className="font-display text-2xl leading-none text-wine">{i.n}</span>
        <span className="min-w-0">
          <span className="flex items-baseline gap-2">
            <span className="font-display text-xl uppercase leading-tight text-ink transition group-hover:text-wine">{i.name}</span>
            <span aria-hidden className="mb-1 hidden flex-1 border-b-2 border-dotted border-ink/25 sm:block" />
          </span>
          <span className="mt-1 block text-sm leading-snug text-ink/65">{i.desc}</span>
          <span className="mt-2 flex gap-4 text-sm font-bold tabular-nums sm:hidden">
            {i.broto != null ? (
              <>
                <span>Broto {money(i.broto)}</span>
                <span className="text-wine">Grande {money(i.grande!)}</span>
              </>
            ) : (
              <span className="font-semibold text-ink/55">Consulte o valor</span>
            )}
          </span>
        </span>
        <span className="hidden gap-3 self-start pt-1 text-right font-bold tabular-nums text-ink sm:flex sm:gap-5">
          {i.broto != null ? (
            <>
              <span className="w-14 sm:w-16">{money(i.broto)}</span>
              <span className="w-14 text-wine sm:w-16">{money(i.grande!)}</span>
            </>
          ) : (
            <span className="text-xs font-semibold text-ink/55">consulte</span>
          )}
        </span>
      </button>
    </li>
  );
  const DrinkRow = ({ d }: { d: (typeof drinks)[number] }) => (
    <li className="border-b border-dashed border-ink/20">
      <button type="button" onClick={() => pick({ kind: 'drink', item: d })} className="group flex w-full items-baseline gap-3 py-4 text-left">
        <span className="min-w-0">
          <span className="block font-display text-xl uppercase text-ink group-hover:text-wine">{d.name}</span>
          {d.desc && <span className="block text-sm text-ink/60">{d.desc}</span>}
        </span>
        <span aria-hidden className="flex-1 border-b-2 border-dotted border-ink/25" />
        <span className="font-bold tabular-nums">{money(d.price)}</span>
      </button>
    </li>
  );
  const banner: Record<string, string> = { tradicionais: 'menu-palmito.webp', prime: 'lombo-prime.webp', doces: 'pizza-ferrero.webp' };
  const Head = () => (
    <div className="mb-1 hidden grid-cols-[2.6rem_minmax(0,1fr)_auto] gap-x-3 border-b-2 border-ink pb-2 text-xs font-bold uppercase text-ink/60 sm:grid">
      <span>Nº</span>
      <span>Sabor</span>
      <span className="flex gap-5 text-right">
        <span className="w-16">Broto</span>
        <span className="w-16 text-wine">Grande</span>
      </span>
    </div>
  );

  return (
    <section id="cardapio" className="scroll-mt-16 bg-paper py-24 sm:py-32" aria-labelledby="cardapio-t">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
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
              <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className="relative shrink-0 px-4 py-2.5 font-display text-lg uppercase">
                {tab === t.id && <motion.span layoutId="tab" className="absolute inset-x-2 bottom-0 h-1 bg-wine" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className={`relative ${tab === t.id ? 'text-wine' : 'text-ink/55 hover:text-ink'}`}>{t.label}</span>
              </button>
            ))}
          </div>
        )}

        <AnimatePresence mode="wait">
          <motion.div key={results ? `q-${query}` : tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="mt-6">
            {results ? (
              <>
                <p aria-live="polite" className="mb-4 text-sm text-ink/60">{results.pizzas.length + results.ds.length} resultado(s)</p>
                <Head />
                <ul>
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
                {banner[cat.id] && (
                  <img src={img(banner[cat.id])} alt={`Pizza da categoria ${cat.title}`} loading="lazy" className="mb-8 aspect-[21/8] w-full object-cover" />
                )}
                <div className="mb-6 flex flex-wrap items-end justify-between gap-2 border-b-4 border-wine pb-3">
                  <h3 className="font-display text-[clamp(2.2rem,5vw,3.5rem)] uppercase leading-none">{cat.title}</h3>
                  <span className="text-sm font-semibold text-ink/60">{cat.items.length} sabores · {cat.subtitle}</span>
                </div>
                <Head />
                <ul className="columns-1">
                  {cat.items.map((i) => (
                    <PizzaRow key={`${i.n}-${i.name}`} i={i} c={cat} />
                  ))}
                </ul>
              </>
            ) : (
              <ul className="mx-auto max-w-3xl">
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
