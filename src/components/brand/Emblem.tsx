/**
 * Identidade visual da Tramonti, redesenhada em vetor a partir do logotipo
 * oficial: painel vermelho com moldura verde, forno de tijolos em arco,
 * chama amarela, "Tramonti" em sans-serif pesada e "PizzaDelivery" em serifada.
 */
import { site } from '@/config/site';

const C = {
  red: '#9E1B2B',
  brick: '#6E0F1B',
  green: '#1F4A33',
  flame: '#E6C84F',
  white: '#FFFFFF',
};

/** Tijolos do arco do forno: setores de coroa circular com juntas. */
function archBricks(cx: number, cy: number, rIn: number, rOut: number, count: number, spread = 14) {
  const start = 180 - spread;
  const end = 360 + spread;
  const step = (end - start) / count;
  const gap = 1.6; // graus de junta entre tijolos
  const pt = (r: number, deg: number) => {
    const a = (deg * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
  };
  return Array.from({ length: count }, (_, i) => {
    const a0 = start + i * step + gap / 2;
    const a1 = start + (i + 1) * step - gap / 2;
    return `M${pt(rOut, a0)} A${rOut} ${rOut} 0 0 1 ${pt(rOut, a1)} L${pt(rIn, a1)} A${rIn} ${rIn} 0 0 0 ${pt(rIn, a0)} Z`;
  });
}

/** Chama em línguas, desenhada num quadro de 100 × 60. */
const FLAME =
  'M8 60C2 47 8 37 17 30c-2 10 4 15 9 17-2-13 3-25 13-33-2 12 4 20 8 24 0-12 4-24 4-38 8 12 11 24 6 36 6-4 10-12 10-20 8 10 10 22 6 30 6-4 10-10 10-18 10 10 12 22 6 32Z';
const FLAME_CORE =
  'M28 60c-2-8 2-14 6-16 0 6 4 10 8 10 0-6 4-12 8-14 0 8 4 12 8 14 2-4 4-8 8-10 2 8 2 12 0 16Z';

function Oven({ x, y, scale }: { x: number; y: number; scale: number }) {
  // Arco centrado em (50, 62) num quadro de 100 × 70
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {archBricks(50, 62, 30, 46, 11).map((d, i) => (
        <path key={i} d={d} fill={C.brick} />
      ))}
      <g transform="translate(17 22) scale(0.66)">
        <path d={FLAME} fill={C.flame} />
        <path d={FLAME_CORE} fill={C.red} />
      </g>
    </g>
  );
}

/** Logotipo completo (proporção 160 × 210), fiel ao original. */
export function LogoBadge({ className, showPhone = true }: { className?: string; showPhone?: boolean }) {
  return (
    <svg viewBox="0 0 160 210" className={className} role="img" aria-label="Tramonti Pizza Delivery">
      <rect width="160" height="210" rx="16" fill={C.green} />
      <rect x="9" y="9" width="142" height="192" rx="10" fill={C.red} stroke={C.white} strokeWidth="1.6" />
      <text
        x="80"
        y="50"
        textAnchor="middle"
        fill={C.white}
        style={{ font: "800 29px 'Manrope Variable', 'Manrope Fallback', sans-serif", letterSpacing: '-0.5px' }}
      >
        Tramonti
      </text>
      <path d="M2 71.5h14M144 71.5h14" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" />
      <text
        x="80"
        y="77"
        textAnchor="middle"
        fill={C.white}
        style={{ font: "400 16.5px 'Bodoni Moda Variable', 'Bodoni Fallback', serif" }}
      >
        PizzaDelivery
      </text>
      <Oven x={8} y={86} scale={1.44} />
      {showPhone && (
        <text
          x="80"
          y="190"
          textAnchor="middle"
          fill={C.white}
          style={{ font: "600 11px 'Manrope Variable', 'Manrope Fallback', sans-serif", letterSpacing: '0.4px' }}
        >
          {site.phone.display}
        </text>
      )}
    </svg>
  );
}

/** Marca compacta: o forno com a chama sobre o painel vermelho (cabeçalho, ícones). */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="12" fill={C.green} />
      <rect x="4.5" y="4.5" width="55" height="55" rx="8" fill={C.red} stroke={C.white} strokeWidth="1.2" />
      <Oven x={5} y={8} scale={0.54} />
    </svg>
  );
}

/** Versão monocromática (currentColor) para fundos de imagem, estados vazios e marcas-d'água. */
export function Emblem({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 70" className={className} aria-hidden fill="currentColor">
      {archBricks(50, 62, 30, 46, 11).map((d, i) => (
        <path key={i} d={d} opacity="0.55" />
      ))}
      <g transform="translate(17 22) scale(0.66)">
        <path d={FLAME} />
      </g>
    </svg>
  );
}

/** Assinatura tipográfica no padrão do logotipo: "Tramonti" + "— PizzaDelivery —". */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={className}>
      <span className="block font-sans text-[1.45rem] font-extrabold leading-none tracking-[-0.02em] text-cream">Tramonti</span>
      <span className="mt-1 flex items-center gap-1.5 font-display text-[0.78rem] leading-none text-cream/85">
        <span aria-hidden className="h-[1.5px] w-2.5 bg-cream/70" />
        Pizza<span className="-ml-1.5">Delivery</span>
        <span aria-hidden className="h-[1.5px] w-2.5 bg-cream/70" />
      </span>
    </span>
  );
}

/** Filete tricolor — verde, branco e vermelho. */
export function Tricolor({ className }: { className?: string }) {
  return (
    <div aria-hidden className={`flex ${className ?? 'h-1'}`}>
      <span className="flex-1 bg-basil-light" />
      <span className="flex-1 bg-cream" />
      <span className="flex-1 bg-brand" />
    </div>
  );
}
