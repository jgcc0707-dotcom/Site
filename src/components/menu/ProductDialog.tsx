import { Check, ShoppingBag, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Picture } from '@/components/ui/Picture';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { useToast } from '@/components/ui/Toast';
import { cn, formatPrice } from '@/lib/format';
import { useCart } from '@/modules/cart/CartContext';
import { halfCandidates, halfGroup, halfPrice } from '@/modules/menu/pricing';
import type { Product } from '@/modules/menu/types';
import { useMenu } from '@/modules/menu/useMenu';

export function ProductDialog({ product, categoryName, onClose }: { product: Product | null; categoryName?: string; onClose: () => void }) {
  const { add, open: openCart } = useCart();
  const toast = useToast();
  const [sizeId, setSizeId] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const [halfOn, setHalfOn] = useState(false);
  const [halfId, setHalfId] = useState<string | null>(null);
  const noteId = useId();
  const halfSwitchId = useId();
  const { menu } = useMenu();

  useEffect(() => {
    if (!product) return;
    // Pré-seleciona o primeiro tamanho, respeitando a ordem definida no cardápio.
    setSizeId(product.sizes[0]?.id ?? '');
    setQty(1);
    setNote('');
    setHalfOn(false);
    setHalfId(null);
  }, [product]);

  const size = product?.sizes.find((s) => s.id === sizeId);
  const pricing = menu?.halfAndHalf?.pricing ?? 'maior';
  const canHalf = !!product && !!halfGroup(menu, product);
  const candidates = product && canHalf ? halfCandidates(menu, product, sizeId) : [];
  const halfProduct = halfOn ? candidates.find((c) => c.id === halfId) ?? null : null;
  const unit = halfProduct && product ? halfPrice(product.sizes, halfProduct.sizes, sizeId, pricing) : size?.price ?? null;
  const total = unit != null ? unit * qty : null;
  const needsHalf = halfOn && !halfProduct;

  // Se o tamanho mudar e o 2º sabor não tiver esse tamanho, desmarca.
  useEffect(() => {
    if (halfId && !candidates.some((c) => c.id === halfId)) setHalfId(null);
  }, [candidates, halfId]);

  const confirm = () => {
    if (!product || !size || needsHalf) return;
    add(product, size, qty, note, halfProduct ? { product: halfProduct, pricing } : undefined);
    onClose();
    const name = halfProduct ? `½ ${product.name} + ½ ${halfProduct.name}` : product.name;
    toast({
      tone: 'success',
      title: `${qty}× ${name} adicionad${qty > 1 ? 'as' : 'a'} ao pedido`,
      description: `${size.label}${size.detail ? ` · ${size.detail}` : ''}`,
      action: { label: 'Ver pedido', onClick: openCart },
    });
  };

  return (
    <Dialog open={!!product} onClose={onClose} title={product?.name ?? 'Produto'} variant="sheet">
      {product && (
        <>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-ink/70 text-cream backdrop-blur transition hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
            aria-label="Fechar"
          >
            <X className="h-5 w-5" strokeWidth={1.6} />
          </button>
          <div className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-cream/20 md:hidden" aria-hidden />
          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto md:h-[min(40rem,82vh)] md:flex-row md:overflow-hidden">
            <div className="relative mt-3 aspect-[16/10] w-full shrink-0 md:mt-0 md:aspect-auto md:h-auto md:w-[48%]">
              <Picture src={product.image} alt={product.name} sizes="(min-width: 768px) 46vw, 100vw" fill priority />
              {/* Meio a meio: a foto se divide e mostra os dois sabores */}
              {halfProduct && (
                <>
                  <div className="absolute inset-0 animate-fade-in [clip-path:inset(0_0_0_50%)]">
                    <Picture src={halfProduct.image} alt={halfProduct.name} sizes="(min-width: 768px) 46vw, 100vw" fill priority />
                  </div>
                  <span aria-hidden className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-cream shadow-[0_0_18px_rgba(0,0,0,0.6)]" />
                  <span className="absolute bottom-4 left-4 max-w-[45%] truncate bg-ink/80 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-cream backdrop-blur">
                    ½ {product.name}
                  </span>
                  <span className="absolute bottom-4 right-4 max-w-[45%] truncate bg-ink/80 px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-cream backdrop-blur">
                    ½ {halfProduct.name}
                  </span>
                </>
              )}
            </div>
            <div className="flex min-h-0 min-w-0 flex-1 flex-col md:overflow-y-auto md:overflow-x-hidden">
              <div className="flex-1 p-6 sm:p-8">
                {categoryName && <p className="text-eyebrow font-semibold uppercase text-flame">{categoryName}</p>}
                <p aria-hidden className="mt-3 font-display text-[2.1rem] font-normal leading-tight text-cream">
                  {product.name}
                </p>
                {product.description && <p className="mt-4 leading-relaxed text-cream/70">{product.description}</p>}

                {product.ingredients.length > 0 && (
                  <div className="mt-6">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/60">Ingredientes</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {product.ingredients.map((i) => (
                        <li key={i} className="border border-cream/15 px-3 py-1.5 text-[0.8rem] text-cream/80">
                          {i}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <fieldset className="mt-7">
                  <legend className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/60">Tamanho</legend>
                  <div className="mt-3 grid gap-2">
                    {product.sizes.map((s) => {
                      const checked = s.id === sizeId;
                      return (
                        <label
                          key={s.id}
                          className={cn(
                            'flex min-h-14 cursor-pointer items-center justify-between gap-4 border px-4 py-3 transition duration-300 ease-lux has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-flame',
                            checked ? 'border-flame bg-flame/[0.08]' : 'border-cream/15 hover:border-cream/35',
                          )}
                        >
                          <span className="flex items-center gap-3">
                            <input type="radio" name="size" value={s.id} checked={checked} onChange={() => setSizeId(s.id)} className="sr-only" />
                            <span aria-hidden className={cn('grid h-4 w-4 place-items-center rounded-full border', checked ? 'border-flame' : 'border-cream/40')}>
                              {checked && <span className="h-2 w-2 rounded-full bg-flame" />}
                            </span>
                            <span>
                              <span className="font-medium text-cream">{s.label}</span>
                              {s.detail && <span className="ml-2 text-sm text-cream/60">{s.detail}</span>}
                            </span>
                          </span>
                          <span className={cn('text-sm font-semibold tabular-nums', checked ? 'text-flame' : 'text-cream/70')}>{formatPrice(s.price)}</span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {canHalf && (
                  <div className="mt-7 min-w-0 border border-cream/12 bg-graphite/40">
                    <label htmlFor={halfSwitchId} className="flex cursor-pointer items-center justify-between gap-4 px-4 py-4">
                      <span>
                        <span className="block font-medium text-cream">Pizza meio a meio</span>
                        <span className="mt-0.5 block text-xs text-cream/60">
                          Escolha outro sabor para a segunda metade ·{' '}
                          {pricing === 'media' ? 'preço pela média dos dois' : 'vale o preço do sabor mais caro'}
                        </span>
                      </span>
                      <span className="relative inline-flex shrink-0">
                        <input
                          id={halfSwitchId}
                          type="checkbox"
                          role="switch"
                          checked={halfOn}
                          onChange={(e) => setHalfOn(e.target.checked)}
                          className="peer sr-only"
                        />
                        <span
                          aria-hidden
                          className="h-7 w-12 rounded-full bg-cream/15 transition peer-checked:bg-basil-bright peer-focus-visible:ring-2 peer-focus-visible:ring-flame"
                        />
                        <span
                          aria-hidden
                          className="absolute left-1 top-1 h-5 w-5 rounded-full bg-cream shadow transition-transform duration-300 ease-lux peer-checked:translate-x-5"
                        />
                      </span>
                    </label>
                    {halfOn && (
                      <fieldset className="border-t border-cream/10 px-4 pb-4 pt-3">
                        <legend className="sr-only">Segundo sabor</legend>
                        {candidates.length === 0 ? (
                          <p className="text-sm text-cream/60">Nenhum outro sabor disponível neste tamanho.</p>
                        ) : (
                          <div className="grid max-h-64 grid-cols-1 gap-1.5 overflow-y-auto overflow-x-hidden pr-1">
                            {candidates.map((c) => {
                              const checked = c.id === halfId;
                              const price = product ? halfPrice(product.sizes, c.sizes, sizeId, pricing) : null;
                              return (
                                <label
                                  key={c.id}
                                  className={cn(
                                    'flex min-w-0 cursor-pointer items-center gap-3 border p-2 pr-3 transition duration-300 ease-lux has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-flame',
                                    checked ? 'border-flame bg-flame/[0.08]' : 'border-transparent hover:border-cream/20',
                                  )}
                                >
                                  <input type="radio" name="half" value={c.id} checked={checked} onChange={() => setHalfId(c.id)} className="sr-only" />
                                  <Picture src={c.image} alt="" aspect="1/1" sizes="48px" className="h-12 w-12 shrink-0" />
                                  <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-medium text-cream">{c.name}</span>
                                    <span className="block truncate text-xs text-cream/55">{c.ingredients.join(', ')}</span>
                                  </span>
                                  <span className={cn('shrink-0 text-xs font-semibold tabular-nums', checked ? 'text-flame' : 'text-cream/60')}>
                                    {formatPrice(price)}
                                  </span>
                                  <span
                                    aria-hidden
                                    className={cn(
                                      'grid h-5 w-5 shrink-0 place-items-center rounded-full border',
                                      checked ? 'border-flame bg-flame text-ink' : 'border-cream/30',
                                    )}
                                  >
                                    {checked && <Check className="h-3 w-3" strokeWidth={3} />}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        )}
                      </fieldset>
                    )}
                  </div>
                )}

                <div className="mt-7">
                  <label htmlFor={noteId} className="flex items-baseline justify-between text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-cream/60">
                    Observações <span className="text-[0.62rem] font-medium normal-case tracking-normal text-cream/60">{note.length}/200</span>
                  </label>
                  <textarea
                    id={noteId}
                    value={note}
                    maxLength={200}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ex.: sem cebola, bem assada…"
                    className="mt-3 min-h-[5rem] w-full resize-none border border-cream/15 bg-graphite/60 px-4 py-3 text-sm text-cream placeholder:text-cream/45 transition focus:border-flame focus:outline-none focus:ring-1 focus:ring-flame"
                  />
                </div>
              </div>

              <div className="sticky bottom-0 flex items-center gap-3 border-t border-cream/10 bg-ink/95 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] backdrop-blur sm:gap-4 sm:p-6">
                <QuantityStepper value={qty} onChange={setQty} label={`Quantidade de ${product.name}`} />
                <Button size="lg" className="min-w-0 flex-1 px-4" onClick={confirm} disabled={!size || needsHalf || product.available === false}>
                  <ShoppingBag className="h-4 w-4" />
                  <span>{needsHalf ? 'Escolha o 2º sabor' : 'Adicionar'}</span>
                  {total != null && <span className="tabular-nums">· {formatPrice(total)}</span>}
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </Dialog>
  );
}
