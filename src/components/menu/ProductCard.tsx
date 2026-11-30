import { Plus } from 'lucide-react';
import { Picture } from '@/components/ui/Picture';
import { cn, formatPrice } from '@/lib/format';
import type { Product } from '@/modules/menu/types';

export function priceRange(p: Product) {
  const prices = p.sizes.map((s) => s.price).filter((x): x is number => x != null);
  if (!prices.length) return 'Sob consulta';
  const min = Math.min(...prices);
  return p.sizes.length > 1 && prices.length > 1 && Math.max(...prices) !== min ? `a partir de ${formatPrice(min)}` : formatPrice(min);
}

export function ProductCard({ product, onSelect }: { product: Product; onSelect: (p: Product) => void }) {
  const unavailable = product.available === false;
  return (
    <article
      className={cn(
        'group relative flex h-full flex-col bg-graphite/40 ring-1 ring-cream/[0.06] transition duration-500 ease-lux hover:bg-graphite/80 hover:ring-flame/30',
        unavailable && 'opacity-60',
      )}
    >
      <div className="relative overflow-hidden">
        <Picture
          src={product.image}
          alt={product.name}
          aspect="4/3"
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 45vw, 100vw"
          imgClassName="transition-transform duration-[1.4s] ease-lux group-hover:scale-[1.06]"
        />
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        {product.tags?.includes('vegetariana') && (
          <span className="absolute left-4 top-4 bg-ink/75 px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-cream/90 backdrop-blur">
            Vegetariana
          </span>
        )}
        {unavailable && (
          <span className="absolute right-4 top-4 bg-brand px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-cream">
            Indisponível
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-[1.5rem] font-normal leading-tight text-cream">
          {/* O botão cobre o card inteiro: toda a área é clicável, mas há um único alvo de foco. */}
          <button
            type="button"
            onClick={() => onSelect(product)}
            disabled={unavailable}
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-flame"
          >
            {product.name}
          </button>
        </h3>
        {product.description && <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-cream/60">{product.description}</p>}
        {product.ingredients.length > 0 && (
          <p className="mt-3 text-[0.8rem] italic text-cream/60">{product.ingredients.join(' · ')}</p>
        )}
        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <div>
            <p className="text-[0.62rem] uppercase tracking-[0.2em] text-cream/65">
              {product.sizes.length > 1 ? product.sizes.map((s) => s.label).join(' · ') : product.sizes[0]?.label}
            </p>
            <p className="mt-1 font-semibold text-flame">{priceRange(product)}</p>
          </div>
          <span
            aria-hidden
            className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-flame/50 text-flame transition duration-500 ease-lux group-hover:rotate-90 group-hover:bg-flame group-hover:text-ink"
          >
            <Plus className="h-5 w-5" strokeWidth={1.6} />
          </span>
        </div>
      </div>
    </article>
  );
}

export function ProductCardSkeleton() {
  return (
    <div className="bg-graphite/40 ring-1 ring-cream/[0.06]" aria-hidden>
      <div className="skeleton aspect-[4/3]" />
      <div className="space-y-3 p-6">
        <div className="skeleton h-7 w-2/3" />
        <div className="skeleton h-3.5 w-full" />
        <div className="skeleton h-3.5 w-4/5" />
        <div className="flex items-end justify-between pt-6">
          <div className="skeleton h-4 w-24" />
          <div className="skeleton h-11 w-11 rounded-full" />
        </div>
      </div>
    </div>
  );
}
