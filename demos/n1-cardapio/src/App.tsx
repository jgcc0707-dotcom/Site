import { ArrowUp, Instagram, MapPin, Search, Share2, X } from 'lucide-react';
import { Fragment, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { brl, casa, categories, count, img, rodizio, type Category, type Item } from './data';

const norm = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const nav = [{ id: 'rodizio', title: 'Rodízio' }, ...categories.map((c) => ({ id: c.id, title: c.title }))];
const OFFSET = 112; // altura da barra fixa

/** Destaca o termo buscado sem alterar o texto original. */
function Hl({ text, term }: { text: string; term: string }) {
  if (!term) return <>{text}</>;
  const n = norm(text);
  const out: ReactNode[] = [];
  let i = 0;
  let k = n.indexOf(term);
  while (k !== -1) {
    out.push(text.slice(i, k), <mark key={k}>{text.slice(k, k + term.length)}</mark>);
    i = k + term.length;
    k = n.indexOf(term, i);
  }
  out.push(text.slice(i));
  return <>{out}</>;
}

function Price({ value }: { value?: number }) {
  return value ? <span className="shrink-0 font-slab text-[0.95rem] font-semibold tabular-nums">{brl(value)}</span> : null;
}

function CardItem({ item, term }: { item: Item; term: string }) {
  return (
    <li className="flex gap-3 rounded-xl border border-linha bg-white p-3.5">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h4 className="font-slab text-[1rem] font-semibold leading-snug text-verde">
            <Hl text={item.name} term={term} />
          </h4>
          <Price value={item.price} />
        </div>
        {item.desc && (
          <p className="mt-1 text-[0.84rem] leading-snug text-tinta-2">
            <Hl text={item.desc} term={term} />
          </p>
        )}
      </div>
      {item.photo && <img src={img(item.photo)} alt="" loading="lazy" className="h-[76px] w-[76px] shrink-0 rounded-lg object-cover" />}
    </li>
  );
}

function ListItem({ item, term }: { item: Item; term: string }) {
  return (
    <li className="flex gap-3 py-3">
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline gap-2">
          <h4 className="text-[0.95rem] font-semibold leading-snug">
            <Hl text={item.name} term={term} />
          </h4>
          {item.price ? (
            <>
              <span aria-hidden className="mb-1 min-w-4 flex-1 border-b border-dotted border-tinta-3/50" />
              <Price value={item.price} />
            </>
          ) : null}
        </div>
        {item.desc && (
          <p className="mt-0.5 text-[0.84rem] leading-snug text-tinta-3">
            <Hl text={item.desc} term={term} />
          </p>
        )}
      </div>
      {item.photo && <img src={img(item.photo)} alt="" loading="lazy" className="h-14 w-14 shrink-0 rounded-lg object-cover" />}
    </li>
  );
}

function CategorySection({ c, term }: { c: Category; term: string }) {
  const groups = c.groups.map((g) => ({ ...g, items: g.items.filter((i) => !term || norm(`${i.name} ${i.desc ?? ''}`).includes(term)) })).filter((g) => g.items.length);
  if (!groups.length) return null;
  const total = groups.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id={c.id} aria-labelledby={`t-${c.id}`} className="scroll-mt-[112px] pt-10">
      {c.cover && !term && (
        <div className="relative mb-4 h-28 overflow-hidden rounded-xl sm:h-36">
          <img src={img(c.cover)} alt="" loading="lazy" className="h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-verde/85 via-verde/30 to-transparent" />
          <p className="absolute bottom-3 left-4 font-slab text-[1.5rem] font-bold leading-none text-white sm:text-[1.9rem]">{c.title}</p>
        </div>
      )}
      <header className="flex items-end justify-between gap-4 border-b-2 border-verde pb-2">
        <div>
          <h2 id={`t-${c.id}`} className={`font-slab text-[1.3rem] font-bold leading-tight text-verde ${c.cover && !term ? 'sr-only' : ''}`}>{c.title}</h2>
          {c.note && <p className="text-[0.82rem] text-tinta-3">{c.note}</p>}
        </div>
        <span className="shrink-0 text-[0.75rem] tabular-nums text-tinta-3">{total} {total === 1 ? 'item' : 'itens'}</span>
      </header>
      {groups.map((g, gi) => (
        <Fragment key={gi}>
          {g.title && <h3 className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-tinta-3">{g.title}</h3>}
          {c.layout === 'cards' ? (
            <ul className="mt-3 grid gap-2.5 md:grid-cols-2">
              {g.items.map((i, k) => <CardItem key={i.name + k} item={i} term={term} />)}
            </ul>
          ) : (
            <ul className="mt-1 grid gap-x-10 divide-y divide-linha md:grid-cols-2 md:divide-y-0 [&>li]:border-linha md:[&>li]:border-b">
              {g.items.map((i, k) => <ListItem key={i.name + k} item={i} term={term} />)}
            </ul>
          )}
        </Fragment>
      ))}
    </section>
  );
}

function Rodizio({ term }: { term: string }) {
  const salg = rodizio.salgadas.filter((s) => !term || norm(s).includes(term));
  const doce = rodizio.doces.filter((s) => !term || norm(s).includes(term));
  if (term && !salg.length && !doce.length && !norm('rodizio de pizzas').includes(term)) return null;
  const Tags = ({ list }: { list: string[] }) => (
    <ul className="mt-2 flex flex-wrap gap-1.5">
      {list.map((s) => (
        <li key={s} className="rounded-full border border-white/20 px-2.5 py-1 text-[0.8rem] text-white/90">
          <Hl text={s} term={term} />
        </li>
      ))}
    </ul>
  );
  return (
    <section id="rodizio" aria-labelledby="t-rodizio" className="scroll-mt-[112px] pt-6">
      <div className="overflow-hidden rounded-2xl bg-verde text-white md:grid md:grid-cols-[0.8fr_1.2fr]">
        <div className="relative h-44 md:h-auto">
          <img src={img('fatia.webp')} alt="Fatia de pizza de mussarela com tomate" className="absolute inset-0 h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-verde via-verde/10 to-transparent md:bg-gradient-to-l" />
        </div>
        <div className="p-5 sm:p-7">
          <h2 id="t-rodizio" className="font-slab text-[1.7rem] font-bold leading-tight">Rodízio de pizzas</h2>
          {salg.length > 0 && (
            <>
              <h3 className="mt-5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white/70">Salgadas · {salg.length}</h3>
              <Tags list={salg} />
            </>
          )}
          {doce.length > 0 && (
            <>
              <h3 className="mt-5 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-white/70">Doces · {doce.length}</h3>
              <Tags list={doce} />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [q, setQ] = useState('');
  const [active, setActive] = useState('rodizio');
  const [top, setTop] = useState(false);
  const [toast, setToast] = useState('');
  const chips = useRef<HTMLDivElement>(null);
  const term = norm(q.trim());

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: `-${OFFSET + 10}px 0px -60% 0px` });
    nav.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    const onScroll = () => setTop(window.scrollY > 900);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [term]);
  useEffect(() => {
    chips.current?.querySelector<HTMLElement>(`[data-id="${active}"]`)?.scrollIntoView({ inline: 'center', block: 'nearest', behavior: 'smooth' });
  }, [active]);

  const goTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - OFFSET + 4, behavior: 'smooth' });
  };
  const share = async () => {
    try {
      if (navigator.share) return await navigator.share({ title: `Cardápio · ${casa.nome}`, url: location.href });
      await navigator.clipboard.writeText(location.href);
      setToast('Link do cardápio copiado');
      setTimeout(() => setToast(''), 2200);
    } catch {
      /* cancelado */
    }
  };

  const results = useMemo(() => {
    if (!term) return null;
    const n = categories.reduce((t, c) => t + c.groups.reduce((m, g) => m + g.items.filter((i) => norm(`${i.name} ${i.desc ?? ''}`).includes(term)).length, 0), 0);
    return n + [...rodizio.salgadas, ...rodizio.doces].filter((s) => norm(s).includes(term)).length;
  }, [term]);
  const total = categories.reduce((t, c) => t + count(c), 0);

  return (
    <>
      <header className="relative bg-verde text-white">
        <button type="button" onClick={share} aria-label="Compartilhar cardápio" className="no-print absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/10 transition hover:bg-white/20">
          <Share2 className="h-[18px] w-[18px]" />
        </button>
        <div className="mx-auto flex max-w-[1040px] flex-col items-center px-5 pb-7 pt-8 text-center">
          <img src={img('logo-n1.png')} alt="Nº 1 — pizzaria e choperia" width={602} height={510} className="w-[168px] sm:w-[196px]" />
          <h1 className="mt-4 font-slab text-[1.35rem] font-bold leading-tight sm:text-[1.6rem]">{casa.nome}</h1>
          <p className="mt-1 text-[0.85rem] text-white/70">Cardápio · {total} itens</p>
          <div className="mt-4 flex flex-wrap justify-center gap-2 text-[0.82rem]">
            <a href={casa.mapa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 transition hover:bg-white/20">
              <MapPin className="h-3.5 w-3.5" /> {casa.endereco}
            </a>
            <a href={casa.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 transition hover:bg-white/20">
              <Instagram className="h-3.5 w-3.5" /> {casa.instagram.handle}
            </a>
          </div>
        </div>
      </header>

      <nav aria-label="Categorias do cardápio" className="no-print sticky top-0 z-30 border-b border-linha bg-papel/95 backdrop-blur">
        <div className="mx-auto max-w-[1040px] px-4 pt-3">
          <div className="relative">
            <label htmlFor="busca" className="sr-only">Buscar no cardápio</label>
            <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-tinta-3" />
            <input id="busca" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar sabor, prato ou bebida" autoComplete="off" className="h-10 w-full rounded-lg border border-linha bg-white pl-9 pr-9 outline-none placeholder:text-tinta-3 focus:border-tinta-3 [&::-webkit-search-cancel-button]:hidden" />
            {q && (
              <button type="button" onClick={() => setQ('')} aria-label="Limpar busca" className="absolute right-1 top-1/2 grid h-8 w-8 -translate-y-1/2 place-items-center text-tinta-3">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <div ref={chips} className="no-scrollbar -mx-4 mt-2 flex gap-1.5 overflow-x-auto px-4 pb-2.5">
            {nav.map((n) => (
              <button key={n.id} type="button" data-id={n.id} onClick={() => goTo(n.id)} aria-current={active === n.id ? 'true' : undefined} className={`h-8 shrink-0 rounded-full px-3.5 text-[0.82rem] transition ${active === n.id ? 'bg-verde font-medium text-white' : 'border border-linha bg-white text-tinta-2 hover:border-tinta-3'}`}>
                {n.title}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-[1040px] px-4 pb-16">
        {results !== null && (
          <p role="status" className="pt-5 text-[0.85rem] text-tinta-2">
            {results ? `${results} ${results === 1 ? 'resultado' : 'resultados'} para “${q.trim()}”` : `Nenhum item encontrado para “${q.trim()}”.`}
          </p>
        )}
        <Rodizio term={term} />
        {categories.map((c) => <CategorySection key={c.id} c={c} term={term} />)}

        <footer className="mt-16 flex flex-col items-center border-t border-linha pt-8 text-center text-[0.8rem] text-tinta-3">
          <img src={img('logo-n1.png')} alt="" className="w-20" />
          <p className="mt-3 font-slab text-[0.95rem] font-semibold text-verde">{casa.nome}</p>
          <a href={casa.mapa} target="_blank" rel="noopener noreferrer" className="mt-1 hover:text-tinta">{casa.endereco}</a>
          <a href={casa.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-1 hover:text-tinta">{casa.instagram.handle}</a>
          <p className="mt-4 max-w-md text-[0.72rem]">Imagens ilustrativas. Cardápio sujeito a alterações.</p>
        </footer>
      </main>

      {top && (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Voltar ao topo" className="no-print fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 grid h-11 w-11 place-items-center rounded-full bg-verde text-white shadow-lg">
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-40 flex justify-center px-4">
        {toast && <p className="rounded-lg bg-tinta px-4 py-2.5 text-[0.85rem] text-white shadow-lg">{toast}</p>}
      </div>
    </>
  );
}
