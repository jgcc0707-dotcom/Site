import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef } from 'react';

const asset = (f: string) => `${import.meta.env.BASE_URL}${f}`;

/** Texto oficial (bio + cardápio) que "acende" palavra por palavra com a rolagem. */
const TEXT =
  'Happy Hour de vinho, jantar e finger food. Bons vinhos, boas companhias, sempre uma boa ideia. Produção diária e artesanal, aqui em Presidente Prudente.';
const HIGHLIGHT = new Set(['vinho,', 'jantar', 'finger', 'food.', 'artesanal,']);

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(p, [start * 0.85, start * 0.85 + 0.12], [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className={HIGHLIGHT.has(w) ? 'text-tangerine-deep' : undefined}>
      {w}{' '}
    </motion.span>
  );
}

export function Statement() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const words = TEXT.split(' ');
  const chevX = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <section ref={ref} className="relative bg-cream py-28 sm:py-40" aria-label="Apresentação">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <p className="text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-forest/55">Isso não é só sobre comer.</p>
        <p className="mt-8 font-logo text-[clamp(2rem,5.2vw,4.4rem)] leading-[1.12] text-forest">
          {reduce ? TEXT : words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}
        </p>

        {/* Setas preenchidas com foto, como no modelo */}
        <motion.div style={{ x: reduce ? 0 : chevX }} className="mt-20 flex justify-center">
          <svg viewBox="0 0 600 200" className="h-auto w-full max-w-3xl" aria-hidden>
            <defs>
              <clipPath id="chev">
                {[0, 1, 2].map((k) => (
                  <path key={k} d={`M${k * 170 + 20} 10 h70 l90 90 l-90 90 h-70 l90 -90 Z`} />
                ))}
              </clipPath>
              <linearGradient id="fade" x1="0" x2="1">
                <stop offset="0" stopColor="#FBF5E6" stopOpacity="0" />
                <stop offset="0.75" stopColor="#FBF5E6" stopOpacity="0" />
                <stop offset="1" stopColor="#FBF5E6" stopOpacity="0.85" />
              </linearGradient>
            </defs>
            <g clipPath="url(#chev)">
              <image href={asset('foto/mesa-noite.webp')} x="0" y="-160" width="600" height="750" preserveAspectRatio="xMidYMid slice" />
              <rect width="600" height="200" fill="url(#fade)" />
            </g>
          </svg>
        </motion.div>
        <p className="mt-3 text-center text-[0.6rem] uppercase tracking-[0.2em] text-forest/40">Imagem ilustrativa</p>
      </div>
    </section>
  );
}
