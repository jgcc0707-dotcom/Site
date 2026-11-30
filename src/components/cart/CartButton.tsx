import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '@/modules/cart/CartContext';
import { cn } from '@/lib/format';

export function CartButton({ className }: { className?: string }) {
  const { count, open } = useCart();
  return (
    <button
      type="button"
      onClick={open}
      className={cn(
        'relative grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition duration-300 ease-lux hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame active:scale-95',
        className,
      )}
      aria-label={count ? `Abrir pedido, ${count} ${count === 1 ? 'item' : 'itens'}` : 'Abrir pedido (vazio)'}
    >
      <ShoppingBag className="h-[1.15rem] w-[1.15rem]" strokeWidth={1.6} />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 22 }}
            aria-hidden
            className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[0.65rem] font-bold text-cream ring-2 ring-ink"
          >
            {count > 99 ? '99+' : count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
