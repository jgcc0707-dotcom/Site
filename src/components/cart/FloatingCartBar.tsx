import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useCart } from '@/modules/cart/CartContext';
import { formatTotal, plural } from '@/lib/format';

/** Barra de pedido fixa no rodapé em telas pequenas — o carrinho sempre a um toque. */
export function FloatingCartBar() {
  const { count, subtotal, open, isOpen, hasUnpricedItems } = useCart();
  return (
    <AnimatePresence>
      {count > 0 && !isOpen && (
        <motion.div
          initial={{ y: 120 }}
          animate={{ y: 0 }}
          exit={{ y: 120 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:hidden"
        >
          <button
            type="button"
            onClick={open}
            className="flex w-full items-center justify-between gap-4 bg-flame px-5 py-4 text-ink shadow-[0_20px_50px_-10px_rgba(0,0,0,0.9)] transition active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cream"
          >
            <span className="flex items-center gap-3">
              <span className="grid h-7 min-w-7 place-items-center rounded-full bg-ink px-1.5 text-xs font-bold text-flame">{count}</span>
              <span className="text-[0.7rem] font-bold uppercase tracking-[0.2em]">Ver pedido</span>
            </span>
            <span className="flex items-center gap-2 text-sm font-bold">
              <span className="sr-only">{plural(count, 'item', 'itens')}, subtotal</span>
              {formatTotal(subtotal, hasUnpricedItems)}
              {hasUnpricedItems && subtotal > 0 && '+'}
              <ArrowRight className="h-4 w-4" />
            </span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
