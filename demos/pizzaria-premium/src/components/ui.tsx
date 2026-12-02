import { Check, Minus, Plus, X } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';

/* ------------------------------------------------------------------ Sheet */
/**
 * Folha que sobe de baixo no celular e vira janela/lateral no computador.
 * Foco preso, Esc fecha, foco volta à origem, rolagem do fundo travada.
 */
export function Sheet({ open, onClose, label, children, footer, side = false, wide = false }: { open: boolean; onClose: () => void; label: string; children: ReactNode; footer?: ReactNode; side?: boolean; wide?: boolean }) {
  const panel = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    if (open) {
      setMounted(true);
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setShown(true)));
      return () => cancelAnimationFrame(r);
    }
    setShown(false);
    const t = setTimeout(() => setMounted(false), 260);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement as HTMLElement | null;
    const y = window.scrollY;
    const body = document.body.style.cssText;
    document.body.style.cssText = `position:fixed;top:-${y}px;left:0;right:0;overflow:hidden`;
    const t = setTimeout(() => panel.current?.focus(), 40);
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current();
      if (e.key !== 'Tab' || !panel.current) return;
      const f = [...panel.current.querySelectorAll<HTMLElement>('button:not([disabled]),input:not([disabled]),select,textarea,a[href],[tabindex="0"]')].filter((el) => el.offsetParent !== null);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) {
        e.preventDefault();
        f[f.length - 1].focus();
      } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) {
        e.preventDefault();
        f[0].focus();
      }
    };
    document.addEventListener('keydown', key);
    return () => {
      clearTimeout(t);
      document.removeEventListener('keydown', key);
      document.body.style.cssText = body;
      window.scrollTo(0, y);
      prev?.focus?.();
    };
  }, [open]);

  if (!mounted) return null;
  const pos = side ? 'md:items-stretch md:justify-end md:p-0' : 'md:items-center md:p-6';
  const size = side ? 'md:h-full md:max-h-none md:max-w-[440px] md:rounded-none md:rounded-l-2xl' : wide ? 'md:max-h-[88dvh] md:max-w-[880px] md:rounded-2xl' : 'md:max-h-[88dvh] md:max-w-[560px] md:rounded-2xl';
  const anim = shown ? 'translate-y-0 md:translate-x-0 opacity-100' : side ? 'translate-y-full md:translate-y-0 md:translate-x-full' : 'translate-y-full md:translate-y-4 md:opacity-0';
  return (
    <div className={`fixed inset-0 z-[70] flex items-end justify-center ${pos}`}>
      <div aria-hidden onClick={() => closeRef.current()} className={`absolute inset-0 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-200 ${shown ? 'opacity-100' : 'opacity-0'}`} />
      <div ref={panel} role="dialog" aria-modal="true" aria-label={label} tabIndex={-1} className={`relative flex max-h-[94dvh] w-full flex-col overflow-clip rounded-t-[22px] bg-white outline-none transition duration-[260ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] ${size} ${anim}`}>
        <span aria-hidden className="absolute left-1/2 top-2 z-20 h-1 w-10 -translate-x-1/2 rounded-full bg-ink/15 md:hidden" />
        <button type="button" onClick={() => closeRef.current()} aria-label="Fechar" className="absolute right-3 top-3 z-20 grid h-9 w-9 place-items-center rounded-full bg-white/95 text-ink shadow-[0_1px_4px_rgba(0,0,0,0.18)] transition hover:bg-paper">
          <X className="h-[18px] w-[18px]" />
        </button>
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</div>
        {footer && <div className="border-t border-line bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 md:px-5">{footer}</div>}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ Stepper */
export function Stepper({ value, onChange, min = 1, max = 30, label, small = false }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string; small?: boolean }) {
  const h = small ? 'h-9' : 'h-11';
  return (
    <div role="group" aria-label={label} className={`flex ${h} shrink-0 items-center rounded-lg border border-line bg-white`}>
      <button type="button" aria-label="Diminuir quantidade" disabled={value <= min} onClick={() => onChange(value - 1)} className="grid h-full w-9 place-items-center text-brand disabled:text-ink-3/40">
        <Minus className="h-4 w-4" strokeWidth={2.4} />
      </button>
      <output aria-live="polite" className="w-6 text-center text-[0.92rem] font-semibold">{value}</output>
      <button type="button" aria-label="Aumentar quantidade" disabled={value >= max} onClick={() => onChange(value + 1)} className="grid h-full w-9 place-items-center text-brand disabled:text-ink-3/40">
        <Plus className="h-4 w-4" strokeWidth={2.4} />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ Group / Choice (padrão de app de delivery) */
export function OptionGroup({ title, hint, required, done, error, errorText, children, id }: { title: string; hint?: string; required?: boolean; done?: boolean; error?: boolean; errorText?: string; children: ReactNode; id?: string }) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-2">
      <header className={`sticky top-0 z-10 flex items-center justify-between gap-3 py-3 pl-4 pr-14 transition-colors md:pl-5 ${error ? 'bg-brand-soft' : 'bg-paper'}`}>
        <div>
          <h3 className="text-[0.95rem] font-semibold">{title}</h3>
          {(hint || error) && <p className={`text-[0.8rem] ${error ? 'font-medium text-brand' : 'text-ink-3'}`}>{error ? errorText ?? 'Selecione uma opção para continuar' : hint}</p>}
        </div>
        {required &&
          (done ? (
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ok text-white" aria-label="Concluído">
              <Check className="h-3.5 w-3.5" strokeWidth={3} />
            </span>
          ) : (
            <span className="shrink-0 rounded bg-ink px-1.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.04em] text-white">Obrigatório</span>
          ))}
      </header>
      <div className="divide-y divide-line px-4 md:px-5">{children}</div>
    </section>
  );
}

