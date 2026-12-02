import { X } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Folha que sobe de baixo no celular e vira janela centralizada no computador.
 * Foco preso, Esc fecha, foco volta ao botão de origem, rolagem do fundo travada.
 */
export function Sheet({ open, onClose, label, children, footer }: { open: boolean; onClose: () => void; label: string; children: ReactNode; footer?: ReactNode }) {
  const panel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (open) {
      setMounted(true);
      requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
    } else {
      setShown(false);
      const t = setTimeout(() => setMounted(false), 260);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const y = window.scrollY;
    document.body.style.cssText = `position:fixed;top:-${y}px;left:0;right:0;overflow:hidden`;
    const t = setTimeout(() => panel.current?.focus(), 30);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panel.current) return;
      const f = panel.current.querySelectorAll<HTMLElement>('button:not([disabled]),input,textarea,a[href],[tabindex="0"]');
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', key);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', key);
      document.body.style.cssText = '';
      window.scrollTo(0, y);
      prev?.focus();
    };
  }, [open, onClose]);

  if (!mounted) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center md:items-center md:p-6">
      <div aria-hidden onClick={onClose} className={`absolute inset-0 bg-tinta/55 transition-opacity duration-200 ${shown ? 'opacity-100' : 'opacity-0'}`} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-white outline-none transition duration-[260ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] md:max-h-[86dvh] md:max-w-[34rem] md:rounded-2xl ${shown ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-100 md:translate-y-4 md:opacity-0'}`}
      >
        <span aria-hidden className="absolute left-1/2 top-2 z-20 h-1 w-10 -translate-x-1/2 rounded-full bg-white/80 shadow md:hidden" />
        <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-white text-tinta shadow-[0_1px_4px_rgba(0,0,0,0.18)]">
          <X className="h-[18px] w-[18px]" />
        </button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <div className="border-t border-linha bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3">{footer}</div>}
      </div>
    </div>
  );
}
