import { RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { ProductCard, ProductCardSkeleton } from '@/components/menu/ProductCard';
import { ProductDialog } from '@/components/menu/ProductDialog';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Container, SectionHeading } from '@/components/ui/Section';
import type { Product } from '@/modules/menu/types';
import { useMenu } from '@/modules/menu/useMenu';

export function FeaturedMenu() {
  const { status, menu, error, retry } = useMenu();
  const [selected, setSelected] = useState<Product | null>(null);
  const featured = menu
    ? (menu.products.filter((p) => p.featured).length ? menu.products.filter((p) => p.featured) : menu.products).slice(0, 3)
    : [];

  return (
    <section className="relative bg-graphite py-24 sm:py-32 lg:py-40" aria-labelledby="featured-title">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-flame/40 to-transparent" />
      <Container>
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <SectionHeading
            numeral="II"
            eyebrow="Cardápio"
            title={
              <span id="featured-title">
                Escolhas <em className="text-flame-soft">da casa</em>
              </span>
            }
            lead="Uma prévia do cardápio. Escolha o tamanho, deixe sua observação e monte o pedido em poucos toques."
          />
          <Reveal delay={0.1} className="shrink-0">
            <ButtonLink to="/cardapio" variant="outline">
              Ver cardápio completo
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {status === 'loading' && [0, 1, 2].map((i) => <ProductCardSkeleton key={i} />)}
          {status === 'ready' &&
            featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.08} className="h-full">
                <ProductCard product={p} onSelect={setSelected} />
              </Reveal>
            ))}
        </div>
        {status === 'error' && (
          <div role="alert" className="mt-14 flex flex-col items-center gap-5 border border-brand/50 bg-brand/10 p-10 text-center">
            <p className="text-cream/80">{error}</p>
            <Button variant="outline" onClick={retry}>
              <RefreshCw className="h-4 w-4" /> Tentar novamente
            </Button>
          </div>
        )}
      </Container>
      <ProductDialog
        product={selected}
        categoryName={menu?.categories.find((c) => c.id === selected?.category)?.name}
        onClose={() => setSelected(null)}
      />
    </section>
  );
}
