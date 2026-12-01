import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { astrud } from '../config/astrud';

const asset = (f: string) => `${import.meta.env.BASE_URL}${f}`;

/**
 * Abertura cinematográfica guiada pela rolagem (modelo "zoom pela palavra"):
 * 1) a foto cresce até ocupar a tela;
 * 2) surge ASTRUD gigante com a foto DENTRO das letras;
 * 3) a câmera "atravessa" as letras e a foto toma a tela.
 */
export function ScrollHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  // Fase 1 — cartão de foto cresce
  const cardW = useTransform(p, [0, 0.28], ['46%', '100%']);
  const cardH = useTransform(p, [0, 0.28], ['52%', '100%']);
  const cardR = useTransform(p, [0, 0.28], [28, 0]);
  const introOpacity = useTransform(p, [0, 0.14], [1, 0]);
  const introY = useTransform(p, [0, 0.2], [0, -80]);
  // Fase 2 — máscara verde com ASTRUD vazado
  const maskOpacity = useTransform(p, [0.3, 0.42, 0.6, 0.78], [0, 1, 1, 0]);
  // Fase 3 — zoom através das letras
  const maskScale = useTransform(p, [0.48, 0.8], [1, 24]);
  const subOpacity = useTransform(p, [0.38, 0.46, 0.55, 0.6], [0, 1, 1, 0]);
  // Final
  const outroOpacity = useTransform(p, [0.82, 0.94], [0, 1]);
  const outroY = useTransform(p, [0.82, 0.94], [30, 0]);

  const [phase, setPhase] = useState(0);
  useMotionValueEvent(p, 'change', (v) => setPhase(v < 0.3 ? 0 : v < 0.82 ? 1 : 2));

  // O zoom mergulha na haste do "T" (medida no próprio texto), para a foto tomar a tela.
  const textRef = useRef<SVGTextElement>(null);
  const groupRef = useRef<SVGGElement>(null);
  const focus = useRef({ x: 410, y: 265 });
  useEffect(() => {
    const measure = () => {
      const t = textRef.current;
      if (!t) return;
      try {
        // Desenha o "T" num canvas para achar a haste real (tinta), não a caixa de avanço.
        const c = document.createElement('canvas');
        c.width = 400;
        c.height = 320;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        ctx.font = "400 230px 'Gilda Display', Georgia, serif";
        const baseline = 280;
        ctx.fillText('T', 50, baseline);
        const d = ctx.getImageData(0, 0, c.width, c.height).data;
        const ink = (x: number, y: number) => d[(y * c.width + x) * 4 + 3] > 128;
        const cols: number[] = [];
        for (let x = 0; x < c.width; x++) {
          let n = 0;
          for (let y = baseline - 90; y < baseline; y++) if (ink(x, y)) n++;
          if (n > 60) cols.push(x);
        }
        if (!cols.length) return;
        const stemX = (cols[0] + cols[cols.length - 1]) / 2 - 50;
        const start = t.getStartPositionOfChar(2);
        focus.current = { x: start.x + stemX, y: start.y - 75 };
      } catch {
        /* mantém o padrão */
      }
    };
    measure();
    document.fonts?.ready.then(measure);
  }, []);
  useMotionValueEvent(maskScale, 'change', (s) => {
    const { x, y } = focus.current;
    groupRef.current?.setAttribute('transform', `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`);
  });

  if (reduce) {
    return (
      <section id="inicio" className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-forest-night text-center text-cream">
        <img src={asset('foto/hero-vinho-1800.webp')} alt="Vinho tinto sendo servido (imagem ilustrativa)" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="relative px-6">
          <h1 className="font-logo text-[clamp(4rem,18vw,12rem)] leading-none">ASTRUD</h1>
          <p className="mt-4 font-logo text-3xl text-tangerine">{astrud.tagline}</p>
        </div>
      </section>
    );
  }

  return (
    <section id="inicio" ref={ref} className="relative h-[420vh] bg-forest-night" aria-label="Astrud — Restaurante & Wine Bar">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* Introdução */}
        <motion.div style={{ opacity: introOpacity, y: introY }} className="absolute inset-x-0 top-[13%] z-20 px-6 text-center text-cream">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.45em] text-tangerine">
            {astrud.kind} · {astrud.city}
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl font-logo text-[clamp(2.6rem,7vw,5.6rem)] leading-[1.02]">{astrud.tagline}</h1>
        </motion.div>

        {/* Foto (cresce até a tela cheia) */}
        <div className="absolute inset-0 flex items-end justify-center pb-[6vh]" style={{ alignItems: phase === 0 ? 'flex-end' : 'center' }}>
          <motion.div style={{ width: cardW, height: cardH, borderRadius: cardR }} className="relative overflow-hidden shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]">
            <img
              src={asset('foto/hero-vinho-1800.webp')}
              srcSet={`${asset('foto/hero-vinho-900.webp')} 900w, ${asset('foto/hero-vinho-1800.webp')} 1800w`}
              sizes="100vw"
              alt="Vinho tinto sendo servido na taça (imagem ilustrativa)"
              fetchPriority="high"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </motion.div>
        </div>

        {/* Máscara: verde com ASTRUD vazado (a foto aparece dentro das letras) */}
        <motion.div style={{ opacity: maskOpacity }} className="pointer-events-none absolute inset-0 z-10">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" aria-hidden>
            <defs>
              <mask id="astrud-mask" maskUnits="userSpaceOnUse" x="-20000" y="-20000" width="40000" height="40000">
                <rect x="-20000" y="-20000" width="40000" height="40000" fill="white" />
                <g ref={groupRef}>
                  <text ref={textRef} x="500" y="345" textAnchor="middle" fill="black" style={{ font: "400 230px 'Gilda Display', Georgia, serif", letterSpacing: '-4px' }}>
                    ASTRUD
                  </text>
                </g>
              </mask>
            </defs>
            <rect x="-20000" y="-20000" width="40000" height="40000" fill="#061A12" mask="url(#astrud-mask)" />
          </svg>
        </motion.div>
        <motion.p style={{ opacity: subOpacity }} className="absolute inset-x-0 bottom-[22%] z-20 text-center font-logo text-2xl text-tangerine sm:text-3xl">
          Restaurante & Wine Bar
        </motion.p>

        {/* Final: chamada sobre a foto em tela cheia */}
        <motion.div style={{ opacity: outroOpacity, y: outroY }} className="absolute inset-0 z-20 flex flex-col items-center justify-end bg-gradient-to-t from-forest-night/90 via-forest-night/20 to-transparent px-6 pb-[12vh] text-center text-cream">
          <p className="font-logo text-[clamp(2.2rem,6vw,4.4rem)] leading-tight">
            Bons vinhos, boas companhias.
            <span className="block text-tangerine">Sempre uma boa ideia.</span>
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="#cardapio" className="inline-flex h-12 items-center rounded-full bg-tangerine px-7 text-sm font-semibold text-forest-deep transition hover:bg-tangerine-soft">
              Conheça nosso cardápio
            </a>
            <a href="#reservas" className="inline-flex h-12 items-center rounded-full border border-cream/40 px-7 text-sm font-semibold text-cream transition hover:border-tangerine hover:text-tangerine">
              Faça sua reserva
            </a>
          </div>
        </motion.div>

        <span className="absolute bottom-4 right-5 z-30 rounded-full bg-forest-night/60 px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[0.16em] text-cream/70">Imagem ilustrativa</span>
        <motion.span style={{ opacity: introOpacity }} className="absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-[0.62rem] uppercase tracking-[0.4em] text-cream/60">
          Role para descobrir
        </motion.span>
      </div>
    </section>
  );
}
