import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Plus, Search, X } from 'lucide-react';
import { useId, useState } from 'react';
import { adicionais, bebidas, borda, brand, brl, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Folio, Frame, Logo } from '../ui/Brand';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

const tabs = [
  { id: 'pizzas', label: 'Especialidades', folio: 1 },
  { id: 'extras', label: 'Borda e adicionais', folio: 2 },
  { id: 'bebidas', label: 'Bebidas', folio: 3 },
] as const;
type Tab = (typeof tabs)[number]['id'];

/** Linha no padrão do cardápio impresso: código, NOME, descrição em itálico e preço. */
function Row({ code, name, desc, price, action }: { code: string; name: string; desc?: string; price: number; action?: { label: string; onClick: () => void; icon?: 'plus' } }) {
  const body = (
    <>
      <span className="flex items-baseline gap-3">
        <span className="shrink-0 font-sans text-[0.62rem] font-medium tabular-nums tracking-[0.08em] text-paper/55">{code}</span>
        <span className="menu-title min-w-0 flex-1 text-[1.35rem] sm:text-[1.5rem]">{name}</span>
        <span className="shrink-0 font-sans text-[1.05rem] font-semibold tabular-nums">{brl(price)}</span>
      </span>
      {desc && <span className="mt-1.5 block pl-[3.1rem] pr-2 font-serif text-[0.98rem] italic leading-snug text-paper/75">{desc}</span>}
      {action && (
        <span className="label mt-3 flex items-center gap-2 pl-[3.1rem] text-paper/55 transition group-hover:text-paper">
          {action.label}
          {action.icon === 'plus' ? <Plus className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />}
        </span>
      )}
    </>
  );
  return action ? (
    <button type="button" onClick={action.onClick} className="group block w-full px-3 py-5 text-left transition hover:bg-paper/[0.06] sm:px-4">
      {body}
    </button>
  ) : (
    <div className="px-3 py-5 sm:px-4">{body}</div>
  );
}

/** O cardápio da casa, reproduzido como as páginas impressas. */
export function Carta() {
  const [tab, setTab] = useState<Tab>('pizzas');
  const [q, setQ] = useState('');
  const { openPizza, addDrink } = useOrder();
  const searchId = useId();
  const list = pizzas.filter((p) => !q.trim() || norm(`${p.code} ${p.name} ${p.desc}`).includes(norm(q.trim())));
  const current = tabs.find((t) => t.id === tab)!;

  return (
    <section id="cardapio" className="scroll-mt-16 bg-vinho px-3 py-16 text-paper sm:px-6 sm:py-24" aria-labelledby="cardapio-t">
      <Frame className="mx-auto max-w-6xl px-5 py-14 sm:px-14 sm:py-20">
        <div className="flex flex-col items-center text-center">
          <Logo size="lg" />
          <h2 id="cardapio-t" className="menu-title mt-12 text-[clamp(2rem,5vw,3.6rem)]">
            Especialidades {brand.name}
          </h2>
          <p className="mt-4 max-w-2xl font-serif text-lg italic leading-snug text-paper/85">{brand.intro}</p>
          <ul className="mt-6 space-y-1 font-serif text-[0.98rem] font-semibold">
            {brand.rules.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-col gap-5 border-b border-paper/25 md:flex-row md:items-end md:justify-between">
          <div role="tablist" aria-label="Seções do cardápio" className="no-scrollbar -mb-px flex gap-7 overflow-x-auto">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                aria-controls="cardapio-painel"
                onClick={() => setTab(t.id)}
                className={`label relative shrink-0 pb-4 transition ${tab === t.id ? 'text-paper' : 'text-paper/50 hover:text-paper'}`}
              >
                {t.label}
                {tab === t.id && <motion.span layoutId="carta-tab" className="absolute inset-x-0 bottom-0 h-[2px] bg-paper" />}
              </button>
            ))}
          </div>
          {tab === 'pizzas' && (
            <div className="relative mb-3 md:w-72">
              <label htmlFor={searchId} className="sr-only">Buscar sabor ou ingrediente</label>
              <Search aria-hidden className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-paper/55" />
              <input
                id={searchId}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Buscar sabor ou ingrediente"
                className="w-full border-b border-paper/30 bg-transparent py-2 pl-7 pr-7 font-sans text-sm text-paper outline-none placeholder:text-paper/45 focus:border-paper [&::-webkit-search-cancel-button]:hidden"
              />
              {q && (
                <button type="button" aria-label="Limpar busca" onClick={() => setQ('')} className="absolute right-0 top-1/2 -translate-y-1/2 text-paper/60">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>

        <div id="cardapio-painel" role="tabpanel" aria-label={current.label}>
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
              {tab === 'pizzas' &&
                (list.length ? (
                  <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
                    {list.map((p) => (
                      <li key={p.code} className="border-b border-paper/12">
                        <Row code={p.code} name={p.name} desc={p.desc} price={p.price} action={{ label: 'Montar pizza', onClick: () => openPizza(p.code) }} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="py-14 text-center font-serif text-lg italic text-paper/75">Nenhum sabor encontrado para "{q}".</p>
                ))}

              {tab === 'extras' && (
                <div className="mt-4 grid gap-x-10 md:grid-cols-2">
                  <div>
                    <h3 className="menu-title mt-6 px-3 text-3xl sm:px-4">Borda</h3>
                    <Row code={borda.code} name={borda.name} price={borda.price} />
                  </div>
                  <div>
                    <h3 className="menu-title mt-6 px-3 text-3xl sm:px-4">
                      Personalize sua pizza <span className="text-base">(adicionais)</span>
                    </h3>
                    <ul>
                      {adicionais.map((a) => (
                        <li key={a.code} className="border-b border-paper/12 last:border-0">
                          <Row code={a.code} name={a.name} price={a.price} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="px-3 pt-6 font-serif italic text-paper/70 sm:px-4 md:col-span-2">Borda e adicionais são escolhidos ao montar a sua pizza.</p>
                </div>
              )}

              {tab === 'bebidas' && (
                <ul className="mt-4 grid gap-x-10 md:grid-cols-2">
                  {bebidas.map((b) => (
                    <li key={b.code} className="border-b border-paper/12">
                      <Row code={b.code} name={`${b.name}${b.note ? ` (${b.note})` : ''}`} price={b.price} action={{ label: 'Adicionar ao pedido', onClick: () => addDrink(b.code), icon: 'plus' }} />
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex justify-center">
          <Folio n={current.folio} />
        </div>
      </Frame>
    </section>
  );
}
