import { motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { useRef, useState } from 'react';
import { Counter } from '../components/Counter';
import { FireTitle, Hud } from '../components/Hud';
import { img } from '../components/img';
import { categories, gallery, menu } from '../data/menu';
import { useMotionOK } from '../hooks/useMotionOK';

/** Texto demonstrativo — substituir pela história real do restaurante. */
const chapters = [
  { kicker: 'O fogo', title: 'Cozinha à vista', text: 'Texto demonstrativo: conte aqui como os pratos são preparados e o que torna a cozinha única.', image: 'ambiente-chef.webp' },
  { kicker: 'O prato', title: 'Cada detalhe conta', text: 'Texto demonstrativo: apresente os ingredientes e o cuidado na montagem de cada prato.', image: 'massa-prato-branco.webp' },
  { kicker: 'A mesa', title: 'Feito para dividir', text: 'Texto demonstrativo: descreva o ambiente, o atendimento e as ocasiões ideais para visitar.', image: 'ambiente-mesa.webp' },
];

function ChapterImage({ i, progress }: { i: number; progress: MotionValue<number> }) {
  const n = chapters.length;
  const start = i / n;
  const end = (i + 1) / n;
  const opacity = useTransform(progress, [start - 0.08, start, end - 0.08, end], i === 0 ? [1, 1, 1, 0] : i === n - 1 ? [0, 1, 1, 1] : [0, 1, 1, 0]);
  const scale = useTransform(progress, [start - 0.1, end], [1.25, 1]);
  const blur = useTransform(progress, [start - 0.08, start, end - 0.06, end], ['blur(16px)', 'blur(0px)', 'blur(0px)', 'blur(16px)']);
  return (
    <motion.img
      src={img(chapters[i].image)}
      alt=""
      loading="lazy"
      width={1000}
      height={1000}
      style={{ opacity, scale, filter: i === n - 1 ? undefined : blur }}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  const ok = useMotionOK();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const [step, setStep] = useState(0);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(chapters.length - 1, Math.floor(v * chapters.length))));

  const stats = [
    { n: menu.length, label: 'Pratos no cardápio' },
    { n: categories.length, label: 'Categorias' },
    { n: gallery.length, label: 'Fotos na galeria' },
  ];

  if (!ok) {
    return (
      <section id="sobre" className="mx-auto max-w-7xl px-5 py-28 sm:px-8">
        <Hud n={1} label="Sobre" />
        <FireTitle className="mt-6 text-6xl sm:text-8xl">Não é só comida. <span className="text-fire-gradient">É experiência.</span></FireTitle>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {chapters.map((c) => (
            <article key={c.title}>
              <img src={img(c.image)} alt="" loading="lazy" className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <h3 className="mt-4 font-display text-3xl uppercase text-bone">{c.title}</h3>
              <p className="mt-2 text-bone/70">{c.text}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section id="sobre" ref={ref} className="relative" style={{ height: `${chapters.length * 100 + 40}vh` }} aria-label="Sobre o restaurante">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div aria-hidden className="grid-lines absolute inset-0 opacity-30" />
        <div className="mx-auto grid w-full max-w-7xl items-center gap-5 px-5 pt-28 sm:gap-8 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pt-16">
          <div className="order-2 lg:order-1">
            <Hud n={1} label="Sobre" />
            <FireTitle className="mt-4 text-[clamp(2.1rem,8vw,6.5rem)] sm:mt-5">
              Não é só comida. <span className="text-fire-gradient">É experiência.</span>
            </FireTitle>
            <div className="relative mt-5 min-h-[8.5rem] sm:mt-8 sm:min-h-[9.5rem]">
              {chapters.map((c, i) => (
                <motion.div
                  key={c.title}
                  initial={false}
                  animate={{ opacity: step === i ? 1 : 0, y: step === i ? 0 : step > i ? -30 : 30, filter: step === i ? 'blur(0px)' : 'blur(8px)' }}
                  transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
                  className="absolute inset-0"
                  aria-hidden={step !== i}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.3em] text-volt">
                    0{i + 1} — {c.kicker}
                  </p>
                  <h3 className="mt-2 font-display text-3xl uppercase text-bone sm:text-5xl">{c.title}</h3>
                  <p className="mt-2 max-w-md text-sm text-bone/70 sm:mt-3 sm:text-base">{c.text}</p>
                </motion.div>
              ))}
            </div>
            <div className="mt-6 flex gap-2" aria-hidden>
              {chapters.map((_, i) => (
                <span key={i} className={`h-1 rounded-full transition-all duration-500 ${step === i ? 'w-12 bg-gradient-to-r from-fire to-volt' : 'w-4 bg-bone/20'}`} />
              ))}
            </div>
            <dl className="mt-5 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-4 sm:mt-8 sm:pt-6">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="text-[0.65rem] uppercase tracking-[0.15em] text-bone/55">{s.label}</dt>
                  <dd className="font-display text-3xl text-fire-gradient sm:text-5xl">
                    <Counter to={s.n} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative order-1 h-[28svh] w-full overflow-hidden rounded-[1.5rem] shadow-[0_0_80px_rgba(255,90,31,0.3)] ring-1 ring-fire/30 sm:mx-auto sm:h-auto sm:aspect-[4/5] sm:max-w-md sm:rounded-[2rem] lg:order-2 lg:max-w-none">
            {chapters.map((_, i) => (
              <ChapterImage key={i} i={i} progress={scrollYProgress} />
            ))}
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 font-mono text-xs uppercase tracking-[0.3em] text-bone/80">
              0{step + 1} / 0{chapters.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
