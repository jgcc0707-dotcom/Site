import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';
import { img } from '../data/brasita';

/**
 * "Vista explodida": a pizza se separa em camadas — como o relógio do vídeo de referência.
 * Os textos são os diferenciais oficiais da Brasita.
 */
const layers = [
  { key: 'massa', title: 'Massa de longa fermentação', sub: 'A base de todas as pizzas', fill: 'radial-gradient(circle at 50% 45%, #f2d9a6 0%, #e7c084 55%, #c98d48 78%, #a86a2e 100%)' },
  { key: 'molho', title: 'Molho de tomate especial da casa', sub: 'Receita própria da Brasita', fill: 'radial-gradient(circle at 45% 40%, #d8402a 0%, #b52418 60%, #8a160d 100%)' },
  { key: 'queijo', title: 'Mozzarella', sub: 'Presente nas tradicionais e especialidades', fill: 'radial-gradient(circle at 50% 50%, #fff6d8 0%, #f6e5b4 60%, #e7cf8c 100%)' },
  { key: 'sabor', title: 'O sabor que você escolher', sub: 'Tradicionais, especialidades, Prime e doces', photo: 'cut-morango.webp' },
];

function Layer({ i, p, reduce }: { i: number; p: MotionValue<number>; reduce: boolean | null }) {
  const L = layers[i];
  const spread = (i - 1.5) * 1; // -1.5 .. 1.5
  const y = useTransform(p, [0.1, 0.55], ['0vh', reduce ? '0vh' : `${spread * -15}vh`]);
  const labelO = useTransform(p, [0.35 + i * 0.04, 0.5 + i * 0.04], [0, 1]);
  const side = i % 2 === 0;
  return (
    <motion.div style={{ y, zIndex: 10 + i }} className="absolute inset-0 flex items-center justify-center">
      <div className="relative w-[min(64vw,46vh)]" style={{ transform: 'rotateX(62deg)', transformStyle: 'preserve-3d' }}>
        <div
          className="aspect-square w-full rounded-full shadow-[0_30px_40px_-10px_rgba(0,0,0,0.55)]"
          style={L.photo ? { backgroundImage: `url(${img(L.photo)})`, backgroundSize: 'cover' } : { background: L.fill }}
        />
      </div>
      <motion.div
        style={{ opacity: labelO }}
        className={`absolute top-1/2 hidden -translate-y-1/2 items-center gap-3 md:flex ${side ? 'right-[calc(50%+min(32vw,23vh)+1rem)] flex-row-reverse text-right' : 'left-[calc(50%+min(32vw,23vh)+1rem)]'}`}
      >
        <span className="h-px w-16 bg-mustard" />
        <span>
          <span className="block font-display text-2xl uppercase leading-tight text-paper lg:text-3xl">{L.title}</span>
          <span className="text-sm text-paper/60">{L.sub}</span>
        </span>
      </motion.div>
    </motion.div>
  );
}

export function Anatomy() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const titleO = useTransform(p, [0, 0.12, 0.75, 0.9], [0, 1, 1, 0]);

  return (
    <section ref={ref} className={`relative bg-ink text-paper ${reduce ? '' : 'h-[260vh]'}`} aria-labelledby="anatomia">
      <div className={`${reduce ? 'relative h-[100svh]' : 'sticky top-0 h-[100svh]'} overflow-hidden`}>
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_55%,rgba(127,4,22,0.55),transparent_60%)]" />
        <motion.div style={{ opacity: reduce ? 1 : titleO }} className="absolute inset-x-0 top-20 z-30 px-5 text-center">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.4em] text-mustard">Anatomia de uma Brasita</p>
          <h2 id="anatomia" className="mt-3 font-display text-[clamp(2.4rem,6vw,5rem)] uppercase leading-none">
            Feita camada por camada
          </h2>
        </motion.div>
        <div className="absolute inset-0 top-16 [perspective:1600px]">
          {layers.map((_, i) => (
            <Layer key={i} i={i} p={p} reduce={reduce} />
          ))}
        </div>
        {/* legendas no celular */}
        <ul className="absolute inset-x-0 bottom-6 z-30 grid grid-cols-2 gap-2 px-4 md:hidden">
          {layers.map((l) => (
            <li key={l.key} className="rounded-xl bg-paper/10 px-3 py-2 text-xs font-semibold backdrop-blur">
              {l.title}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
