import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useEffect, useId, useRef, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/lib/format';

type Variant = 'drawer' | 'sheet' | 'fullscreen';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  /** Título acessível anunciado por leitores de tela. */
  title: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  /** Elemento a receber foco ao abrir (padrão: primeiro focável). */
  initialFocus?: React.RefObject<HTMLElement>;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Diálogo modal acessível: foco preso, Esc fecha, foco devolvido ao gatilho,
 * rolagem do fundo travada e anúncio correto para leitores de tela.
 */
export function Dialog({ open, onClose, title, variant = 'sheet', children, className, initialFocus }: DialogProps) {
  const panel = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const reduce = useReducedMotion();
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const t = window.setTimeout(() => {
      const target = initialFocus?.current ?? panel.current?.querySelector<HTMLElement>(FOCUSABLE) ?? panel.current;
      target?.focus({ preventScroll: true });
    }, 40);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const nodes = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (n) => n.offsetParent !== null,
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, onClose, initialFocus]);

  const motionProps = (() => {
    if (reduce) return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
    if (variant === 'drawer') return { initial: { x: '100%' }, animate: { x: 0 }, exit: { x: '100%' } };
    if (variant === 'fullscreen') return { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 } };
    return { initial: { y: '100%', opacity: 0.6 }, animate: { y: 0, opacity: 1 }, exit: { y: '100%', opacity: 0.6 } };
  })();

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <div
          role="presentation"
          className={cn(
            'fixed inset-0 z-[70] flex',
            variant === 'drawer' && 'justify-end',
            variant === 'sheet' && 'items-end justify-center md:items-center md:p-6',
          )}
        >
          <motion.div
            aria-hidden
            className="absolute inset-0 bg-black/70 backdrop-blur-[3px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
          />
          <motion.div
            ref={panel}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            tabIndex={-1}
            {...motionProps}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              'relative flex flex-col bg-ink text-cream outline-none',
              variant === 'drawer' &&
                'h-full w-full border-l border-flame/15 shadow-[-30px_0_80px_-20px_rgba(0,0,0,0.8)] sm:max-w-[30rem]',
              variant === 'sheet' &&
                'max-h-[92dvh] w-full rounded-t-[1.25rem] border-t border-flame/20 md:max-h-[88vh] md:w-[min(58rem,100%)] md:rounded-none md:border',
              variant === 'fullscreen' && 'h-full w-full bg-ink/95',
              className,
            )}
          >
            <h2 id={titleId} className="sr-only">
              {title}
            </h2>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
