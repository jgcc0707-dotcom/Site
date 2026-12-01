import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { brasita, img, statusLabel } from '../data/brasita';

/**
 * Abertura no estilo "produto em cena": a pizza fica no centro e gira com a
 * rolagem, entre as metades da palavra BRAS·ITA; frases gigantes cruzam a tela.
 */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const rot = useTransform(p, [0, 1], [0, reduce ? 0 : 300]);
  const scale = useTransform(p, [0, 0.45, 1], [1, 1.12, 0.62]);
  const pizzaY = useTransform(p, [0.7, 1], ['0vh', reduce ? '0vh' : '-16vh']);
  const leftX = useTransform(p, [0, 0.35], ['0vw', reduce ? '0vw' : '-60vw']);
  const rightX = useTransform(p, [0, 0.35], ['0vw', reduce ? '0vw' : '60vw']);
  const halves = useTransform(p, [0, 0.3], [1, 0]);
  const l1 = useTransform(p, [0.25, 0.75], ['40vw', '-60vw']);
  const l2 = useTransform(p, [0.25, 0.75], ['-60vw', '40vw']);
  const lines = useTransform(p, [0.22, 0.32, 0.68, 0.78], [0, 1, 1, 0]);
  const finalO = useTransform(p, [0.74, 0.86], [0, 1]);
  const finalY = useTransform(p, [0.74, 0.86], [30, 0]);
  const [status, setStatus] = useState<ReturnType<typeof statusLabel> | null>(null);
  useEffect(() => setStatus(statusLabel()), []);

  return (
    <section id="inicio" ref={ref} className={`relative bg-paper ${reduce ? '' : 'h-[300vh]'}`} aria-label="Brasita Pizzaria Delivery">
      <div className={`${reduce ? 'relative min-h-[100svh] pt-20' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        {/* textura de grade sutil */}

        <div className="absolute inset-x-0 top-20 z-20 flex flex-wrap items-center justify-center gap-2 px-4 text-center sm:top-24">
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.12em] text-wine">Pizza delivery · {brasita.city} – {brasita.state}</span>
          {status && (
            <span className={`ml-2 inline-flex items-center gap-1.5 text-[0.7rem] font-bold ${status.open ? 'text-[#137a3d]' : 'text-ink/60'}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${status.open ? 'animate-pulse bg-[#1FAF5A]' : 'bg-ink/40'}`} />
              {status.text}
            </span>
          )}
        </div>

        {/* BRAS · [pizza] · ITA */}
        <motion.div style={{ opacity: halves }} className="pointer-events-none absolute inset-0 z-10 flex items-center justify-between px-[3vw]">
          <motion.span style={{ x: leftX }} className="font-display text-[clamp(4.5rem,19vw,20rem)] leading-none tracking-tight text-ink">Bras</motion.span>
          <motion.span style={{ x: rightX }} className="font-display text-[clamp(4.5rem,19vw,20rem)] leading-none tracking-tight italic text-wine">ita</motion.span>
        </motion.div>

        {/* frases que cruzam a tela */}
        <motion.div style={{ opacity: lines }} aria-hidden className="pointer-events-none absolute inset-0 z-0 flex flex-col justify-center gap-[24vh] overflow-hidden whitespace-nowrap">
          <motion.p style={{ x: l1 }} className="font-display text-[clamp(3rem,11vw,10rem)] leading-none text-transparent [-webkit-text-stroke:2px_#7F0416]">
            Massa de longa fermentação
          </motion.p>
          <motion.p style={{ x: l2 }} className="font-display text-[clamp(3rem,11vw,10rem)] leading-none text-wine">
            Sabor que chega quentinho
          </motion.p>
        </motion.div>

        {/* a pizza */}
        <div className="absolute inset-0 z-[5] grid place-items-center">
          <motion.div style={{ rotate: rot, scale, y: pizzaY }} className="relative aspect-square w-[min(78vw,62vh)]">
            <div aria-hidden className="absolute inset-[6%] rounded-full bg-ink/35 blur-3xl" style={{ transform: 'translateY(8%)' }} />
            <img src={img('cut-kinder.webp')} alt="Pizza doce Kinder Bueno da Brasita" width={900} height={900} fetchPriority="high" className="relative h-full w-full" />
          </motion.div>
        </div>

        {/* final: chamada */}
        <motion.div style={{ opacity: reduce ? 1 : finalO, y: finalY }} className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-paper via-paper/90 to-transparent px-5 pb-10 pt-24 text-center">
          <h1 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] leading-none text-ink">
            Brasita <span className="text-wine">Pizza delivery</span>
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-ink/70">Massa de longa fermentação. Sabor que chega quentinho. Tradicionais, especialidades, Prime da Brasita e pizzas doces.</p>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            <a href="#cardapio" className="inline-flex h-12 items-center bg-wine px-7 font-bold text-paper transition hover:bg-wine-red">
              Peça agora
            </a>
            <a href="#cardapio" className="inline-flex h-12 items-center border-2 border-ink px-6 font-bold transition hover:bg-ink hover:text-paper">
              Conheça nosso cardápio
            </a>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-1 text-sm font-semibold text-ink/70">
            <span className="inline-flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-mustard text-mustard" /> {brasita.rating.value} · {brasita.rating.count} avaliações no Google
            </span>
            <span>Grande a partir de R$ 59,99</span>
          </div>
        </motion.div>

        {!reduce && (
          <motion.span style={{ opacity: halves }} className="absolute bottom-6 left-1/2 z-20 -translate-x-1/2 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-ink/50">
            Role para descobrir
          </motion.span>
        )}
      </div>
    </section>
  );
}
