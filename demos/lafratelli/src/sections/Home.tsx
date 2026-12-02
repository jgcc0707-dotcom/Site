import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Bike, ChefHat, ChevronRight, Clock, CookingPot, CupSoda, Instagram, Layers, Plus, Search, Sparkles, Wheat, X, type LucideIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { adicionais, bebidas, borda, brand, brl, img, pizzas, type Pizza } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { SectionTitle } from '../ui/Brand';

const reveal = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 }, transition: { duration: 0.6, ease: [0.2, 0.8, 0.2, 1] } } as const;
const minPrice = Math.min(...pizzas.map((p) => p.price));
const minDrink = Math.min(...bebidas.map((b) => b.price));

/* ------------------------------------------------------------ faixa de diferenciais */

const benefits: { Icon: LucideIcon; t: string; s: string }[] = [
  { Icon: Wheat, t: 'Longa fermentação', s: 'Massa com tempo para sabor e qualidade' },
  { Icon: ChefHat, t: 'Artesanal', s: 'Pizzas produzidas artesanalmente' },
  { Icon: CookingPot, t: 'Molho artesanal', s: 'Molho artesanal de tomate' },
  { Icon: Layers, t: 'Até 2 sabores', s: 'Vale o sabor de maior preço' },
  { Icon: Bike, t: 'Apenas delivery', s: `${brand.schedule.label} · ${brand.schedule.closedLabel.toLowerCase()}` },
];

