import { motion } from 'framer-motion';
import { Info, RefreshCw, Search, SearchX, X } from 'lucide-react';
import { useDeferredValue, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { ProductCard, ProductCardSkeleton } from '@/components/menu/ProductCard';
import { ProductDialog } from '@/components/menu/ProductDialog';
import { RepeatOrder } from '@/components/cart/RepeatOrder';
import { PageHeader } from '@/components/sections/PageHeader';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Section';
import { cn, plural } from '@/lib/format';
import { breadcrumbSchema } from '@/lib/schema';
import type { Product } from '@/modules/menu/types';
import { normalize, useMenu } from '@/modules/menu/useMenu';

export default function MenuPage() {
  const { status, menu, error, retry } = useMenu();
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('busca') ?? '');
  const deferredQuery = useDeferredValue(query);
  const [selected, setSelected] = useState<Product | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listTop = useRef<HTMLDivElement>(null);

  const activeCategory = params.get('categoria') ?? 'todas';

  const setCategory = (id: string) => {
    const next = new URLSearchParams(params);
    if (id === 'todas') next.delete('categoria');
    else next.set('categoria', id);
    setParams(next, { replace: true, preventScrollReset: true });
    const top = listTop.current?.getBoundingClientRect().top ?? 0;
    if (top < 0) listTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const updateQuery = (value: string) => {
    setQuery(value);
    const next = new URLSearchParams(params);
    if (value.trim()) next.set('busca', value);
    else next.delete('busca');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  const filtered = useMemo(() => {
    if (!menu) return [];
    const q = normalize(deferredQuery);
    return menu.products.filter((p) => {
      if (activeCategory !== 'todas' && p.category !== activeCategory) return false;
      if (!q) return true;
      const haystack = normalize([p.name, p.description, ...p.ingredients, ...(p.tags ?? [])].join(' '));
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [menu, activeCategory, deferredQuery]);

  const groups = useMemo(() => {
    if (!menu) return [];
    return menu.categories
      .map((c) => ({ category: c, products: filtered.filter((p) => p.category === c.id) }))
      .filter((g) => g.products.length);
  }, [menu, filtered]);

  const categoryName = (id?: string) => menu?.categories.find((c) => c.id === id)?.name;
  const tabs = [{ id: 'todas', name: 'Todas' }, ...(menu?.categories ?? [])];

  return (
    <>
      <Seo
        title="Cardápio"
        path="/cardapio"
        description="Cardápio da Tramonti Pizza Delivery: pizzas tradicionais, especiais, doces e bebidas. Escolha o tamanho, adicione observações e envie o pedido pelo WhatsApp."
        image="margherita-farinha"
        jsonLd={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Cardápio', path: '/cardapio' },
        ])}
      />
      <PageHeader
        compact
        crumb="Cardápio"
        eyebrow="Cardápio digital"
        title={
          <>
            Escolha a sua <em className="text-flame-soft">pizza</em>
          </>
        }
        lead="Tradicionais, especiais, doces e bebidas. Selecione o tamanho, deixe sua observação e envie o pedido pelo WhatsApp."
        image="margherita-farinha"
        imageAlt="Pizza com tomates e manjericão sobre bancada escura polvilhada de farinha"
      />

      <div ref={listTop} className="scroll-mt-[4.5rem] lg:scroll-mt-20" />

      {/* Barra de filtros fixa */}
      <div className="sticky top-[4.5rem] z-30 border-y border-flame/10 bg-ink/90 backdrop-blur-xl lg:top-20">
        <Container className="flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:py-4">
          <div role="group" aria-label="Filtrar por categoria" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:mx-0 lg:px-0">
            {tabs.map((t) => {
              const active = activeCategory === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={active}
                  aria-controls="lista-produtos"
                  onClick={() => setCategory(t.id)}
                  className={cn(
                    'relative h-10 shrink-0 px-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame',
                    active ? 'text-ink' : 'text-cream/70 hover:text-cream',
                  )}
                >
                  {active && (
                    <motion.span layoutId="menu-tab" className="absolute inset-0 bg-flame" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
                  )}
                  <span className="relative">{t.name}</span>
                </button>
              );
            })}
          </div>
          <div className="relative lg:w-72 lg:shrink-0">
            <label htmlFor="busca" className="sr-only">
              Buscar no cardápio
            </label>
            <Search aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-cream/60" />
            <input
              ref={searchRef}
              id="busca"
              type="search"
              value={query}
              onChange={(e) => updateQuery(e.target.value)}
              placeholder="Buscar sabor ou ingrediente"
              autoComplete="off"
              className="h-11 w-full border border-cream/15 bg-graphite/70 pl-10 pr-10 text-sm text-cream placeholder:text-cream/45 transition focus:border-flame focus:outline-none focus:ring-1 focus:ring-flame [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  updateQuery('');
                  searchRef.current?.focus();
                }}
                className="absolute right-1 top-1/2 grid h-9 w-9 -translate-y-1/2 place-items-center text-cream/60 transition hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
                aria-label="Limpar busca"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </Container>
      </div>

      <section className="min-h-[60vh] bg-ink pb-28 pt-10 sm:pt-14" aria-label="Produtos">
        <Container>
          {menu?.status === 'exemplo' && menu.notice && (
            <p className="mb-10 flex gap-3 border-l-2 border-flame/70 bg-graphite/60 px-4 py-3 text-sm text-cream/75">
              <Info aria-hidden className="mt-0.5 h-4 w-4 shrink-0 text-flame" />
              {menu.notice}
            </p>
          )}

          <RepeatOrder className="mb-10 max-w-xl" />

          <p aria-live="polite" className="sr-only">
            {status === 'ready' && `${plural(filtered.length, 'produto encontrado', 'produtos encontrados')}`}
          </p>

          <div id="lista-produtos">
            {status === 'loading' && (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8" aria-busy="true" aria-label="Carregando cardápio">
                {Array.from({ length: 6 }).map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            )}

            {status === 'error' && (
              <div role="alert" className="mx-auto flex max-w-lg flex-col items-center gap-5 border border-brand/50 bg-brand/10 p-10 text-center">
                <p className="font-display text-2xl text-cream">Não conseguimos carregar o cardápio</p>
                <p className="text-sm text-cream/65">{error} Verifique sua conexão e tente novamente.</p>
                <Button variant="outline" onClick={retry}>
                  <RefreshCw className="h-4 w-4" /> Tentar novamente
                </Button>
              </div>
            )}

            {status === 'ready' && filtered.length === 0 && (
              <div className="mx-auto flex max-w-md flex-col items-center py-16 text-center">
                <SearchX className="h-12 w-12 text-flame/60" strokeWidth={1.2} />
                <p className="mt-6 font-display text-3xl text-cream">Nada encontrado</p>
                <p className="mt-3 text-cream/60">
                  Nenhum item corresponde a “{deferredQuery}”{activeCategory !== 'todas' && ` em ${categoryName(activeCategory)}`}.
                </p>
                <Button
                  variant="outline"
                  className="mt-8"
                  onClick={() => {
                    setQuery('');
                    setParams(new URLSearchParams(), { replace: true, preventScrollReset: true });
                  }}
                >
                  Limpar filtros
                </Button>
              </div>
            )}

            {status === 'ready' && (
              <div key={`${activeCategory}|${deferredQuery}`}>
                {groups.map((g) => (
                  <motion.section
                    key={g.category.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.35 }}
                    className="mb-20 last:mb-0"
                    aria-labelledby={`cat-${g.category.id}`}
                  >
                    <div className="mb-8 flex items-end justify-between gap-6 border-b border-cream/10 pb-5">
                      <div>
                        <h2 id={`cat-${g.category.id}`} className="font-display text-[2rem] font-normal text-cream sm:text-[2.6rem]">
                          {g.category.name}
                        </h2>
                        {g.category.description && <p className="mt-2 text-cream/65">{g.category.description}</p>}
                      </div>
                      <span className="shrink-0 pb-1 text-xs uppercase tracking-[0.2em] text-cream/60">{plural(g.products.length, 'item', 'itens')}</span>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                      {g.products.map((p, i) => (
                        <motion.div
                          key={p.id}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.45, delay: Math.min(i, 6) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <ProductCard product={p} onSelect={setSelected} />
                        </motion.div>
                      ))}
                    </div>
                  </motion.section>
                ))}
              </div>
            )}
          </div>
        </Container>
      </section>

      <ProductDialog product={selected} categoryName={categoryName(selected?.category)} onClose={() => setSelected(null)} />
    </>
  );
}
