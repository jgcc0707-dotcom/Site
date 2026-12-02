import { Search, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { Skel } from '../components/ui';
import { brl, norm } from '../lib/format';
import { useCatalog } from '../state/catalog';
import { LoadError } from './Home';

const OFFSET = 150;

/** Trecho inicial comum a quase todas as descrições de uma categoria (mostrado uma vez, no topo). */
function commonPrefixOf(descs: string[]) {
  const counts = new Map<string, number>();
  for (const d of descs) {
    const parts = d.split(', ');
    for (let k = 1; k < Math.min(parts.length, 4); k++) {
      const pre = parts.slice(0, k).join(', ') + ', ';
      counts.set(pre, (counts.get(pre) ?? 0) + 1);
    }
  }
  let best = '';
  for (const [pre, n] of counts) if (n >= descs.length * 0.6 && pre.length > best.length) best = pre;
  return best;
}

export default function MenuPage() {
  const { catalog, error, reload, visibleCategories, productsOf, priceRange } = useCatalog();
  const [q, setQ] = useState('');
  const [active, setActive] = useState('');
  const chips = useRef<HTMLDivElement>(null);
  const loc = useLocation();
  const term = norm(q);

  const sections = useMemo(
    () =>
      visibleCategories.map((c) => {
        const all = productsOf(c.id);
        const items = all.filter((p) => !term || norm(`${p.code} ${p.name} ${p.description} ${p.ingredients.join(' ')} ${p.options.join(' ')}`).includes(term));
        return { c, items, prefix: c.kind === 'pizza' ? commonPrefixOf(all.map((p) => p.description)) : '' };
      }),
    [visibleCategories, productsOf, term],
  );
  const total = sections.reduce((n, s) => n + s.items.length, 0);

  // rolar até a categoria do link (/cardapio#prime)
  useEffect(() => {
    if (!catalog || !loc.hash) return;
    const t = setTimeout(() => goTo(loc.hash.slice(1), 'auto'), 60);
    return () => clearTimeout(t);
  }, [catalog, loc.hash]);

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: `-${OFFSET + 10}px 0px -60% 0px` });
    sections.forEach((s) => {
      const el = document.getElementById(s.c.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);
  useEffect(() => {
    chips.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [active]);

  function goTo(id: string, behavior: ScrollBehavior = 'smooth') {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - OFFSET + 6, behavior });
  }

  if (error) return <LoadError error={error} retry={reload} />;

  return (
    <div className="pt-16 sm:pt-[72px]">
      <div className="mx-auto max-w-[1180px] px-4 pt-8 sm:px-6">
        <p className="eyebrow">{catalog?.settings.storeName ?? ' '}</p>
        <h1 className="mt-1 font-serif text-[clamp(2.6rem,6vw,4rem)] leading-none">Cardápio</h1>
      </div>

      <nav aria-label="Categorias e busca" className="sticky top-16 z-30 mt-5 border-b border-line bg-paper/95 backdrop-blur sm:top-[72px]">
        <div className="mx-auto max-w-[1180px] px-4 pt-3 sm:px-6">
          <div className="relative">
            <label htmlFor="busca" className="sr-only">Buscar no cardápio</label>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-3" />
            <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor, ingrediente ou número" autoComplete="off" className="input pl-9 pr-10 [&::-webkit-search-cancel-button]:hidden" />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label="Limpar busca" className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-ink-3">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div ref={chips} className="no-scrollbar -mx-4 mt-1 flex overflow-x-auto px-2 sm:-mx-6 sm:px-4">
            {sections.filter((s) => s.items.length).map(({ c }) => (
              <button key={c.id} type="button" data-cat={c.id} onClick={() => goTo(c.id)} aria-current={active === c.id ? 'true' : undefined} className={`relative shrink-0 px-3 py-3 text-[0.9rem] transition ${active === c.id ? 'font-semibold text-ink' : 'text-ink-3 hover:text-ink-2'}`}>
                {c.name}
                <span className={`absolute inset-x-3 bottom-0 h-0.5 rounded-full bg-brand transition-opacity ${active === c.id ? 'opacity-100' : 'opacity-0'}`} />
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="mx-auto max-w-[1180px] px-4 pb-10 pt-6 sm:px-6">
        {!catalog && (
          <div aria-busy="true" aria-label="Carregando cardápio" className="grid gap-3 md:grid-cols-2">
            {Array.from({ length: 8 }, (_, i) => <Skel key={i} className="h-[126px] rounded-2xl" />)}
          </div>
        )}
        {catalog && term && (
          <p role="status" className="mb-4 text-[0.9rem] text-ink-2">
            {total ? `${total} ${total === 1 ? 'resultado' : 'resultados'} para “${q.trim()}”` : `Nenhum item encontrado para “${q.trim()}”. Tente outro sabor, ingrediente ou número.`}
          </p>
        )}
        {catalog &&
          sections.map(({ c, items, prefix }) => {
            if (!items.length) return null;
            const range = priceRange(c.id);
            return (
              <section key={c.id} id={c.id} aria-labelledby={`t-${c.id}`} className="mb-12 scroll-mt-40">
                <header className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-b border-line pb-3">
                  <div>
                    <h2 id={`t-${c.id}`} className="font-serif text-[clamp(1.9rem,4vw,2.4rem)] leading-none">{c.name}</h2>
                    {c.description && <p className="mt-1.5 text-[0.88rem] text-ink-2">{c.description}</p>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-[0.78rem]">
                    {range.map((r) => (
                      <span key={r.sizeId} className="rounded-md bg-accent-soft px-2 py-1 font-medium text-ink-2">
                        {catalog.sizes.find((s) => s.id === r.sizeId)?.name} {r.min === r.max ? brl(r.min) : `${brl(r.min)}–${brl(r.max)}`}
                      </span>
                    ))}
                    <span className="text-ink-3">{items.length} {items.length === 1 ? 'item' : 'itens'}</span>
                  </div>
                </header>
                <ul className="mt-4 grid gap-3 md:grid-cols-2">
                  {items.map((p) => (
                    <li key={p.id}>
                      <ProductCard product={p} cat={catalog} commonPrefix={prefix} />
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
      </div>
    </div>
  );
}
