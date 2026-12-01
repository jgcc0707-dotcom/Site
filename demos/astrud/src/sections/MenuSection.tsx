import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Reveal } from '../components/Brand';
import { menuCategories, menuItems, type MenuCategory } from '../data/menu';
import { useOpenDish } from '../order/DishModal';
import { brl } from '../order/OrderContext';

const asset = (f: string) => `${import.meta.env.BASE_URL}foto/${f}`;
const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function MenuSection() {
  const [cat, setCat] = useState<MenuCategory | 'todos'>('todos');
  const [q, setQ] = useState('');
  const openDish = useOpenDish();
  const list = useMemo(
    () =>
      menuItems.filter(
        (m) =>
          (cat === 'todos' || m.category === cat) &&
          (!q.trim() || norm([m.name, m.description, ...(m.details ?? [])].join(' ')).includes(norm(q.trim()))),
      ),
    [cat, q],
  );

  return (
    <section id="cardapio" className="scroll-mt-16 bg-cream py-24 sm:py-32" aria-labelledby="cardapio-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-tangerine-deep">Cardápio</p>
            <h2 id="cardapio-title" className="mt-4 font-logo text-5xl leading-[1.02] text-forest sm:text-6xl">
              Escolha, monte seu pedido <span className="text-tangerine-deep">e envie.</span>
            </h2>
            <p className="mt-4 max-w-xl text-forest/70">Preços do cardápio oficial. Toque em um item para ver os detalhes e adicionar ao pedido.</p>
          </Reveal>
          <div className="relative w-full lg:w-72">
            <label htmlFor="busca" className="sr-only">
              Buscar no cardápio
            </label>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest/45" />
            <input
              id="busca"
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar prato ou vinho"
              className="h-12 w-full rounded-full border border-forest/15 bg-white/70 pl-11 pr-10 text-sm outline-none transition focus:border-tangerine focus:ring-2 focus:ring-tangerine/30 [&::-webkit-search-cancel-button]:hidden"
            />
            {q && (
              <button type="button" aria-label="Limpar busca" onClick={() => setQ('')} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-forest/50">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <div role="group" aria-label="Categorias" className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0">
          {menuCategories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={cat === c.id}
              onClick={() => setCat(c.id)}
              className="relative shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition"
            >
              {cat === c.id && <motion.span layoutId="cat" className="absolute inset-0 rounded-full bg-forest" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
              <span className={`relative ${cat === c.id ? 'text-cream' : 'text-forest/70 hover:text-forest'}`}>{c.label}</span>
            </button>
          ))}
        </div>

        <p aria-live="polite" className="sr-only">
          {list.length} itens
        </p>

        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {list.map((m, i) => {
              const from = m.options ? Math.min(...m.options.map((o) => o.price)) : m.price ?? 0;
              return (
                <motion.li
                  key={m.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.45, delay: i * 0.05, ease: [0.2, 0.8, 0.2, 1] }}
                  className={m.featured ? 'sm:col-span-2 lg:col-span-2' : ''}
                >
                  <button
                    type="button"
                    onClick={() => openDish(m.id)}
                    className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl bg-white/60 text-left ring-1 ring-forest/10 transition duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(11,42,30,0.45)] hover:ring-tangerine/50"
                  >
                    <span className={`relative block overflow-hidden ${m.featured ? 'aspect-[16/8]' : 'aspect-[4/3]'}`}>
                      <img src={asset(m.image)} alt={`${m.name} (imagem ilustrativa)`} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-105" />
                      {m.featured && <span className="absolute left-4 top-4 rounded-full bg-tangerine px-3 py-1 text-[0.65rem] font-bold uppercase tracking-[0.18em] text-forest-deep">Destaque</span>}
                      <span className="absolute bottom-3 right-3 rounded-full bg-forest-night/60 px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[0.16em] text-cream/85 backdrop-blur">Ilustrativa</span>
                    </span>
                    <span className="flex flex-1 items-end justify-between gap-4 p-5">
                      <span>
                        <span className="block font-logo text-2xl leading-tight text-forest">{m.name}</span>
                        {m.description && <span className="mt-1 block text-sm text-forest/65">{m.description}</span>}
                        <span className="mt-2 block text-sm font-semibold text-tangerine-deep">
                          {m.options ? `a partir de ${brl(from)}` : brl(from)}
                        </span>
                      </span>
                      <span aria-hidden className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-forest/20 text-forest transition duration-500 group-hover:rotate-90 group-hover:border-tangerine group-hover:bg-tangerine">
                        <Plus className="h-4 w-4" />
                      </span>
                    </span>
                  </button>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
        {list.length === 0 && (
          <p className="py-16 text-center text-forest/60">
            Nenhum item encontrado.{' '}
            <button type="button" className="font-semibold text-forest underline" onClick={() => (setQ(''), setCat('todos'))}>
              Limpar filtros
            </button>
          </p>
        )}
      </div>
    </section>
  );
}
