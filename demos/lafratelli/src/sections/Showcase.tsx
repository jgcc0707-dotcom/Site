import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { brand, brl, img, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Flag } from '../ui/Brand';
import { useViewport } from '../ui/useViewport';

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [(i / n) * 0.85, (i / n) * 0.85 + 0.12], [0.14, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}

/** O texto oficial do cardápio, revelado palavra por palavra. */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const words = brand.intro.split(' ');
  return (
    <section id="a-casa" ref={ref} className="scroll-mt-16 bg-paper px-6 py-32 text-vinho sm:py-44" aria-labelledby="a-casa-t">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-center gap-4">
          <Flag />
          <h2 id="a-casa-t" className="label text-vinho/70">A casa</h2>
        </div>
        <p className="mt-10 font-serif text-[clamp(1.8rem,4.2vw,3.6rem)] leading-[1.18] tracking-[-0.01em]">
          {reduce ? brand.intro : words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}
        </p>
        {brand.story && <p className="mt-10 max-w-2xl text-lg text-ink-soft">{brand.story}</p>}
      </div>
    </section>
  );
}

const layers = [
  { photo: 'cut-massa.webp', n: '01', t: 'Massa', s: 'longa fermentação' },
  { photo: 'cut-tomates.webp', n: '02', t: 'Molho', s: 'artesanal de tomate' },
  { photo: 'cut-queijo.webp', n: '03', t: 'Muçarela', s: 'especial' },
] as const;

const useStage = (p: MotionValue<number>, a: number, b: number, c: number, d: number) => useTransform(p, [a, b, c, d], [0, 1, 1, 0]);

/**
 * A pizza da casa em cena: gira com a rolagem, revela os ingredientes
 * e se desmonta em camadas (massa, molho, muçarela, cobertura).
 */
