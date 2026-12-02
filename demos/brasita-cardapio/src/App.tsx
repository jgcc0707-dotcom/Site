import { Bike, Check, ChevronRight, Navigation, Clock, MapPin, MessageCircle, Phone, Plus, Instagram, Search, Share2, ShoppingBag, Star, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useBag } from './bag';
import { Checkout } from './Checkout';
import { brl, casa, days, drinks, img, mapsDirectionsUrl, mapsEmbedUrl, photos, pizzaCats, reviews, status as getStatus, today, type Pizza } from './data';
import { ProductSheet, type Product } from './ItemSheet';
import { Sheet } from './Sheet';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const cats = [...pizzaCats.map((c) => ({ id: c.id, label: c.title.replace('Pizzas ', '') })), { id: 'bebidas', label: 'Bebidas' }, { id: 'avaliacoes', label: 'Avaliações' }, { id: 'localizacao', label: 'Localização' }];
const OFFSET = 168;

const PREFIX = 'Massa de longa fermentação, molho de tomate especial da casa, ';
/** No card, omite o trecho comum a quase todos os sabores (a descrição completa aparece ao abrir). */
const shortDesc = (d: string) => (d.startsWith(PREFIX) ? d.slice(PREFIX.length).replace(/^./, (c) => c.toUpperCase()) : d);

function PizzaCard({ p, onOpen }: { p: Pizza; onOpen: () => void }) {
  const priced = p.broto != null && p.grande != null;
  return (
    <button type="button" onClick={onOpen} className="group grid h-full w-full grid-cols-[1fr_auto] gap-x-4 rounded-xl border border-linha bg-white px-4 py-3.5 text-left transition hover:border-tinta-3/50 hover:shadow-[0_2px_10px_-4px_rgba(26,15,14,0.15)] active:bg-fundo">
      <span className="flex items-baseline gap-2">
        <span className="w-5 shrink-0 text-[0.72rem] font-medium tabular-nums text-tinta-3">{p.n}</span>
        <span className="text-[0.97rem] font-semibold leading-snug">{p.name}</span>
      </span>
      {priced ? (
        <dl className="row-span-1 grid grid-cols-[auto_auto] items-baseline gap-x-2 text-right tabular-nums">
          <dt className="text-[0.64rem] font-medium uppercase tracking-[0.06em] text-tinta-3">Broto</dt>
          <dd className="text-[0.85rem]">{brl(p.broto!)}</dd>
          <dt className="text-[0.64rem] font-medium uppercase tracking-[0.06em] text-tinta-3">Grande</dt>
          <dd className="text-[0.85rem] font-semibold">{brl(p.grande!)}</dd>
        </dl>
      ) : (
        <span className="text-right text-[0.78rem] text-tinta-3">Sob consulta</span>
      )}
      <span className="mt-1.5 line-clamp-2 pl-7 text-[0.8rem] leading-snug text-tinta-3">{shortDesc(p.desc)}</span>
      <span className="flex items-end justify-end">
        {priced && (
          <span aria-hidden className="grid h-7 w-7 place-items-center rounded-full border border-linha text-vinho transition group-hover:border-vinho group-hover:bg-vinho group-hover:text-white">
            <Plus className="h-4 w-4" strokeWidth={2.4} />
          </span>
        )}
      </span>
    </button>
  );
}

function Stars({ small = false }: { small?: boolean }) {
  return (
    <span role="img" aria-label="5 de 5 estrelas" className="flex gap-0.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <Star key={i} className={`${small ? 'h-3.5 w-3.5' : 'h-4 w-4'} fill-mostarda text-mostarda`} />
      ))}
    </span>
  );
}

/** Sabores com foto real publicada pela Brasita. */
const vitrine = Object.keys(photos)
  .map((name) => {
    const cat = pizzaCats.find((c) => c.items.some((i) => i.name === name));
    const item = cat?.items.find((i) => i.name === name);
    return cat && item ? { cat, item, photo: photos[name] } : null;
  })
  .filter((v): v is NonNullable<typeof v> => !!v);