export function Benefits() {
  return (
    <section className="px-4 pb-6" aria-label="Diferenciais">
      <ul className="card mx-auto grid max-w-[1200px] grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
        {benefits.map(({ Icon, t, s }, i) => (
          <li key={t} className={`flex items-center gap-3 px-5 py-5 lg:border-l lg:first:border-l-0 lg:border-noite-line ${i === 4 ? 'col-span-2 sm:col-span-1' : ''} max-lg:border-b max-lg:border-noite-line`}>
            <Icon className="h-9 w-9 shrink-0 text-vinho-vivo" strokeWidth={1.4} />
            <span>
              <span className="block font-display text-[0.82rem] font-semibold uppercase leading-tight">{t}</span>
              <span className="mt-0.5 block text-[0.72rem] leading-snug text-creme/60">{s}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ------------------------------------------------------------ card de pizza */

const badgeColor = { red: 'bg-vinho', green: 'bg-[#2E9E46]' } as const;

export function PizzaCard({ p, badge }: { p: Pizza; badge?: { t: string; c: keyof typeof badgeColor } }) {
  const { openPizza } = useOrder();
  return (
    <article className="card group flex h-full flex-col p-3 transition duration-300 hover:-translate-y-1 hover:border-ouro/50">
      <div className="relative overflow-hidden rounded-md">
        {badge && <span className={`absolute left-2 top-2 z-10 rounded px-1.5 py-0.5 font-display text-[0.62rem] font-semibold uppercase tracking-[0.04em] ${badgeColor[badge.c]}`}>{badge.t}</span>}
        <img src={img(p.photo)} alt={`${p.name} (imagem ilustrativa)`} loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-700 group-hover:scale-110" />
      </div>
      <h3 className="title mt-3 text-center text-[0.98rem]">{p.name}</h3>
      <p className="mt-1.5 line-clamp-2 flex-1 text-center text-[0.72rem] leading-snug text-creme/65">{p.desc}</p>
      <div className="mt-3 flex items-center justify-between gap-2 px-1">
        <span className="font-sans text-[0.62rem] font-medium tabular-nums text-creme/45">{p.code}</span>
        <span className="font-display text-lg font-semibold tabular-nums">{brl(p.price)}</span>
      </div>
      <button type="button" onClick={() => openPizza(p.code)} className="mt-2.5 h-9 rounded bg-ouro font-display text-[0.8rem] font-semibold uppercase tracking-[0.04em] text-noite transition hover:bg-ouro-soft">
        Pedir agora
      </button>
    </article>
  );
}

/* ------------------------------------------------------------ especialidades em destaque */

const featured: { code: string; badge?: { t: string; c: keyof typeof badgeColor } }[] = [
  { code: 'PZ113', badge: { t: 'Da casa', c: 'red' } },
  { code: 'PZ108', badge: { t: 'Sem carne', c: 'green' } },
  { code: 'PZ101' },
  { code: 'PZ110' },
  { code: 'PZ104', badge: { t: 'Sem carne', c: 'green' } },
  { code: 'PZ112' },
];

export function Popular() {
  return (
    <section id="especialidades" className="scroll-mt-20 px-4 py-8" aria-labelledby="especialidades-t">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center justify-between gap-4">
          <SectionTitle id="especialidades-t" a="Nossas" b="especialidades" />
          <a href="#cardapio" className="flex shrink-0 items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.06em] hover:text-ouro">
            Ver todas <ArrowRight className="h-4 w-4 text-ouro" />
          </a>
        </div>
        <ul className="no-scrollbar -mx-4 mt-5 flex snap-x scroll-pl-4 gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {featured.map(({ code, badge }) => (
            <li key={code} className="w-[58vw] shrink-0 snap-start sm:w-auto">
              <PizzaCard p={pizzas.find((p) => p.code === code)!} badge={badge} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ "super saver deals" → monte seu pedido (somas reais do cardápio) */

export function BuildDeals() {
  const items = [
    { t: 'Pizza + borda', photo: 'pizza-borda-tostada.webp', v: minPrice + borda.price },
    { t: 'Pizza + bebida 2L', photo: 'pizza-pepperoni.webp', v: minPrice + minDrink, drink: true },
    { t: 'Pizza 2 sabores', photo: 'cut-margherita.webp', v: minPrice, half: true },
  ];
  return (
    <section id="monte" className="scroll-mt-20 px-4 py-4" aria-labelledby="monte-t">
      <motion.div {...reveal} className="card relative mx-auto grid max-w-[1200px] overflow-hidden bg-[radial-gradient(ellipse_at_80%_50%,#3a1820,#221014_70%)] lg:grid-cols-[0.9fr_2fr]">
        <div className="p-6 sm:p-8">
          <h2 id="monte-t" className="title text-[clamp(1.8rem,3.4vw,2.4rem)]">
            Monte seu <span className="text-ouro">pedido!</span>
          </h2>
          <p className="mt-2 text-sm text-creme/75">Combine sua pizza com borda, adicionais e bebida.</p>
          <a href="#cardapio" className="btn-red mt-5 h-10 text-[0.8rem]">
            Ver cardápio <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <ul className="grid border-t border-noite-line sm:grid-cols-3 lg:border-l lg:border-t-0">
          {items.map((it, i) => (
            <li key={it.t} className={`flex items-center gap-4 p-5 ${i ? 'border-t border-noite-line sm:border-l sm:border-t-0' : ''}`}>
              <span className="relative shrink-0">
                <img src={img(it.photo)} alt="" loading="lazy" className="h-20 w-20 rounded-full object-cover ring-2 ring-noite-line" />
                {it.drink && <span className="absolute -bottom-1 -right-1 grid h-8 w-8 place-items-center rounded-full bg-vinho"><CupSoda className="h-4 w-4" /></span>}
              </span>
              <span>
                <span className="block font-display text-sm font-semibold uppercase">{it.t}</span>
                <span className="block text-xs text-creme/60">a partir de</span>
                <span className="block font-display text-[1.7rem] font-bold leading-tight text-ouro tabular-nums">{brl(it.v)}</span>
              </span>
            </li>
          ))}
        </ul>
        <p className="border-t border-noite-line px-6 py-2 text-[0.68rem] text-creme/45 lg:col-span-2 sm:px-8">Valores somados a partir do cardápio oficial, sem desconto. Imagens ilustrativas.</p>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------ explore nosso cardápio (círculos) */

type Tab = 'pizzas' | 'extras' | 'bebidas';

export function ExploreMenu({ onPick }: { onPick: (t: Tab) => void }) {
  const rail = useRef<HTMLUListElement>(null);
  const cats: { t: string; photo?: string; Icon?: LucideIcon; go: Tab }[] = [
    { t: 'Pizzas', photo: 'pizza-pepperoni.webp', go: 'pizzas' },
    { t: 'Dois sabores', photo: 'cut-margherita.webp', go: 'pizzas' },
    { t: 'Pizza da casa', photo: 'cut-calabresa.webp', go: 'pizzas' },
    { t: 'Borda', photo: 'pizza-borda-tostada.webp', go: 'extras' },
    { t: 'Adicionais', photo: 'queijo-derretendo.webp', go: 'extras' },
    { t: 'Bebidas', Icon: CupSoda, go: 'bebidas' },
  ];
  return (
    <section className="px-4 py-8" aria-labelledby="explore-t">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex items-center justify-between gap-4">
          <SectionTitle id="explore-t" a="Explore" b="nosso cardápio" />
          <a href="#cardapio" className="flex shrink-0 items-center gap-2 font-display text-xs font-medium uppercase tracking-[0.06em] hover:text-ouro">
            Ver cardápio <ArrowRight className="h-4 w-4 text-ouro" />
          </a>
        </div>
        <div className="relative mt-6">
          <ul ref={rail} className="no-scrollbar flex snap-x gap-6 overflow-x-auto pb-2 lg:grid lg:grid-cols-6 lg:overflow-visible">
            {cats.map((c) => (
              <li key={c.t} className="shrink-0 snap-start">
                <a href="#cardapio" onClick={() => onPick(c.go)} className="group block w-28 text-center sm:w-32 lg:mx-auto">
                  <span className="mx-auto grid aspect-square w-full place-items-center overflow-hidden rounded-full border-2 border-noite-line bg-noite-3 transition group-hover:border-ouro">
                    {c.photo ? <img src={img(c.photo)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /> : c.Icon && <c.Icon className="h-12 w-12 text-ouro" strokeWidth={1.3} />}
                  </span>
                  <span className="mt-3 block font-display text-sm font-semibold uppercase">{c.t}</span>
                </a>
              </li>
            ))}
          </ul>
          <button type="button" aria-label="Mais categorias" onClick={() => rail.current?.scrollBy({ left: 220, behavior: 'smooth' })} className="absolute -right-1 top-[38%] grid h-9 w-9 place-items-center rounded-full bg-noite-3 text-ouro lg:hidden">
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ cardápio completo */

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const tabs: [Tab, string][] = [
  ['pizzas', 'Especialidades'],
  ['extras', 'Borda e adicionais'],
  ['bebidas', 'Bebidas'],
];

export function FullMenu({ tab, setTab }: { tab: Tab; setTab: (t: Tab) => void }) {
  const [q, setQ] = useState('');
  const { addDrink } = useOrder();
  const list = pizzas.filter((p) => !q.trim() || norm(`${p.code} ${p.name} ${p.desc}`).includes(norm(q.trim())));

  return (
    <section id="cardapio" className="scroll-mt-20 px-4 py-8" aria-labelledby="cardapio-t">
      <div className="mx-auto max-w-[1200px]">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionTitle id="cardapio-t" a="Cardápio" b="completo" />
            <p className="mt-2 text-sm text-creme/65">{brand.rules.join(' ')}</p>
          </div>
          {tab === 'pizzas' && (
            <div className="relative md:w-72">
              <label htmlFor="busca" className="sr-only">Buscar sabor ou ingrediente</label>
              <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-creme/50" />
              <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor ou ingrediente" className="h-10 w-full rounded-md border border-noite-line bg-noite-2 pl-9 pr-9 text-sm outline-none placeholder:text-creme/40 focus:border-ouro [&::-webkit-search-cancel-button]:hidden" />
              {q && (
                <button type="button" aria-label="Limpar busca" onClick={() => setQ('')} className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center text-creme/60">
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          )}
        </div>

        <div role="tablist" aria-label="Seções do cardápio" className="no-scrollbar mt-5 flex gap-2 overflow-x-auto">
          {tabs.map(([id, l]) => (
            <button key={id} type="button" role="tab" aria-selected={tab === id} aria-controls="cardapio-painel" onClick={() => setTab(id)} className={`h-9 shrink-0 rounded-md px-4 font-display text-[0.8rem] font-semibold uppercase tracking-[0.04em] transition ${tab === id ? 'bg-vinho text-creme' : 'border border-noite-line bg-noite-2 text-creme/75 hover:text-creme'}`}>
              {l}
            </button>
          ))}
        </div>

        <div id="cardapio-painel" role="tabpanel" className="mt-5">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
              {tab === 'pizzas' &&
                (list.length ? (
                  <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                    {list.map((p) => (
                      <li key={p.code}>
                        <PizzaCard p={p} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="card p-10 text-center text-creme/70">Nenhum sabor encontrado para “{q}”.</p>
                ))}

              {tab === 'extras' && (
                <div className="grid gap-3 md:grid-cols-2">
                  <div className="card p-5">
                    <h3 className="title text-lg">Borda</h3>
                    <Line code={borda.code} name={borda.name} price={borda.price} />
                  </div>
                  <div className="card p-5">
                    <h3 className="title text-lg">Personalize sua pizza (adicionais)</h3>
                    {adicionais.map((a) => (
                      <Line key={a.code} code={a.code} name={a.name} price={a.price} />
                    ))}
                  </div>
                  <p className="text-sm text-creme/60 md:col-span-2">Borda e adicionais são escolhidos ao montar a sua pizza.</p>
                </div>
              )}

              {tab === 'bebidas' && (
                <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {bebidas.map((b) => (
                    <li key={b.code} className="card flex flex-col items-center p-4 text-center">
                      <span className="grid h-20 w-20 place-items-center rounded-full bg-noite-3">
                        <CupSoda className="h-9 w-9 text-ouro" strokeWidth={1.3} />
                      </span>
                      <h3 className="title mt-3 text-[0.98rem]">{b.name}</h3>
                      <p className="mt-1 h-4 text-xs text-creme/60">{b.note}</p>
                      <p className="mt-2 font-display text-lg font-semibold tabular-nums">{brl(b.price)}</p>
                      <button type="button" onClick={() => addDrink(b.code)} aria-label={`Adicionar ${b.name}${b.note ? ` ${b.note}` : ''}`} className="mt-2.5 flex h-9 w-full items-center justify-center gap-1.5 rounded bg-ouro font-display text-[0.8rem] font-semibold uppercase text-noite transition hover:bg-ouro-soft">
                        <Plus className="h-4 w-4" /> Adicionar
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Line({ code, name, price }: { code: string; name: string; price: number }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-noite-line py-3 last:border-0">
      <span className="flex items-baseline gap-3">
        <span className="text-[0.62rem] tabular-nums text-creme/45">{code}</span>
        <span className="font-display font-medium uppercase">{name}</span>
      </span>
      <span className="font-display font-semibold tabular-nums text-ouro">+ {brl(price)}</span>
    </div>
  );
}

/* ------------------------------------------------------------ sobre + por que a La Fratelli */

const why: { Icon: LucideIcon; t: string; s: string }[] = [
  { Icon: ChefHat, t: 'Artesanal', s: 'Pizzas produzidas artesanalmente.' },
  { Icon: Clock, t: 'Longa fermentação', s: 'O tempo necessário para sabor e qualidade.' },
  { Icon: CookingPot, t: 'Molho artesanal', s: 'Molho de tomate e muçarela especial.' },
  { Icon: Sparkles, t: 'Do seu jeito', s: 'Até 2 sabores, borda e adicionais.' },
];

export function AboutWhy() {
  return (
    <section id="sobre" className="scroll-mt-20 px-4 py-8" aria-label="Sobre a La Fratelli">
      <motion.div {...reveal} className="card mx-auto grid max-w-[1200px] overflow-hidden lg:grid-cols-2">
        <div className="relative min-h-[300px] overflow-hidden">
          <img src={img('hero-forno-a-lenha.webp')} alt="" loading="lazy" className="absolute inset-y-0 right-0 h-full w-[70%] object-cover" />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,#221014_32%,rgba(34,16,20,0.75)_55%,rgba(34,16,20,0.1))]" />
          <div className="relative max-w-[19rem] p-6 sm:p-8">
            <p className="label text-vinho-vivo">Sobre nós</p>
            <h2 className="title mt-2 text-[1.7rem] leading-[1.05]">
              Feita com tempo,
              <br />
              servida do seu jeito.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-creme/75">{brand.story || brand.intro}</p>
            <p className="mt-4 font-brush text-2xl text-ouro">{brand.slogan}</p>
          </div>
          <span className="absolute bottom-2 right-3 text-[0.58rem] uppercase tracking-[0.12em] text-creme/45">Imagem ilustrativa</span>
        </div>
        <div className="border-t border-noite-line p-6 sm:p-8 lg:border-l lg:border-t-0">
          <h2 className="title text-[1.7rem]">
            Por que a <span className="text-ouro">La Fratelli?</span>
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
            {why.map(({ Icon, t, s }) => (
              <li key={t} className="text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border-2 border-vinho-vivo">
                  <Icon className="h-6 w-6" strokeWidth={1.5} />
                </span>
                <p className="mt-3 font-display text-[0.85rem] font-semibold uppercase leading-tight">{t}</p>
                <p className="mt-1 text-[0.72rem] leading-snug text-creme/60">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}

/* ------------------------------------------------------------ "stay updated" → Instagram oficial */

export function StayUpdated() {
  return (
    <section id="contato" className="relative mt-6 scroll-mt-20 overflow-hidden border-y border-noite-line bg-noite-2" aria-labelledby="contato-t">
      <Doodles />
      <div className="relative mx-auto flex max-w-[1200px] flex-col gap-5 px-4 py-7 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-4">
          <Instagram className="h-10 w-10 shrink-0 text-ouro" strokeWidth={1.3} />
          <div>
            <h2 id="contato-t" className="title text-[1.7rem]">
              Fique por <span className="text-ouro">dentro!</span>
            </h2>
            <p className="text-sm text-creme/75">{brand.instagramCall}</p>
          </div>
        </div>
        <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="group flex h-12 w-full overflow-hidden rounded-md md:w-[30rem]">
          <span className="flex flex-1 items-center truncate bg-creme px-4 text-sm text-noite/70">{brand.instagram.handle}</span>
          <span className="flex items-center bg-ouro px-5 font-display text-sm font-semibold uppercase text-noite transition group-hover:bg-ouro-soft">Seguir</span>
        </a>
      </div>
    </section>
  );
}

/** Desenhos de linha ao fundo, como nas faixas do modelo. */
export function Doodles() {
  return (
    <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full text-creme/[0.06]" preserveAspectRatio="xMidYMid slice" viewBox="0 0 1200 120" fill="none" stroke="currentColor" strokeWidth="1.5">
      {[60, 340, 880, 1140].map((x, i) => (
        <g key={x} transform={`translate(${x} ${i % 2 ? 70 : 50}) rotate(${i * 40})`}>
          <circle r="44" />
          <circle r="34" />
          <path d="M0-34V34M-34 0H34M-24-24L24 24M24-24L-24 24" />
          <circle cx="-14" cy="-8" r="5" />
          <circle cx="12" cy="14" r="5" />
        </g>
      ))}
    </svg>
  );
}
