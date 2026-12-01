import { AnimatePresence, motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { WhatsAppIcon } from '../components/WhatsAppIcon';
import { waUrl } from '../order/messages';
import { useOrder } from '../order/OrderContext';

export function WhatsAppFloat() {
  return (
    <a
      href={waUrl('Olá, Astrud! Gostaria de mais informações.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Astrud pelo WhatsApp"
      className="group fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 grid h-14 w-14 place-items-center rounded-full"
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-tangerine/30 [animation-duration:2.6s] motion-reduce:hidden" />
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-tangerine text-forest-deep shadow-[0_12px_30px_-8px_rgba(247,141,31,0.9)] ring-4 ring-forest-deep/80 transition group-hover:scale-110">
        <WhatsAppIcon className="h-6 w-6" />
      </span>
    </a>
  );
}

export function OrderToast() {
  const { toast, setOpen } = useOrder();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-[60] flex justify-center px-4">
      <AnimatePresence>
        {toast && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="pointer-events-auto flex items-center gap-3 rounded-full bg-forest-deep px-5 py-3 text-sm text-cream shadow-2xl">
            <Check className="h-4 w-4 text-tangerine" /> {toast}
            <button type="button" onClick={() => setOpen(true)} className="font-semibold text-tangerine underline-offset-4 hover:underline">
              Ver pedido
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