export default function App() {
  const bag = useBag();
  const [st, setSt] = useState(getStatus);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(cats[0].id);
  const [product, setProduct] = useState<Product | null>(null);
  const [productOpen, setProductOpen] = useState(false);
  const [info, setInfo] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [toast, setToast] = useState('');
  const [compact, setCompact] = useState(false);
  const chips = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const toastTimer = useRef<number>();
  const term = norm(q.trim());

  useEffect(() => {
    const t = setInterval(() => setSt(getStatus()), 60_000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCompact(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: `-${OFFSET + 8}px 0px -60% 0px` });
    cats.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [term]);
  useEffect(() => {
    chips.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [active]);

  const filtered = useMemo(
    () => ({
      pizzas: pizzaCats.map((c) => ({ ...c, items: c.items.filter((p) => !term || norm(`${p.n} ${p.name} ${p.desc}`).includes(term)) })),
      drinks: drinks.filter((d) => !term || norm(`${d.name} ${d.desc} ${d.options.join(' ')}`).includes(term)),
    }),
    [term],
  );
  const results = filtered.pizzas.reduce((n, c) => n + c.items.length, 0) + filtered.drinks.length;

  const notify = (t: string) => {
    setToast(t);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2400);
  };
  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - OFFSET, behavior: 'smooth' });
  };
  const open = (p: Product) => {
    setProduct(p);
    setProductOpen(true);
  };
  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ title: `Cardápio · ${casa.name}`, url: location.href });
      await navigator.clipboard.writeText(location.href);
      notify('Link do cardápio copiado');
    } catch {
      /* cancelado */
    }
  };
  const todayHours = casa.hours[today()];

  return (
    <>
      {/* ---------- capa ---------- */}
      <header>
        <div className="sm:mx-auto sm:max-w-[1100px] sm:px-4 sm:pt-4">
          <div className="relative h-[190px] overflow-hidden bg-vinho sm:h-[250px] sm:rounded-2xl">
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_50%,#A3121F,transparent_65%)]" />
            <img src={img('cut-morango.webp')} alt="Pizza de morango da Brasita" className="absolute -right-10 top-1/2 h-[150%] max-w-none -translate-y-1/2 sm:right-[6%] sm:h-[140%]" />
            <div aria-hidden className="absolute inset-y-0 left-0 z-[1] w-2/3 bg-gradient-to-r from-vinho via-vinho/70 to-transparent sm:hidden" />
            <img src={img('cut-kinder.webp')} alt="Pizza Kinder Bueno da Brasita" className="absolute right-[38%] top-[58%] hidden h-[110%] max-w-none -translate-y-1/2 sm:block" />
            <p className="absolute left-4 top-4 z-[2] max-w-[11rem] font-serif text-[1.6rem] leading-[1.05] text-white [text-shadow:0_1px_12px_rgba(0,0,0,0.35)] sm:left-8 sm:top-8 sm:max-w-none sm:text-[2.6rem]">
              Massa de longa<br />fermentação.
            </p>
            <button type="button" onClick={share} aria-label="Compartilhar cardápio" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-tinta shadow-sm transition hover:bg-white">
              <Share2 className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div ref={headRef} className="mx-auto max-w-[1100px] px-4">
          <div className="relative z-10 -mt-9 sm:pl-4">
            <img src={img('logo.webp')} alt="Brasita Pizza Delivery" width={150} height={150} className="h-[78px] w-[78px] rounded-full ring-4 ring-fundo" />
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:px-4">
            <div>
              <h1 className="text-[1.45rem] font-bold leading-tight">{casa.name}</h1>
              <p className={`mt-1 inline-flex items-center gap-1.5 text-[0.85rem] font-semibold ${st.open ? 'text-aberto' : 'text-vinho'}`}>
                <span className={`h-2 w-2 rounded-full ${st.open ? 'bg-aberto' : 'bg-vinho'}`} />
                {st.text}
              </p>
              <ul className="mt-0.5 flex flex-wrap items-center gap-y-1 text-[0.85rem] text-tinta-2 [&>li+li]:before:mx-2 [&>li+li]:before:text-tinta-3 [&>li+li]:before:content-['•']">
                <li className="inline-flex items-center gap-1">
                  <button type="button" onClick={() => goTo('avaliacoes')} className="inline-flex items-center gap-1 underline-offset-2 hover:underline">
                    <Star className="h-3.5 w-3.5 fill-mostarda text-mostarda" /> {casa.rating.value} <span className="text-tinta-3">({casa.rating.count} no Google)</span>
                  </button>
                </li>
                <li>Presidente Prudente – SP</li>
              </ul>
            </div>
            <button type="button" onClick={() => setInfo(true)} className="inline-flex items-center gap-1 self-start text-[0.85rem] font-semibold text-vinho sm:self-auto">
              Perfil da loja <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-linha bg-linha text-[0.8rem] sm:grid-cols-4">
            <li className="flex items-center gap-2 bg-white px-3 py-2.5"><Bike className="h-4 w-4 shrink-0 text-tinta-2" /> Delivery e retirada</li>
            <li className="flex items-center gap-2 bg-white px-3 py-2.5"><Clock className="h-4 w-4 shrink-0 text-tinta-2" /> {todayHours ? `Hoje ${todayHours[0]}–${todayHours[1]}` : 'Hoje fechado (quarta)'}</li>
            <li className="flex items-center gap-2 bg-white px-3 py-2.5"><MessageCircle className="h-4 w-4 shrink-0 text-tinta-2" /> Pedido pelo WhatsApp</li>
            <li className="bg-white"><a href={casa.phone.href} className="flex h-full items-center gap-2 px-3 py-2.5"><Phone className="h-4 w-4 shrink-0 text-tinta-2" /> {casa.phone.display}</a></li>
          </ul>
        </div>
      </header>

      {/* ---------- busca + categorias ---------- */}
      <nav aria-label="Categorias do cardápio" className="sticky top-0 z-30 mt-4 border-b border-linha bg-fundo/95 backdrop-blur">
        <div className="mx-auto max-w-[1100px] px-4 pt-3">
          <div className={`grid transition-[grid-template-rows,opacity] duration-200 ${compact ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`} aria-hidden={!compact}>
            <div className="overflow-hidden">
              <div className="flex items-center gap-3 pb-3">
                <img src={img('logo.webp')} alt="" className="h-9 w-9 rounded-full" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.92rem] font-bold leading-tight">{casa.name}</p>
                  <p className={`text-[0.72rem] font-medium ${st.open ? 'text-aberto' : 'text-vinho'}`}>{st.text}</p>
                </div>
                <button type="button" tabIndex={compact ? 0 : -1} onClick={share} aria-label="Compartilhar cardápio" className="grid h-9 w-9 place-items-center rounded-full border border-linha bg-white text-tinta-2">
                  <Share2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
          <div className="relative">
            <label htmlFor="busca" className="sr-only">Buscar no cardápio</label>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-3" />
            <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor, ingrediente ou número" autoComplete="off" className="h-10 w-full rounded-lg border border-linha bg-white pl-9 pr-9 outline-none placeholder:text-tinta-3 focus:border-tinta-3 [&::-webkit-search-cancel-button]:hidden" />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label="Limpar busca" className="absolute right-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-tinta-3">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div ref={chips} className="no-scrollbar -mx-4 mt-1 flex overflow-x-auto px-2">
            {cats.map((c) => (
              <button key={c.id} type="button" data-cat={c.id} onClick={() => goTo(c.id)} aria-current={active === c.id ? 'true' : undefined} className={`relative shrink-0 px-3 py-3 text-[0.88rem] transition ${active === c.id ? 'font-semibold text-tinta' : 'text-tinta-3'}`}>
                {c.label}
                <span className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-vinho transition-opacity ${active === c.id ? 'opacity-100' : 'opacity-0'}`} />
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="mx-auto grid max-w-[1100px] grid-cols-1 gap-8 px-4 pb-32 pt-5 lg:grid-cols-[minmax(0,1fr)_330px] lg:pb-16">
        <main className="min-w-0">
          {term && (
            <p role="status" className="mb-2 text-[0.85rem] text-tinta-2">
              {results ? `${results} ${results === 1 ? 'resultado' : 'resultados'} para “${q.trim()}”` : `Nenhum item encontrado para “${q.trim()}”. Tente outro sabor, ingrediente ou número.`}
            </p>
          )}

          {!term && vitrine.length > 0 && (
            <section aria-labelledby="t-vitrine" className="mb-9">
              <h2 id="t-vitrine" className="font-serif text-[1.75rem] leading-none">Veja de perto</h2>
              <ul className="no-scrollbar -mx-4 mt-3 flex snap-x gap-3 overflow-x-auto scroll-pl-4 px-4 pb-1 md:mx-0 md:grid md:grid-cols-3 md:px-0">
                {vitrine.map(({ cat, item, photo }) => (
                  <li key={item.name} className="w-[68%] shrink-0 snap-start sm:w-[40%] md:w-auto">
                    <button type="button" onClick={() => open({ kind: 'pizza', item, category: cat.title })} className="group block w-full overflow-hidden rounded-xl border border-linha bg-white text-left transition hover:border-tinta-3/50">
                      <span className="block aspect-[4/3] overflow-hidden bg-linha">
                        <img src={img(photo)} alt={`Pizza ${item.name}`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]" />
                      </span>
                      <span className="block p-3">
                        <span className="block text-[0.72rem] text-tinta-3">{cat.title}</span>
                        <span className="block text-[0.97rem] font-semibold">{item.name}</span>
                        {item.broto != null && <span className="mt-0.5 block text-[0.85rem] tabular-nums text-tinta-2">a partir de {brl(item.broto)}</span>}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {filtered.pizzas.map(
            (c) =>
              c.items.length > 0 && (
                <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className="mb-9">
                  <h2 id={`t-${c.id}`} className="flex items-baseline justify-between gap-3">
                    <span className="font-serif text-[1.75rem] leading-none">{c.title}</span>
                    <span className="shrink-0 text-[0.78rem] text-tinta-3">{c.items.length} {c.items.length === 1 ? 'sabor' : 'sabores'}</span>
                  </h2>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <p className="inline-flex rounded-md bg-mostarda-soft px-2 py-1 text-[0.78rem] font-medium tabular-nums text-tinta-2">{c.subtitle}</p>
                    {c.items.some((i) => i.desc.startsWith(PREFIX)) && <p className="text-[0.78rem] text-tinta-3">Massa de longa fermentação e molho de tomate especial da casa.</p>}
                  </div>
                  <ul className="mt-3 grid gap-3 md:grid-cols-2">
                    {c.items.map((p) => (
                      <li key={p.n + p.name}>
                        <PizzaCard p={p} onOpen={() => open({ kind: 'pizza', item: p, category: c.title })} />
                      </li>
                    ))}
                  </ul>
                </section>
              ),
          )}

          {filtered.drinks.length > 0 && (
            <section id="bebidas" aria-labelledby="t-bebidas" className="mb-9">
              <h2 id="t-bebidas" className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-[1.75rem] leading-none">Bebidas</span>
                <span className="text-[0.78rem] text-tinta-3">{filtered.drinks.length} itens</span>
              </h2>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {filtered.drinks.map((d) => (
                  <li key={d.name}>
                    <button type="button" onClick={() => open({ kind: 'drink', item: d })} className="flex h-full w-full items-center justify-between gap-3 rounded-xl border border-linha bg-white p-3 pl-4 text-left transition hover:border-tinta-3/60">
                      <span className="min-w-0">
                        <span className="block text-[0.95rem] font-semibold">{d.name}</span>
                        {d.desc && <span className="mt-0.5 line-clamp-2 block text-[0.8rem] leading-snug text-tinta-3">{d.desc}</span>}
                        <span className="mt-1 block text-[0.9rem] tabular-nums">{brl(d.price)}</span>
                      </span>
                      <span aria-hidden className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-linha text-vinho">+</span>
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {!term && (
            <section id="avaliacoes" aria-labelledby="t-avaliacoes" className="mb-9">
              <h2 id="t-avaliacoes" className="font-serif text-[1.75rem] leading-none">Avaliações no Google</h2>
              <div className="mt-3 flex items-center gap-4 rounded-xl border border-linha bg-white p-4">
                <p className="font-serif text-[3rem] leading-none tabular-nums">{casa.rating.value}</p>
                <div>
                  <Stars />
                  <p className="mt-1 text-[0.82rem] text-tinta-2">{casa.rating.count} avaliações no Google</p>
                </div>
                <a href={casa.maps} target="_blank" rel="noopener noreferrer" className="ml-auto hidden text-[0.85rem] font-semibold text-vinho hover:underline sm:block">Ver no Google</a>
              </div>
              <ul className="no-scrollbar -mx-4 mt-3 flex snap-x gap-3 overflow-x-auto scroll-pl-4 px-4 pb-1 md:mx-0 md:grid md:grid-cols-2 md:px-0">
                {reviews.map((r) => (
                  <li key={r.name} className="w-[82%] shrink-0 snap-start md:w-auto">
                    <figure className="flex h-full flex-col rounded-xl border border-linha bg-white p-4">
                      <Stars small />
                      <blockquote className="mt-2 flex-1 text-[0.9rem] leading-relaxed text-tinta">“{r.text}”</blockquote>
                      <figcaption className="mt-3 flex items-center gap-2.5 text-[0.8rem]">
                        <span aria-hidden className="grid h-8 w-8 place-items-center rounded-full bg-vinho text-[0.8rem] font-semibold text-white">{r.name[0]}</span>
                        <span>
                          <span className="block font-semibold">{r.name}</span>
                          <span className="text-tinta-3">via Google</span>
                        </span>
                      </figcaption>
                    </figure>
                  </li>
                ))}
              </ul>
              <a href={casa.maps} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-[0.85rem] font-semibold text-vinho hover:underline">
                Ver todas as avaliações no Google <ChevronRight className="h-4 w-4" />
              </a>
            </section>
          )}

          {!term && (
            <section id="localizacao" aria-labelledby="t-localizacao" className="mb-9">
              <h2 id="t-localizacao" className="font-serif text-[1.75rem] leading-none">Localização</h2>
              <div className="mt-3 overflow-hidden rounded-xl border border-linha bg-white">
                <div className="relative aspect-[16/10] bg-linha sm:aspect-[16/7]">
                  <iframe title={`Mapa: ${casa.name}`} src={mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen className="absolute inset-0 h-full w-full border-0" />
                </div>
                <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex gap-2 text-[0.88rem] text-tinta-2">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-vinho" />
                    <span>
                      <span className="block font-semibold text-tinta">{casa.address}</span>
                      {casa.cityLine}
                    </span>
                  </p>
                  <div className="flex gap-2">
                    <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-vinho px-4 text-[0.85rem] font-semibold text-white transition hover:bg-vinho-deep sm:flex-none">
                      <Navigation className="h-4 w-4" /> Como chegar
                    </a>
                    <a href={casa.maps} target="_blank" rel="noopener noreferrer" className="inline-flex h-10 flex-1 items-center justify-center rounded-lg border border-linha px-4 text-[0.85rem] font-semibold transition hover:border-tinta-3 sm:flex-none">
                      Abrir no Maps
                    </a>
                  </div>
                </div>
              </div>
            </section>
          )}

          <footer className="mt-12 border-t border-linha pt-6 text-[0.78rem] leading-relaxed text-tinta-3">
            <p>Preços conforme o site oficial da {casa.name}. Taxa de entrega e forma de pagamento são combinadas pelo WhatsApp na confirmação do pedido.</p>
            <p className="mt-2">{casa.address} · {casa.cityLine}</p>
          </footer>
        </main>

        <aside aria-label="Sua sacola" className="hidden lg:block">
          <div className="sticky top-[180px] rounded-xl border border-linha bg-white p-4">
            <h2 className="flex items-center gap-2 font-bold"><ShoppingBag className="h-[18px] w-[18px]" /> Sua sacola</h2>
            {bag.items.length === 0 ? (
              <p className="py-10 text-center text-[0.85rem] text-tinta-3">Sua sacola está vazia.<br />Escolha um sabor para começar.</p>
            ) : (
              <>
                <ul className="mt-3 max-h-[46vh] divide-y divide-linha overflow-y-auto">
                  {bag.items.map((i) => (
                    <li key={i.id} className="flex justify-between gap-3 py-2.5 text-[0.85rem]">
                      <span>
                        <span className="font-semibold tabular-nums">{i.qty}x</span> {i.title}
                        <span className="block text-[0.75rem] text-tinta-3">{i.details[0]}</span>
                      </span>
                      <span className="shrink-0 tabular-nums">{brl(i.unit * i.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-2 flex justify-between border-t border-linha pt-3 text-[0.95rem] font-semibold">
                  <span>Subtotal</span>
                  <span className="tabular-nums">{brl(bag.total)}</span>
                </div>
                <button type="button" onClick={() => setCheckout(true)} className="mt-3 h-11 w-full rounded-lg bg-vinho text-[0.92rem] font-semibold text-white transition hover:bg-vinho-deep">
                  Ver sacola e finalizar
                </button>
              </>
            )}
          </div>
        </aside>
      </div>

      {bag.count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-barra lg:hidden">
          <button type="button" onClick={() => setCheckout(true)} className="flex h-12 w-full items-center justify-between rounded-lg bg-vinho px-4 text-white active:scale-[0.99]">
            <span className="relative">
              <ShoppingBag className="h-5 w-5" />
              <span key={bag.count} className="absolute -right-2 -top-1.5 grid h-4 min-w-4 animate-[pop_.35s_ease-out] place-items-center rounded-full bg-mostarda px-1 text-[0.62rem] font-bold text-tinta">{bag.count}</span>
            </span>
            <span className="text-[0.92rem] font-semibold">Ver sacola</span>
            <span className="text-[0.92rem] font-semibold tabular-nums">{brl(bag.total)}</span>
          </button>
        </div>
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4 lg:bottom-8">
        {toast && (
          <p className="flex items-center gap-2 rounded-lg bg-tinta px-4 py-2.5 text-[0.85rem] text-white shadow-lg">
            <Check className="h-4 w-4 text-mostarda" strokeWidth={2.6} /> {toast}
          </p>
        )}
      </div>

      {product && (
        <ProductSheet
          key={product.item.name + ('n' in product.item ? product.item.n : '')}
          product={product}
          open={productOpen}
          onClose={() => setProductOpen(false)}
          onAdd={(i) => {
            bag.add(i);
            setProductOpen(false);
            notify(`${i.qty}x ${i.title} adicionada`);
          }}
        />
      )}

      <Checkout bag={bag} open={checkout} onClose={() => setCheckout(false)} status={st} />

      <Sheet open={info} onClose={() => setInfo(false)} label="Perfil da loja">
        <div className="px-5 pb-8 pt-6">
          <img src={img('logo.webp')} alt="" className="h-16 w-16 rounded-full" />
          <h2 className="mt-3 text-[1.2rem] font-bold">{casa.name}</h2>
          <p className="mt-1 text-[0.88rem] text-tinta-2">{casa.intro}</p>
          <h3 className="mt-6 text-[0.95rem] font-semibold">Horário de funcionamento</h3>
          <table className="mt-2 w-full text-[0.88rem]">
            <tbody className="divide-y divide-linha">
              {days.map((d, i) => {
                const h = casa.hours[i];
                const isToday = today() === i;
                return (
                  <tr key={d} className={isToday ? 'font-semibold' : ''}>
                    <td className="py-2">{d}{isToday && <span className="ml-2 text-[0.75rem] font-normal text-tinta-3">hoje</span>}</td>
                    <td className={`py-2 text-right tabular-nums ${h ? '' : 'text-tinta-3'}`}>{h ? `${h[0]} às ${h[1]}` : 'Fechado'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <h3 className="mt-6 text-[0.95rem] font-semibold">Endereço</h3>
          <div className="relative mt-2 aspect-[16/9] overflow-hidden rounded-lg border border-linha bg-linha">
            {info && <iframe title={`Mapa: ${casa.name}`} src={mapsEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />}
          </div>
          <a href={casa.maps} target="_blank" rel="noopener noreferrer" className="mt-1 flex gap-2 text-[0.88rem] text-tinta-2 hover:text-tinta">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{casa.address}<br />{casa.cityLine}<span className="mt-1 block font-semibold text-vinho">Ver no mapa</span></span>
          </a>
          <h3 className="mt-6 text-[0.95rem] font-semibold">Contato</h3>
          <ul className="mt-1 space-y-2 text-[0.88rem]">
            <li><a href={casa.phone.href} className="inline-flex items-center gap-2 text-tinta-2"><Phone className="h-4 w-4" /> {casa.phone.display}</a></li>
            <li><a href={`https://wa.me/${casa.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-tinta-2"><MessageCircle className="h-4 w-4" /> WhatsApp</a></li>
            <li><a href={casa.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-tinta-2"><Instagram className="h-4 w-4" /> {casa.instagram.handle}</a></li>
          </ul>
        </div>
      </Sheet>
    </>
  );
}
