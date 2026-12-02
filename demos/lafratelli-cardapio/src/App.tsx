import { Bike, ChevronRight, Clock, Info, Instagram, MapPin, Plus, Search, Share2, ShoppingBag, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useBag } from './bag';
import { Selo } from './Brand';
import { Checkout } from './Checkout';
import { adicionais, bebidas, borda, brand, brl, capa, img, openStatus, pizzas, type Pizza } from './data';
import { PizzaSheet } from './ItemSheet';
import { Sheet } from './Sheet';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const cats = [
  { id: 'especialidades', label: 'Especialidades' },
  { id: 'borda-adicionais', label: 'Borda e adicionais' },
  { id: 'bebidas', label: 'Bebidas' },
] as const;
const drinkName = (b: (typeof bebidas)[number]) => `${b.name}${b.note ? ` (${b.note})` : ''}`;

export default function App() {
  const bag = useBag();
  const [status, setStatus] = useState(() => openStatus());
  const [q, setQ] = useState('');
  const [active, setActive] = useState<string>(cats[0].id);
  const [pizza, setPizza] = useState<Pizza | null>(null);
  const [pizzaOpen, setPizzaOpen] = useState(false);
  const [info, setInfo] = useState(false);
  const [checkout, setCheckout] = useState(false);
  const [toast, setToast] = useState('');
  const chips = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const [compact, setCompact] = useState(false);
  const toastTimer = useRef<number>();

  useEffect(() => {
    const t = setInterval(() => setStatus(openStatus()), 60_000);
    return () => clearInterval(t);
  }, []);

  // barra compacta com a marca depois que a capa sai da tela
  useEffect(() => {
    const el = headRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setCompact(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // categoria ativa conforme a rolagem
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-170px 0px -60% 0px' });
    cats.forEach((c) => {
      const el = document.getElementById(c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [q]);
  useEffect(() => {
    chips.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [active]);

  const term = norm(q.trim());
  const match = (s: string) => !term || norm(s).includes(term);
  const fPizzas = useMemo(() => pizzas.filter((p) => match(`${p.code} ${p.name} ${p.desc}`)), [term]); // eslint-disable-line react-hooks/exhaustive-deps
  const fExtras = useMemo(() => [borda, ...adicionais].filter((a) => match(`${a.code} ${a.name}`)), [term]); // eslint-disable-line react-hooks/exhaustive-deps
  const fDrinks = useMemo(() => bebidas.filter((b) => match(`${b.code} ${drinkName(b)}`)), [term]); // eslint-disable-line react-hooks/exhaustive-deps
  const nothing = !fPizzas.length && !fExtras.length && !fDrinks.length;

  const notify = (t: string) => {
    setToast(t);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(''), 2400);
  };
  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 168, behavior: 'smooth' });
  };
  const share = async () => {
    const data = { title: `Cardápio ${brand.name}`, text: `${brand.name} · ${brand.slogan}`, url: location.href };
    try {
      if (navigator.share) return await navigator.share(data);
      await navigator.clipboard.writeText(location.href);
      notify('Link do cardápio copiado');
    } catch {
      /* compartilhamento cancelado */
    }
  };
  const openPizza = (p: Pizza) => {
    setPizza(p);
    setPizzaOpen(true);
  };

  return (
    <>
      {/* ---------- capa ---------- */}
      <header>
        <div className="sm:mx-auto sm:max-w-[1100px] sm:px-4 sm:pt-4">
          <div className="relative h-[200px] overflow-hidden bg-tinta sm:h-[260px] sm:rounded-2xl">
            <img src={img(capa.file)} alt={capa.real ? capa.alt : ''} fetchPriority="high" className="h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20" />
            <button type="button" onClick={share} aria-label="Compartilhar cardápio" className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-tinta shadow-sm transition hover:bg-white">
              <Share2 className="h-4 w-4" />
            </button>
            {!capa.real && <span className="absolute bottom-2 right-3 text-[0.6rem] text-white/80">Imagem ilustrativa</span>}
          </div>
        </div>
        <div ref={headRef} className="mx-auto max-w-[1100px] px-4">
          <div className="relative z-10 -mt-10 flex items-end gap-4 sm:pl-4">
            <Selo className="h-[84px] w-[84px]" />
          </div>
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="text-[1.45rem] font-bold leading-tight">{brand.name}</h1>
              <ul className="mt-1 flex flex-wrap items-center gap-y-1 text-[0.85rem] text-tinta-2 [&>li+li]:before:mx-2 [&>li+li]:before:text-tinta-3 [&>li+li]:before:content-['•']">
                <li className={`inline-flex items-center gap-1.5 font-semibold ${status.open ? 'text-aberto' : 'text-vinho'}`}>
                  <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-aberto' : 'bg-vinho'}`} />
                  {status.text}
                </li>
                <li>Pizzaria</li>
                <li>{brand.city}</li>
              </ul>
            </div>
            <button type="button" onClick={() => setInfo(true)} className="inline-flex items-center gap-1 self-start text-[0.85rem] font-semibold text-vinho sm:self-auto">
              Perfil da loja <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <ul className="mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-linha bg-linha text-[0.8rem] sm:grid-cols-4">
            <li className="flex items-center gap-2 bg-white px-3 py-2.5"><Bike className="h-4 w-4 shrink-0 text-tinta-2" /> Apenas delivery</li>
            <li className="flex items-center gap-2 bg-white px-3 py-2.5"><Clock className="h-4 w-4 shrink-0 text-tinta-2" /> {brand.schedule.label}</li>
            <li className="flex items-center gap-2 bg-white px-3 py-2.5"><Info className="h-4 w-4 shrink-0 text-tinta-2" /> Até 2 sabores</li>
            <li className="flex items-center gap-2 bg-white px-3 py-2.5"><Clock className="h-4 w-4 shrink-0 text-tinta-2" /> Segunda: fechado</li>
          </ul>
        </div>
      </header>

      {/* ---------- busca + categorias ---------- */}
      <nav aria-label="Categorias do cardápio" className="sticky top-0 z-30 mt-4 border-b border-linha bg-fundo/95 backdrop-blur">
        <div className="mx-auto max-w-[1100px] px-4 pt-3">
          <div className={`grid transition-[grid-template-rows,opacity] duration-200 ${compact ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`} aria-hidden={!compact}>
            <div className="overflow-hidden">
              <div className="flex items-center gap-3 pb-3">
                <Selo className="h-9 w-9 ring-2" mini />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[0.92rem] font-bold leading-tight">{brand.name}</p>
                  <p className={`text-[0.72rem] font-medium ${status.open ? 'text-aberto' : 'text-vinho'}`}>{status.text}</p>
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
            <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar no cardápio" autoComplete="off" className="h-10 w-full rounded-lg border border-linha bg-white pl-9 pr-9 outline-none placeholder:text-tinta-3 focus:border-tinta-3 [&::-webkit-search-cancel-button]:hidden" />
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

      <div className="mx-auto grid max-w-[1100px] gap-8 px-4 pb-32 pt-5 lg:grid-cols-[1fr_330px] lg:pb-16">
        <main>
          {nothing && (
            <div className="rounded-xl border border-linha bg-white px-6 py-12 text-center">
              <p className="font-semibold">Nenhum item encontrado</p>
              <p className="mt-1 text-[0.88rem] text-tinta-3">Não achamos “{q}” no cardápio. Tente outro sabor ou ingrediente.</p>
            </div>
          )}

          {fPizzas.length > 0 && (
            <section id="especialidades" aria-labelledby="t-especialidades" className="scroll-mt-32">
              <h2 id="t-especialidades" className="flex items-baseline justify-between text-[1.1rem] font-bold">Especialidades La Fratelli <span className="text-[0.78rem] font-normal text-tinta-3">{fPizzas.length} {fPizzas.length === 1 ? 'sabor' : 'sabores'}</span></h2>
              <p className="mt-1 text-[0.82rem] leading-relaxed text-tinta-3">{brand.intro}</p>
              <p className="mt-2 rounded-lg bg-vinho-soft px-3 py-2 text-[0.8rem] text-vinho-deep">
                {brand.rules[0]} {brand.rules[1]}
              </p>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {fPizzas.map((p) => (
                  <li key={p.code}>
                    <button type="button" onClick={() => openPizza(p)} className="flex h-full w-full gap-3 rounded-xl border border-linha bg-white p-3 text-left transition hover:border-tinta-3/60 active:bg-fundo">
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="text-[0.95rem] font-semibold leading-snug">{p.name}</span>
                        <span className="mt-1 line-clamp-2 text-[0.8rem] leading-snug text-tinta-3">{p.desc}</span>
                        <span className="mt-auto pt-2 text-[0.92rem] tabular-nums">
                          {brl(p.price)}
                        </span>
                      </span>
                      <span className="relative h-[92px] w-[92px] shrink-0 overflow-hidden rounded-lg bg-linha">
                        <img src={img(p.photo)} alt="" loading="lazy" className="h-full w-full object-cover" />
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-[0.7rem] text-tinta-3">Fotos meramente ilustrativas.</p>
            </section>
          )}

          {fExtras.length > 0 && (
            <section id="borda-adicionais" aria-labelledby="t-extras" className="mt-8 scroll-mt-32">
              <h2 id="t-extras" className="text-[1.1rem] font-bold">Borda e adicionais</h2>
              <p className="mt-1 text-[0.82rem] text-tinta-3">Escolhidos na hora de montar a sua pizza.</p>
              <ul className="mt-3 divide-y divide-linha overflow-hidden rounded-xl border border-linha bg-white">
                {fExtras.map((a) => (
                  <li key={a.code} className="flex items-center justify-between gap-4 px-4 py-3.5">
                    <span>
                      <span className="block text-[0.92rem] font-medium">{a.name}</span>
                      <span className="text-[0.75rem] text-tinta-3">{a.code === borda.code ? 'Borda' : 'Personalize sua pizza'}</span>
                    </span>
                    <span className="text-[0.92rem] tabular-nums text-tinta-2">+ {brl(a.price)}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {fDrinks.length > 0 && (
            <section id="bebidas" aria-labelledby="t-bebidas" className="mt-8 scroll-mt-32">
              <h2 id="t-bebidas" className="flex items-baseline justify-between text-[1.1rem] font-bold">Bebidas <span className="text-[0.78rem] font-normal text-tinta-3">{fDrinks.length} {fDrinks.length === 1 ? 'item' : 'itens'}</span></h2>
              <ul className="mt-3 grid gap-3 md:grid-cols-2">
                {fDrinks.map((b) => (
                  <li key={b.code} className="flex items-center justify-between gap-3 rounded-xl border border-linha bg-white p-3 pl-4">
                    <span>
                      <span className="block text-[0.95rem] font-semibold">{b.name}</span>
                      <span className="text-[0.8rem] text-tinta-3">{b.note || 'Tradicional'}</span>
                      <span className="mt-1 block text-[0.92rem] tabular-nums">{brl(b.price)}</span>
                    </span>
                    <button
                      type="button"
                      aria-label={`Adicionar ${drinkName(b)}`}
                      onClick={() => {
                        bag.add({ title: drinkName(b), details: [`Cód. ${b.code}`], unit: b.price, qty: 1 });
                        notify(`${drinkName(b)} adicionada`);
                      }}
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-linha text-vinho transition hover:border-vinho active:scale-95"
                    >
                      <Plus className="h-5 w-5" strokeWidth={2.4} />
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <footer className="mt-12 border-t border-linha pt-6 text-[0.78rem] leading-relaxed text-tinta-3">
            <p>
              Preços conforme o cardápio oficial da {brand.name}. Taxa de entrega e forma de pagamento são combinadas na confirmação do pedido.
            </p>
            <p className="mt-2">
              <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="font-medium text-tinta-2 underline underline-offset-2">{brand.instagram.handle}</a>
            </p>
          </footer>
        </main>

        {/* sacola lateral no computador */}
        <aside aria-label="Sua sacola" className="hidden lg:block">
          <div className="sticky top-[132px] rounded-xl border border-linha bg-white p-4">
            <h2 className="flex items-center gap-2 font-bold"><ShoppingBag className="h-[18px] w-[18px]" /> Sua sacola</h2>
            {bag.items.length === 0 ? (
              <p className="py-10 text-center text-[0.85rem] text-tinta-3">Sua sacola está vazia.<br />Escolha uma pizza para começar.</p>
            ) : (
              <>
                <ul className="mt-3 max-h-[46vh] divide-y divide-linha overflow-y-auto">
                  {bag.items.map((i) => (
                    <li key={i.id} className="flex justify-between gap-3 py-2.5 text-[0.85rem]">
                      <span><span className="font-semibold tabular-nums">{i.qty}x</span> {i.title}</span>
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

      {/* barra da sacola no celular */}
      {bag.count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-barra lg:hidden">
          <button type="button" onClick={() => setCheckout(true)} className="flex h-12 w-full items-center justify-between rounded-lg bg-vinho px-4 text-white active:scale-[0.99]">
            <span className="relative">
              <ShoppingBag className="h-5 w-5" />
              <span className="absolute -right-2 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-white px-1 text-[0.62rem] font-bold text-vinho">{bag.count}</span>
            </span>
            <span className="text-[0.92rem] font-semibold">Ver sacola</span>
            <span className="text-[0.92rem] font-semibold tabular-nums">{brl(bag.total)}</span>
          </button>
        </div>
      )}

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-40 flex justify-center px-4 lg:bottom-8">
        {toast && <p className="rounded-lg bg-tinta px-4 py-2.5 text-[0.85rem] text-white shadow-lg">{toast}</p>}
      </div>

      {pizza && (
        <PizzaSheet
          key={pizza.code}
          first={pizza}
          open={pizzaOpen}
          onClose={() => setPizzaOpen(false)}
          onAdd={(i) => {
            bag.add(i);
            setPizzaOpen(false);
            notify(`${i.qty}x ${i.title} adicionada`);
          }}
        />
      )}

      <Checkout bag={bag} open={checkout} onClose={() => setCheckout(false)} status={status} />

      <Sheet open={info} onClose={() => setInfo(false)} label="Perfil da loja">
        <div className="px-5 pb-8 pt-6">
          <Selo className="h-16 w-16" />
          <h2 className="mt-3 text-[1.2rem] font-bold">{brand.name}</h2>
          <p className="mt-1 text-[0.88rem] text-tinta-2">{brand.slogan} {brand.intro}</p>
          <h3 className="mt-6 text-[0.95rem] font-semibold">Horário de funcionamento</h3>
          <table className="mt-2 w-full text-[0.88rem]">
            <tbody className="divide-y divide-linha">
              {['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'].map((d, i) => {
                const closed = brand.schedule.closedWeekdays.includes(i);
                const today = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' })).getDay() === i;
                return (
                  <tr key={d} className={today ? 'font-semibold' : ''}>
                    <td className="py-2">{d}{today && <span className="ml-2 text-[0.75rem] font-normal text-tinta-3">hoje</span>}</td>
                    <td className={`py-2 text-right tabular-nums ${closed ? 'text-tinta-3' : ''}`}>{closed ? 'Fechado' : '19:00 às 23:00'}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <h3 className="mt-6 text-[0.95rem] font-semibold">Entrega</h3>
          <p className="mt-1 flex items-center gap-2 text-[0.88rem] text-tinta-2"><Bike className="h-4 w-4" /> Apenas delivery · <MapPin className="h-4 w-4" /> {brand.city}</p>
          <h3 className="mt-6 text-[0.95rem] font-semibold">Redes</h3>
          <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-1 inline-flex items-center gap-2 text-[0.88rem] font-medium text-vinho"><Instagram className="h-4 w-4" /> {brand.instagram.handle}</a>
        </div>
      </Sheet>
    </>
  );
}
