import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { norm } from '../lib/format';
import { useStore } from '../state/store';

export default function MenuPage() {
  const { menu, error, reload } = useStore();
  const [q, setQ] = useState('');
  const [active, setActive] = useState('');
  const chips = useRef<HTMLDivElement>(null);
  const loc = useLocation();
  const t = norm(q);

  const sections = useMemo(
    () => (menu ? menu.categories.map((c) => ({ c, items: menu.products.filter((p) => p.category_id === c.id && (!t || norm(`${p.name} ${p.description}`).includes(t))) })).filter((s) => s.items.length) : []),
    [menu, t],
  );
  const total = sections.reduce((n, s) => n + s.items.length, 0);

  useEffect(() => {
    if (!menu || !loc.hash) return;
    const id = loc.hash.slice(1);
    setTimeout(() => goTo(id, 'auto'), 50);
  }, [menu, loc.hash]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-170px 0px -60% 0px' });
    sections.forEach((s) => {
      const el = document.getElementById(s.c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);
  useEffect(() => {
    const b = chips.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (b && chips.current) chips.current.scrollTo({ left: b.offsetLeft - (chips.current.clientWidth - b.offsetWidth) / 2, behavior: 'smooth' });
  }, [active]);
  function goTo(id: string, behavior: ScrollBehavior = 'smooth') {
    const el = document.getElementById(id);
    if (el) scrollTo({ top: el.getBoundingClientRect().top + scrollY - 160, behavior });
  }

  return (
    <div className="pb-10">
      <div className="paper border-b border-linha">
        <div className="mx-auto max-w-[1180px] px-4 pb-8 pt-10 text-center sm:px-6">
          <p className="font-script text-3xl text-laranja">Feito com carinho</p>
          <h1 className="font-serif text-[clamp(2.4rem,6vw,3.6rem)] font-semibold leading-none">Nosso cardápio</h1>
          <p className="mx-auto mt-3 max-w-md text-sm text-choco-2">Monte seu pedido aqui mesmo e retire na loja. A Mille Cuca recebe o pedido na hora.</p>
        </div>
      </div>
      <nav aria-label="Categorias e busca" className="sticky top-[72px] z-30 border-b border-linha bg-creme/95 backdrop-blur">
        <div className="mx-auto max-w-[1180px] px-4 pt-3 sm:px-6">
          <div className="relative">
            <label htmlFor="busca" className="sr-only">Buscar no cardápio</label>
            <Search aria-hidden className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-choco-3" />
            <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar cookie, café, croissant…" className="input h-11 rounded-full pl-10 pr-10 [&::-webkit-search-cancel-button]:hidden" autoComplete="off" />
            {q && <button type="button" aria-label="Limpar busca" onClick={() => setQ('')} className="absolute right-2 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-creme-2"><X className="h-4 w-4" /></button>}
          </div>
          <div ref={chips} className="no-scrollbar -mx-4 mt-2 flex gap-2 overflow-x-auto px-4 pb-3 sm:mx-0 sm:px-0">
            {sections.map(({ c }) => (
              <button key={c.id} type="button" data-id={c.id} onClick={() => goTo(c.id)} aria-current={active === c.id ? 'true' : undefined} className={`h-9 shrink-0 rounded-full px-4 text-[0.82rem] font-bold transition ${active === c.id ? 'bg-choco text-creme' : 'border border-linha bg-white text-choco-2 hover:border-choco/40'}`}>
                {c.name}
              </button>
            ))}
          </div>
        </div>
      </nav>
      <div className="mx-auto max-w-[1180px] px-4 sm:px-6">
        {error && (
          <div role="alert" className="mt-10 text-center">
            <p className="font-semibold">Não foi possível carregar o cardápio.</p>
            <button type="button" className="btn-choco mt-4" onClick={reload}>Tentar de novo</button>
          </div>
        )}
        {!menu && !error && <div aria-busy className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">{Array.from({ length: 8 }, (_, i) => <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-creme-2" />)}</div>}
        {menu && t && <p role="status" className="mt-6 text-sm text-choco-2">{total ? `${total} ${total === 1 ? 'resultado' : 'resultados'} para “${q.trim()}”` : `Nada encontrado para “${q.trim()}”.`}</p>}
        {sections.map(({ c, items }) => (
          <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className="scroll-mt-44 pt-10">
            <header className="flex items-end justify-between gap-4 border-b border-linha pb-3">
              <div>
                <h2 id={`t-${c.id}`} className="font-serif text-[1.9rem] font-semibold leading-tight">{c.name}</h2>
                {c.subtitle && <p className="text-sm text-choco-3">{c.subtitle}</p>}
              </div>
              <span className="text-xs text-choco-3">{items.length} {items.length === 1 ? 'item' : 'itens'}</span>
            </header>
            <ul className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              {items.map((p) => <li key={p.id}><ProductCard p={p} /></li>)}
            </ul>
          </section>
        ))}
        <p className="mt-10 text-center text-xs text-choco-3">Imagens ilustrativas. Itens marcados “Preço a confirmar” ainda não podem ser pedidos pelo site.</p>
      </div>
    </div>
  );
}
