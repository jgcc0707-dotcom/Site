import { ShoppingBag, X } from 'lucide-react';
import { useEffect, useId, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Dialog } from '@/components/ui/Dialog';
import { Picture } from '@/components/ui/Picture';
import { QuantityStepper } from '@/components/ui/QuantityStepper';
import { useToast } from '@/components/ui/Toast';
import { cn, formatPrice } from '@/lib/format';
import { useCart } from '@/modules/cart/CartContext';
import type { Product } from '@/modules/menu/types';

export function ProductDialog({ product, categoryName, onClose }: { product: Product | null; categoryName?: string; onClose: () => void }) {
  const { add, open: openCart } = useCart();
  const toast = useToast();
  const [sizeId, setSizeId] = useState<string>('');
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState('');
  const noteId = useId();

  useEffect(() => {
    if (!product) return;
    // Pré-seleciona o primeiro tamanho, respeitando a ordem definida no cardápio.
    setSizeId(product.sizes[0]?.id ?? '');
    setQty(1);
    setNote('');
  }, [product]);

  const size = product?.sizes.find((s) => s.id === sizeId);
  const total = size?.price != null ? size.price * qty : null;

  const confirm = () => {
    if (!product || !size) return;
    add(product, size, qty, note);
    onClose();
    toast({
      tone: 'success',
      title: `${qty}× ${product.name} adicionad${qty > 1 ? 'as' : 'a'} ao pedido`,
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
            </div>
            <div className="flex min-h-0 flex-1 flex-col md:overflow-y-auto">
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
                <Button size="lg" className="min-w-0 flex-1 px-4" onClick={confirm} disabled={!size || product.available === false}>
                  <ShoppingBag className="h-4 w-4" />
                  <span>Adicionar</span>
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
