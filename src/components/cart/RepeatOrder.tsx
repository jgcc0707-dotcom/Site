import { RotateCcw } from 'lucide-react';
import { useToast } from '@/components/ui/Toast';
import { cn, plural } from '@/lib/format';
import { useCart } from '@/modules/cart/CartContext';
import { relativeDay, useLastOrder } from '@/modules/cart/lastOrder';
import { itemTitle } from '@/modules/cart/types';

/** Cartão "Repetir último pedido": recoloca os itens no carrinho com um toque. */
export function RepeatOrder({ className, onDone }: { className?: string; onDone?: () => void }) {
  const last = useLastOrder();
  const { items, restore, open } = useCart();
  const toast = useToast();
  if (!last || items.length) return null;
  const count = last.items.reduce((n, i) => n + i.qty, 0);

  return (
    <div className={cn('w-full border border-flame/25 bg-flame/[0.05] p-5 text-left', className)}>
      <p className="text-[0.66rem] font-semibold uppercase tracking-[0.2em] text-flame">Seu último pedido · {relativeDay(last.sentAt)}</p>
      <p className="mt-2 line-clamp-2 text-sm text-cream/80">
        {last.items.map((i) => `${i.qty}× ${itemTitle(i)}`).join(', ')}
      </p>
      <button
        type="button"
        onClick={() => {
          restore(last.items);
          onDone?.();
          open();
          toast({ tone: 'success', title: 'Pedido anterior de volta ao carrinho', description: `${plural(count, 'item', 'itens')} — revise e envie.` });
        }}
        className="group mt-4 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-flame transition hover:text-flame-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
      >
        <RotateCcw className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-rotate-180" /> Repetir pedido
      </button>
    </div>
  );
}
