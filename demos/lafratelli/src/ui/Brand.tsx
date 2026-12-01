import type { ReactNode } from 'react';
import { brand } from '../data/lafratelli';

/** Bandeira italiana — a assinatura que abre cada página do cardápio. */
export function Flag({ className = 'h-[6px] w-8' }: { className?: string }) {
  return (
    <span aria-hidden className={`flex overflow-hidden ${className}`}>
      <span className="flex-1 bg-bandeira-verde" />
      <span className="flex-1 bg-bandeira-branco" />
      <span className="flex-1 bg-bandeira-vermelho" />
    </span>
  );
}

/** Logotipo no padrão do cardápio: bandeira, "LA FRATELLI" e "Pizzaria Express" em script. */
export function Logo({ size = 'sm', tone = 'paper' }: { size?: 'sm' | 'lg'; tone?: 'paper' | 'vinho' }) {
  const lg = size === 'lg';
  const color = tone === 'paper' ? 'text-paper' : 'text-vinho';
  return (
    <span className={`inline-flex flex-col items-center leading-none ${color}`}>
      <Flag className={lg ? 'mb-3 h-3 w-14' : 'mb-1.5 h-[5px] w-7'} />
      <span className={`menu-title ${lg ? 'text-[clamp(2.2rem,6vw,3.4rem)] tracking-[0.06em]' : 'text-[1.3rem] tracking-[0.06em]'}`}>{brand.name}</span>
      <span className={`font-script ${lg ? 'mt-1 text-[clamp(1.4rem,3vw,2rem)]' : '-mt-0.5 text-[0.95rem]'} opacity-90`}>{brand.tagline}</span>
    </span>
  );
}

/** Canto ornamental de filete duplo, como nas páginas do cardápio. */
function Corner({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 56 56" className={`absolute h-10 w-10 sm:h-14 sm:w-14 ${className}`} fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M1 55V1h54" />
      <path d="M7 55V7h48" opacity="0.55" />
      <path d="M1 14h6M14 1v6" />
      <rect x="10.5" y="10.5" width="5" height="5" transform="rotate(45 13 13)" />
    </svg>
  );
}

/** Moldura de página do cardápio: filete fino com cantos ornamentais. */
export function Frame({ children, className = '', tone = 'text-paper/60' }: { children?: ReactNode; className?: string; tone?: string }) {
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className={`pointer-events-none absolute inset-0 ${tone}`}>
        <span className="absolute inset-3 border border-current opacity-40 sm:inset-4" />
        <Corner className="left-0 top-0" />
        <Corner className="right-0 top-0 rotate-90" />
        <Corner className="bottom-0 right-0 rotate-180" />
        <Corner className="bottom-0 left-0 -rotate-90" />
      </div>
      {children}
    </div>
  );
}

/** Rodapé de página como no cardápio impresso: "La Fratelli • Página 1|3". */
export function Folio({ n, of = 3 }: { n: number; of?: number }) {
  return (
    <p className="font-serif text-xs tracking-[0.2em] text-current opacity-70">
      La Fratelli <span aria-hidden>•</span> Página {n}|{of}
    </p>
  );
}
