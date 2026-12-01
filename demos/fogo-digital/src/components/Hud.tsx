import type { ReactNode } from 'react';

/** Rótulo HUD: "01 / 06 — SOBRE" com marcador pulsante. */
export function Hud({ n, total = 6, label }: { n: number; total?: number; label: string }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[0.7rem] uppercase tracking-[0.3em] text-bone/60">
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-fire opacity-70 motion-reduce:hidden" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-fire" />
      </span>
      <span className="text-volt">{String(n).padStart(2, '0')}</span>
      <span>/ {String(total).padStart(2, '0')}</span>
      <span aria-hidden className="h-px w-8 bg-bone/25" />
      <span>{label}</span>
    </p>
  );
}

/** Título enorme. */
export function FireTitle({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h2 className={`font-display uppercase leading-[0.92] tracking-tight text-bone ${className}`}>{children}</h2>;
}
