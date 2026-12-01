import { AnimatePresence, motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { useState } from 'react';
import { adicionais, bebidas, borda, brand, brl, img, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const tabs = [
  { id: 'pizzas', label: 'Especialidades' },
  { id: 'extras', label: 'Borda e adicionais' },
  { id: 'bebidas', label: 'Bebidas' },
] as const;

export type Tab = (typeof tabs)[number]['id'];
export function Menu({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  const [q, setQ] = useState('');
  const { openPizza, addDrink } = useOrder();
  const list = pizzas.filter((p) => !q.trim() || norm(`${p.name} ${p.desc} ${p.code}`).includes(norm(q.trim())));

  return (
    <section id="cardapio" className="scroll-mt-16 bg-noir py-20 text-cream sm:py-32" aria-labelledby="cardapio-t">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:items-end">
          <div>
            <p className="font-brush text-3xl text-mel">Cardápio</p>
            <h2 id="cardapio-t" className="mt-2 font-poster tracking-wide text-[clamp(2.8rem,6vw,4.6rem)] leading-none">Especialidades La Fratelli</h2>
          </div>
          <ul className="space-y-1 text-sm text-cream/70 md:text-right">
            {brand.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-b border-cream/20 md:flex-row md:items-end md:justify-between">
          <div role="group" aria-label="Categorias" className="no-scrollbar -mb-px flex gap-7 overflow-x-auto">
            {tabs.map((t) => (
              <button key={t.id} type="button" aria-pressed={tab === t.id} onClick={() => setTab(t.id)} className={`relative shrink-0 pb-3 text-sm font-semibold uppercase tracking-[0.14em] transition ${tab === t.id ? 'text-cream' : 'text-cream/45 hover:text-cream'}`}>
                {t.label}
                {tab === t.id && <motion.span layoutId="tab" className="absolute inset-x-0 bottom-0 h-0.5 bg-mel" />}
              </button>
            ))}
          </div>
          {tab === 'pizzas' && (
            <div className="relative mb-3 md:w-72">
              <label htmlFor="busca" className="sr-only">Buscar sabor ou ingrediente</label>
              <Search aria-hidden className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/45" />
              <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor ou ingrediente" className="w-full border-b border-cream/25 bg-transparent py-2 pl-7 pr-7 text-sm outline-none focus:border-mel [&::-webkit-search-cancel-button]:hidden" />
              {q && (
                <button type="button" aria-label="Limpar busca" onClick={() => setQ('')} className="absolute right-0 top-1/2 -translate-y-1/2 text-cream/50">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={tab + q} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            {tab === 'pizzas' && (
              <ul className="grid gap-x-12 md:grid-cols-2">
                {list.map((p, i) => (
                  <motion.li key={p.code} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: Math.min(i, 8) * 0.03 }} className="border-b border-cream/12">
                    <button type="button" onClick={() => openPizza(p.code)} className="group grid w-full grid-cols-[4.5rem_minmax(0,1fr)] gap-4 py-6 text-left sm:grid-cols-[5.5rem_minmax(0,1fr)]">
                      <span className="relative block aspect-square overflow-hidden">
                        <img src={img(p.photo)} alt={`${p.name} (imagem ilustrativa)`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-baseline gap-3">
                          <span className="text-[0.68rem] tracking-[0.1em] text-cream/45">{p.code}</span>
                          <span className="min-w-0 flex-1 font-poster tracking-wide text-[1.8rem] leading-none transition group-hover:text-mel">{p.name}</span>
                          <span className="shrink-0 font-poster text-2xl text-mel tabular-nums">{brl(p.price)}</span>
                        </span>
                        <span className="mt-2 block text-sm leading-snug text-cream/65">{p.desc}</span>
                        <span className="mt-3 inline-block text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-mel opacity-70 transition group-hover:opacity-100">Montar e adicionar →</span>
                      </span>
                    </button>
                  </motion.li>
                ))}
                {list.length === 0 && <li className="py-12 text-cream/60">Nenhum sabor encontrado.</li>}
              </ul>
            )}
            {tab === 'extras' && (
              <div className="grid gap-14 py-10 md:grid-cols-2">
                <div>
                  <h3 className="font-poster tracking-wide text-3xl">Borda</h3>
                  <p className="mt-4 flex justify-between border-b border-cream/12 py-3"><span><span className="mr-3 text-xs text-cream/45">{borda.code}</span>{borda.name}</span><span className="tabular-nums">{brl(borda.price)}</span></p>
                </div>
                <div>
                  <h3 className="font-poster tracking-wide text-3xl">Personalize sua pizza <span className="text-base text-cream/55">(adicionais)</span></h3>
                  <ul className="mt-4">
                    {adicionais.map((a) => (
                      <li key={a.code} className="flex justify-between border-b border-cream/12 py-3"><span><span className="mr-3 text-xs text-cream/45">{a.code}</span>{a.name}</span><span className="tabular-nums">{brl(a.price)}</span></li>
                    ))}
                  </ul>
                </div>
                <p className="text-sm text-cream/60 md:col-span-2">Escolha borda e adicionais ao montar cada pizza.</p>
              </div>
            )}
            {tab === 'bebidas' && (
              <ul className="mx-auto max-w-2xl py-6">
                {bebidas.map((b) => (
                  <li key={b.code} className="flex items-center justify-between gap-4 border-b border-cream/12 py-4">
                    <span>
                      <span className="mr-3 text-xs text-cream/45">{b.code}</span>
                      <span className="font-poster tracking-wide text-xl">{b.name}</span> {b.note && <span className="text-sm text-cream/60">({b.note})</span>}
                    </span>
                    <span className="flex items-center gap-5">
                      <span className="tabular-nums">{brl(b.price)}</span>
                      <button type="button" onClick={() => addDrink(b.code)} aria-label={`Adicionar ${b.name}${b.note ? ` ${b.note}` : ''}`} className="border border-cream px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.12em] transition hover:bg-mel hover:text-noir">
                        Adicionar
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </AnimatePresence>
        <p className="mt-8 text-xs text-cream/50">Fotos meramente ilustrativas, a serem substituídas pelas fotos oficiais da pizzaria.</p>
      </div>
    </section>
  );
}
