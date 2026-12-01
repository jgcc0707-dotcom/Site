import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import type { ReactNode } from 'react';

/** Sequência de cores dos losangos, como no cardápio. */
const SEQ = ['#3E9BDB', '#E2283E', '#16337A', '#F6C445', '#3E9BDB', '#16337A', '#E2283E', '#F6C445'];

/** Faixa de losangos (borda arlequim) — vertical ou horizontal. */
export function HarlequinBand({ count = 14, className = '', offset = 0, animated = true }: { count?: number; className?: string; offset?: number; animated?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <svg viewBox={`0 0 ${count * 40} 60`} preserveAspectRatio="none" className={className} aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <motion.path
          key={i}
          d={`M${i * 40 + 20} 0 L${i * 40 + 40} 30 L${i * 40 + 20} 60 L${i * 40} 30 Z`}
          fill={SEQ[(i + offset) % SEQ.length]}
          initial={animated && !reduce ? { scale: 0, opacity: 0 } : false}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.035, type: 'spring', stiffness: 260, damping: 18 }}
          style={{ transformOrigin: `${i * 40 + 20}px 30px` }}
        />
      ))}
    </svg>
  );
}

/** Padrão arlequim de fundo: losangos alternados com espaço creme, como no cardápio (tile contínuo). */
export const harlequinBg = (() => {
  const w = 60;
  const h = 96;
  const cols = 4;
  const rows = 4;
  const k = 0.86; // tamanho do losango dentro da célula (deixa a fresta creme)
  const dia = (cx: number, cy: number, color: string) =>
    `<path d='M${cx} ${cy - (h / 2) * k} L${cx + (w / 2) * k} ${cy} L${cx} ${cy + (h / 2) * k} L${cx - (w / 2) * k} ${cy} Z' fill='${color}'/>`;
  const out: string[] = [`<rect width='${cols * w}' height='${rows * h}' fill='%23FBF5E6'/>`.replace('%23', '#')];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) out.push(dia(c * w + w / 2, r * h + h / 2, SEQ[(r * 5 + c * 3) % SEQ.length]));
  // losangos deslocados (nos cantos das células); repete a borda para o encaixe perfeito
  for (let r = 0; r <= rows; r++)
    for (let c = 0; c <= cols; c++) out.push(dia(c * w, r * h, SEQ[((r % rows) * 5 + (c % cols) * 3 + 2) % SEQ.length]));
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${cols * w}' height='${rows * h}'>${out.join('')}</svg>`;
  return `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
})();

/** Filete dourado com losango central. */
export function GoldRule({ className = '', width = 'w-40' }: { className?: string; width?: string }) {
  return (
    <div aria-hidden className={`flex items-center justify-center gap-2 ${className}`}>
      <span className={`h-px ${width} bg-gradient-to-r from-transparent via-gold to-gold`} />
      <span className="h-2.5 w-2.5 rotate-45 bg-gold shadow-[0_0_0_2px_rgba(201,154,59,0.25)]" />
      <span className={`h-px ${width} bg-gradient-to-l from-transparent via-gold to-gold`} />
    </div>
  );
}

/** Etiqueta com cantos chanfrados e contorno dourado, como "1ª ETAPA". */
export function Plaque({ children, className = '', tone = 'red' }: { children: ReactNode; className?: string; tone?: 'red' | 'navy' }) {
  return (
    <span
      className={`inline-flex items-center justify-center bg-gold px-[2px] py-[2px] [clip-path:polygon(10px_0,calc(100%-10px)_0,100%_50%,calc(100%-10px)_100%,10px_100%,0_50%)] ${className}`}
    >
      <span
        className={`bg-cream px-6 py-1.5 font-serif text-lg font-semibold uppercase tracking-[0.08em] [clip-path:polygon(9px_0,calc(100%-9px)_0,100%_50%,calc(100%-9px)_100%,9px_100%,0_50%)] ${tone === 'red' ? 'text-crimson' : 'text-navy'}`}
      >
        {children}
      </span>
    </span>
  );
}

/** Monograma do Astrud (A estilizado cortado por um traço), redesenhado do logotipo. */
export function AstrudMark({ className = '', color = '#15402F' }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 40 30" className={className} aria-hidden fill="none" stroke={color} strokeLinecap="round">
      <path d="M13 28 21.5 3" strokeWidth="1.6" />
      <path d="M21.5 3 29 28" strokeWidth="4.2" />
      <path d="M9 23C17 17 24 10 34 4" strokeWidth="1.6" />
    </svg>
  );
}

/** Logotipo completo: círculo laranja, monograma, "Astrud" e "Pronto para comer bem". */
export function AstrudLogo({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Astrud — Pronto para comer bem">
      <circle cx="100" cy="100" r="100" fill="#F78D1F" />
      <g transform="translate(73 46) scale(1.35)" fill="none" stroke="#15402F" strokeLinecap="round">
        <path d="M13 28 21.5 3" strokeWidth="1.6" />
        <path d="M21.5 3 29 28" strokeWidth="4.2" />
        <path d="M9 23C17 17 24 10 34 4" strokeWidth="1.6" />
      </g>
      <text x="100" y="126" textAnchor="middle" fill="#15402F" style={{ font: "400 44px 'Gilda Display', Georgia, serif", letterSpacing: '-0.5px' }}>
        Astrud
      </text>
      <text x="100" y="143" textAnchor="middle" fill="#15402F" style={{ font: "600 7.4px 'Inter Variable', sans-serif", letterSpacing: '2.4px' }}>
        PRONTO PARA COMER BEM
      </text>
    </svg>
  );
}

/** Marca compacta para o cabeçalho. */
export function Logo({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid h-10 w-10 place-items-center rounded-full bg-tangerine">
        <AstrudMark className="h-5 w-7" />
      </span>
      <span className="font-logo text-[1.7rem] leading-none text-tangerine">Astrud</span>
    </span>
  );
}

/** Selo "HAPPY WINE": losango azul com moldura dourada; inclina com o ponteiro/dedo. */
export function HappyWineBadge({ className = '' }: { className?: string }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rx = useSpring(useTransform(py, [0, 1], [10, -10]), { stiffness: 180, damping: 16 });
  const ry = useSpring(useTransform(px, [0, 1], [-14, 14]), { stiffness: 180, damping: 16 });
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
  };
  return (
    <div className={`[perspective:1000px] ${className}`} onPointerMove={move} onPointerLeave={() => (px.set(0.5), py.set(0.5))}>
      <motion.div style={{ rotateX: rx, rotateY: ry }} className="relative mx-auto aspect-[2.2/1] w-full touch-pan-y">
        <svg viewBox="0 0 440 200" className="absolute inset-0 h-full w-full drop-shadow-[0_24px_30px_rgba(15,36,87,0.35)]" aria-hidden>
          <defs>
            <linearGradient id="gold" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#F1D58E" />
              <stop offset="0.5" stopColor="#C99A3B" />
              <stop offset="1" stopColor="#E9C878" />
            </linearGradient>
          </defs>
          <path d="M220 2 438 100 220 198 2 100Z" fill="url(#gold)" />
          <path d="M220 10 420 100 220 190 20 100Z" fill="#16337A" />
          <path d="M220 10 420 100 220 190 20 100Z" fill="url(#gold)" opacity="0.06" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transform: 'translateZ(40px)' }}>
          {['HAPPY', 'WINE'].map((w) => (
            <span key={w} className="font-slab text-[clamp(2.4rem,9vw,4.6rem)] leading-[0.95] text-cream [text-shadow:3px_3px_0_#E2283E]">
              {w}
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.8, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export const money = (n: number) => `R$ ${n}`;