export function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { openPizza } = useOrder();
  const { w: vw, h: vh } = useViewport();
  const pizza = pizzas.find((p) => p.code === 'PZ113')!;
  const ingredients = pizza.desc.replace(/\.$/, '').split(/,\s*|\s+e\s+(?=[^,]+$)/);

  const desk = vw >= 768;
  const W = desk ? Math.min(vw * 0.36, 520) : Math.min(vw * 0.74, 380);
  const D = desk ? Math.min(vw * 0.14, 210) : vw * 0.2;
  const S = desk ? Math.min(vw * 0.19, 290) : vw * 0.235;

  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const k = [0, 0.22, 0.32, 0.52, 0.64, 1];
  const x = useTransform(p, k, [0, 0, desk ? -vw * 0.19 : 0, desk ? -vw * 0.19 : 0, 1.5 * S, 1.5 * S]);
  const y = useTransform(p, k, [vh * 0.06, vh * 0.06, desk ? 0 : -vh * 0.2, desk ? 0 : -vh * 0.2, 0, 0]);
  const scale = useTransform(p, k, [1, 1, desk ? 1 : 0.6, desk ? 1 : 0.6, D / W, D / W]);
  const rotate = useTransform(p, [0, 0.64], [-30, reduce ? -30 : 200]);
  const bgX = useTransform(p, [0, 1], ['8%', '-58%']);

  const sA = useStage(p, -0.1, 0, 0.17, 0.24);
  const sB = useStage(p, 0.28, 0.34, 0.5, 0.56);
  const sC = useTransform(p, [0.66, 0.74], [0, 1]);
  const spread = useTransform(p, [0.56, 0.7], [0, 1]);
  const sBy = useTransform(sB, [0, 1], [30, 0]);

  return (
    <section id="la-fratelli" ref={ref} className="relative h-[460svh] scroll-mt-0 bg-paper text-vinho" aria-labelledby="la-fratelli-t">
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* tipografia gigante ao fundo, como no estilo editorial de produto */}
        <motion.p aria-hidden style={{ x: bgX }} className="menu-title text-outline absolute top-1/2 -mt-[0.5em] whitespace-nowrap text-[clamp(9rem,30vw,30rem)] text-vinho/[0.13]">
          La Fratelli · La Fratelli
        </motion.p>

        {/* A — apresentação */}
        <motion.div style={{ opacity: sA }} className="absolute inset-x-0 top-[5.5rem] z-10 flex flex-col items-center px-6 text-center sm:top-28">
          <p className="label text-vinho/70">{pizza.code} · Especialidade</p>
          <h2 id="la-fratelli-t" className="menu-title mt-3 text-[clamp(2.6rem,6.5vw,5.5rem)]">{pizza.name}</h2>
          <p className="mt-2 font-serif text-lg italic text-ink-soft">Leva o nome da casa.</p>
        </motion.div>
        <motion.p style={{ opacity: sA }} className="absolute inset-x-0 bottom-10 z-10 text-center font-serif text-4xl font-semibold tabular-nums sm:bottom-14">
          {brl(pizza.price)}
        </motion.p>

        {/* B — ingredientes */}
        <div className="absolute inset-x-6 bottom-8 z-10 md:inset-x-auto md:bottom-auto md:right-[7vw] md:top-1/2 md:w-[min(30rem,38vw)] md:-translate-y-1/2">
        <motion.div style={{ opacity: sB, y: sBy }}>
          <p className="label text-vinho/70">O que vai na {pizza.name}</p>
          <ol className="mt-4 grid grid-cols-2 gap-x-6 md:mt-6 md:grid-cols-1">
            {ingredients.map((t, i) => (
              <li key={t} className="flex items-baseline gap-4 border-b border-vinho/15 py-2 md:py-3">
                <span className="font-sans text-[0.65rem] font-semibold tabular-nums text-vinho/50">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-serif text-[0.95rem] italic first-letter:uppercase md:text-xl">{t}</span>
              </li>
            ))}
          </ol>
        </motion.div>
        </div>

        {/* C — camadas */}
        <motion.div style={{ opacity: sC }} className="absolute inset-x-0 top-[5.5rem] z-10 px-6 text-center sm:top-28">
          <p className="label text-vinho/70">Anatomia</p>
          <p className="menu-title mt-3 text-[clamp(2.2rem,5vw,4.2rem)]">Camada por camada.</p>
        </motion.div>

        <div className="absolute inset-0 grid place-items-center">
          {layers.map((l, i) => (
            <Layer key={l.photo} i={i} spread={spread} S={S} D={D} photo={l.photo} />
          ))}
          <motion.div style={{ x, y, scale, rotate }} className="col-start-1 row-start-1" >
            <img src={img('cut-calabresa.webp')} alt={`${pizza.name} (imagem ilustrativa)`} width={W} height={W} style={{ width: W, height: W }} className="max-w-none drop-shadow-[0_30px_40px_rgba(42,7,13,0.35)]" />
          </motion.div>
        </div>

        <motion.ol style={{ opacity: sC }} className="pointer-events-none absolute inset-0 grid place-items-center">
          {[...layers, { n: '04', t: 'Cobertura', s: pizza.name }].map((l, i) => (
            <li key={l.n} className="col-start-1 row-start-1 text-center" style={{ transform: `translate(${(i - 1.5) * S}px, ${D / 2 + (desk ? 44 : 30)}px)`, width: S }}>
              <span className="block font-sans text-[0.62rem] font-semibold tabular-nums text-vinho/55">{l.n}</span>
              <span className="menu-title block text-[clamp(0.62rem,1.5vw,1.2rem)]">{l.t}</span>
              <span className="block font-serif text-[clamp(0.6rem,1.05vw,0.9rem)] italic text-ink-soft">{l.s}</span>
            </li>
          ))}
        </motion.ol>

        <motion.div style={{ opacity: sC }} className="absolute inset-x-0 bottom-8 z-10 flex justify-center sm:bottom-12">
          <button type="button" onClick={() => openPizza(pizza.code)} className="btn-vinho">
            Pedir a {pizza.name} · {brl(pizza.price)}
          </button>
        </motion.div>
        <p className="absolute bottom-3 right-4 font-sans text-[0.6rem] uppercase tracking-[0.14em] text-vinho/45">Imagens ilustrativas</p>
      </div>
    </section>
  );
}

function Layer({ i, spread, S, D, photo }: { i: number; spread: MotionValue<number>; S: number; D: number; photo: string }) {
  const x = useTransform(spread, [0, 1], [1.5 * S, (i - 1.5) * S]);
  const opacity = useTransform(spread, [0, 0.25], [0, 1]);
  return (
    <motion.img
      src={img(photo)}
      alt=""
      loading="lazy"
      style={{ x, opacity, width: D, height: D }}
      className="col-start-1 row-start-1 max-w-none rounded-full shadow-[0_24px_40px_-18px_rgba(42,7,13,0.45)]"
    />
  );
}
