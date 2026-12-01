import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

const FOCUSABLE = 'a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])';

/** Modal acessível: foco preso, Esc fecha, foco devolvido, rolagem travada. */
export function Dialog({
  open,
  onClose,
  label,
  children,
  side = false,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  /** true = painel lateral (pedido); false = janela central */
  side?: boolean;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => panel.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus(), 60);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const els = [...panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!els.length) return;
      if (e.shiftKey && document.activeElement === els[0]) {
        e.preventDefault();
        els[els.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === els[els.length - 1]) {
        e.preventDefault();
        els[0].focus();
      }
    };
    document.addEventListener('keydown', key);
    return () => {
      window.clearTimeout(t);
      document.body.style.overflow = '';
      document.removeEventListener('keydown', key);
      prev?.focus();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className={`fixed inset-0 z-[70] flex ${side ? 'justify-end' : 'items-end justify-center sm:items-center sm:p-6'}`}>
          <motion.div aria-hidden className="absolute inset-0 bg-forest-night/75 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-label={label}
            initial={reduce ? { opacity: 0 } : side ? { x: '100%' } : { y: 60, opacity: 0, scale: 0.97 }}
            animate={reduce ? { opacity: 1 } : side ? { x: 0 } : { y: 0, opacity: 1, scale: 1 }}
            exit={reduce ? { opacity: 0 } : side ? { x: '100%' } : { y: 40, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
            className={`relative flex flex-col bg-cream text-forest shadow-2xl ${side ? 'h-full w-full max-w-md' : 'max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-t-2xl sm:rounded-2xl'}`}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-cream/90 text-forest shadow ring-1 ring-forest/10 transition hover:bg-tangerine hover:text-forest-deep"
            >
              <X className="h-5 w-5" />
            </button>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