export function Choice({ type, name, checked, onChange, label, sub, price, disabled }: { type: 'radio' | 'checkbox'; name: string; checked: boolean; onChange: () => void; label: ReactNode; sub?: ReactNode; price?: ReactNode; disabled?: boolean }) {
  return (
    <label className={`flex items-center justify-between gap-4 py-3.5 ${disabled ? 'cursor-not-allowed opacity-45' : 'cursor-pointer'}`}>
      <span className="min-w-0">
        <span className="block text-[0.92rem]">{label}</span>
        {sub && <span className="mt-0.5 block text-[0.78rem] leading-snug text-ink-3">{sub}</span>}
        {price && <span className="mt-0.5 block text-[0.85rem] text-ink-2">{price}</span>}
      </span>
      <input type={type} name={name} checked={checked} disabled={disabled} onChange={onChange} className="peer sr-only" />
      <span aria-hidden className={`grid h-[22px] w-[22px] shrink-0 place-items-center border-2 transition peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brand ${type === 'radio' ? 'rounded-full' : 'rounded-[5px]'} ${checked ? 'border-brand bg-brand' : 'border-ink-3/55 bg-white'}`}>
        {checked && (type === 'radio' ? <span className="h-2 w-2 rounded-full bg-white" /> : <Check className="h-3.5 w-3.5 text-white" strokeWidth={3} />)}
      </span>
    </label>
  );
}

/* ------------------------------------------------------------------ Field */
export function Field({ label, error, hint, optional, children, htmlFor }: { label: string; error?: string; hint?: string; optional?: boolean; children: ReactNode; htmlFor: string }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="label">
        {label} {optional && <span className="font-normal text-ink-3">(opcional)</span>}
      </label>
      <div className="mt-1">{children}</div>
      {error ? <p id={`${htmlFor}-erro`} className="mt-1 text-[0.75rem] font-medium text-brand">{error}</p> : hint ? <p className="mt-1 text-[0.75rem] text-ink-3">{hint}</p> : null}
    </div>
  );
}

/* ------------------------------------------------------------------ Skeleton */
export const Skel = ({ className }: { className: string }) => <div aria-hidden className={`skeleton rounded-lg ${className}`} />;

/* ------------------------------------------------------------------ Toasts */
interface Toast { id: number; text: string; action?: { label: string; run: () => void }; tone: 'ok' | 'error' }
const ToastCtx = createContext<(t: Omit<Toast, 'id' | 'tone'> & { tone?: Toast['tone'] }) => void>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [list, setList] = useState<Toast[]>([]);
  const push = useCallback((t: Omit<Toast, 'id' | 'tone'> & { tone?: Toast['tone'] }) => {
    const id = Date.now() + Math.random();
    setList((l) => [...l.slice(-2), { ...t, tone: t.tone ?? 'ok', id }]);
    setTimeout(() => setList((l) => l.filter((x) => x.id !== id)), t.action ? 5000 : 2800);
  }, []);
  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[88px] z-[80] flex flex-col items-center gap-2 px-4 md:bottom-6">
        {list.map((t) => (
          <div key={t.id} role={t.tone === 'error' ? 'alert' : 'status'} className={`pointer-events-auto flex animate-rise items-center gap-3 rounded-xl px-4 py-3 text-[0.88rem] text-white shadow-lift ${t.tone === 'error' ? 'bg-brand' : 'bg-ink'}`}>
            {t.tone === 'ok' && <Check className="h-4 w-4 shrink-0 text-accent" strokeWidth={2.6} />}
            <span>{t.text}</span>
            {t.action && (
              <button type="button" onClick={t.action.run} className="ml-1 font-semibold text-accent underline underline-offset-2">
                {t.action.label}
              </button>
            )}
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

/* ------------------------------------------------------------------ Confirmação */
export function useConfirm() {
  const [state, setState] = useState<{ text: string; confirm: string; resolve: (v: boolean) => void } | null>(null);
  const ask = (text: string, confirm = 'Confirmar') => new Promise<boolean>((resolve) => setState({ text, confirm, resolve }));
  const close = (v: boolean) => {
    state?.resolve(v);
    setState(null);
  };
  const dialog = (
    <Sheet open={!!state} onClose={() => close(false)} label="Confirmação">
      <div className="px-5 pb-5 pt-8">
        <p className="pr-8 text-[1rem] font-semibold leading-snug">{state?.text}</p>
        <div className="mt-6 flex gap-2">
          <button type="button" className="btn-ghost flex-1" onClick={() => close(false)}>Cancelar</button>
          <button type="button" className="btn-primary flex-1" onClick={() => close(true)}>{state?.confirm}</button>
        </div>
      </div>
    </Sheet>
  );
  return { ask, dialog };
}
