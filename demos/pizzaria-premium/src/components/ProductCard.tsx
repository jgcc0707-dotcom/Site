import { Plus } from 'lucide-react';
import { brl } from '../lib/format';
import { asset } from '../lib/image';
import { discountFor, flavorPrice, simplePrice } from '../lib/pricing';
import type { Catalog, Product } from '../lib/types';
import { useCart } from '../state/cart';

/** Linha de preço: por tamanho (pizza) ou preço único. */
export function PriceLines({ product, cat }: { product: Product; cat: Catalog }) {
  const off = discountFor(product, cat);
  if (product.price != null) {
    const v = simplePrice(product, cat)!;
    return (
      <span className="">
        {off > 0 && <s className="mr-1.5 text-[0.8rem] text-ink-3">{brl(product.price)}</s>}
        <span className="font-semibold">{brl(v)}</span>
      </span>
    );
  }
  const sizes = cat.sizes.filter((s) => product.sizePrices[s.id] != null);
  if (!sizes.length) return <span className="text-[0.82rem] text-ink-3">Preço sob consulta</span>;
  return (
    <dl className="grid grid-cols-[auto_auto] items-baseline justify-end gap-x-2 text-right">
      {sizes.map((s, i) => (
        <span key={s.id} className="contents">
          <dt className="text-[0.64rem] font-medium uppercase tracking-[0.06em] text-ink-3">{s.name}</dt>
          <dd className={`text-[0.86rem] ${i === sizes.length - 1 ? 'font-semibold' : ''}`}>{brl(flavorPrice(product, s.id, cat)!)}</dd>
        </span>
      ))}
    </dl>
  );
}

const shorten = (d: string, prefix?: string) => (prefix && d.startsWith(prefix) ? d.slice(prefix.length).replace(/^./, (c) => c.toUpperCase()) : d);

export function ProductCard({ product, cat, commonPrefix }: { product: Product; cat: Catalog; commonPrefix?: string }) {
  const { openProduct } = useCart();
  const off = discountFor(product, cat);
  return (
    <button type="button" onClick={() => openProduct(product)} className="group flex h-full w-full gap-3.5 rounded-2xl border border-line bg-white p-3 text-left transition duration-200 hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0" aria-label={`${product.name}${product.code ? `, número ${product.code}` : ''}`}>
      <span className="relative h-[96px] w-[96px] shrink-0 overflow-hidden rounded-xl bg-paper-2 sm:h-[108px] sm:w-[108px]">
        {product.imageUrl ? (
          <img src={asset(product.imageUrl)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        ) : (
          <span aria-hidden className="grid h-full w-full place-items-center bg-brand-soft">
            <span className="font-serif text-[2.6rem] leading-none text-brand/80">{product.code || product.name[0]}</span>
          </span>
        )}
        {off > 0 && <span className="absolute left-1.5 top-1.5 rounded bg-accent px-1.5 py-0.5 text-[0.68rem] font-bold text-ink">-{off}%</span>}
      </span>
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="flex items-baseline gap-2">
          {product.code && <span className="text-[0.7rem] font-medium text-ink-3">{product.code}</span>}
          <span className="text-[0.98rem] font-semibold leading-snug">{product.name}</span>
        </span>
        {product.description && <span className="mt-1 line-clamp-2 text-[0.8rem] leading-snug text-ink-3">{shorten(product.description, commonPrefix)}</span>}
        <span className="mt-auto flex items-end justify-between gap-2 pt-2">
          <PriceLines product={product} cat={cat} />
          <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-brand transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
            <Plus className="h-4 w-4" strokeWidth={2.4} />
          </span>
        </span>
      </span>
    </button>
  );
}
