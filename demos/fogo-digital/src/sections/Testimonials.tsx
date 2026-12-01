import { animate, motion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { FireTitle, Hud } from '../components/Hud';
import { testimonials } from '../data/menu';
import { useMotionOK } from '../hooks/useMotionOK';

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-br from-steel to-night p-7 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]">
      <span className="self-start rounded-full border border-volt/40 bg-volt/10 px-3 py-1 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-volt">Depoimento ilustrativo</span>
      <Quote className="mt-5 h-8 w-8 text-fire" />
      <blockquote className="mt-3 flex-1 text-lg leading-snug text-bone/90">{t.text}</blockquote>
      <figcaption className="mt-5 font-display text-2xl uppercase text-bone">{t.name}</figcaption>
    </figure>
  );
}

export function Testimonials() {
  const ok = useMotionOK();
  const n = testimonials.length;
  const step = 360 / n;
  const rotation = useMotionValue(0);
  const [radius, setRadius] = useState(420);
  const dragging = useRef(false);
  const rotateY = useTransform(rotation, (r) => `rotateY(${r}deg)`);

  useEffect(() => {
    const sync = () => setRadius(window.innerWidth < 640 ? 250 : window.innerWidth < 1024 ? 340 : 440);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  // giro automático lento, pausado durante o arraste
  useEffect(() => {
    if (!ok) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      if (!dragging.current) rotation.set(rotation.get() - (now - last) * 0.006);
      last = now;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [ok, rotation]);

  const snap = (dir: number) => {
    const target = Math.round(rotation.get() / step) * step + dir * step;
    dragging.current = true;
    animate(rotation, target, { type: 'spring', stiffness: 120, damping: 20, onComplete: () => (dragging.current = false) });
  };

  return (
    <section id="depoimentos" className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36" aria-labelledby="dep-titulo">
      <div aria-hidden className="absolute inset-x-0 top-1/3 h-96 bg-gradient-to-r from-neon/10 via-fire/15 to-volt/10 blur-[100px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Hud n={4} label="Depoimentos" />
        <FireTitle className="mt-5 text-[clamp(3rem,10vw,8rem)]">
          <span id="dep-titulo">
            Quem prova, <span className="text-fire-gradient">volta.</span>
          </span>
        </FireTitle>
      </div>

      {ok ? (
        <>
          <div className="relative mt-10 h-[26rem] [perspective:1400px] sm:h-[28rem]">
            <motion.div
              className="absolute left-1/2 top-1/2 h-[19rem] w-[15rem] -ml-[7.5rem] -mt-[9.5rem] cursor-grab touch-pan-y active:cursor-grabbing sm:h-[20rem] sm:w-[19rem] sm:-ml-[9.5rem] sm:-mt-[10rem]"
              style={{ transformStyle: 'preserve-3d', transform: rotateY }}
              onPanStart={() => (dragging.current = true)}
              onPan={(_, info) => rotation.set(rotation.get() + info.delta.x * 0.35)}
              onPanEnd={(_, info) => {
                animate(rotation, Math.round((rotation.get() + info.velocity.x * 0.05) / step) * step, {
                  type: 'spring',
                  stiffness: 80,
                  damping: 18,
                  onComplete: () => (dragging.current = false),
                });
              }}
            >
              {testimonials.map((t, i) => (
                <div
                  key={t.name}
                  className="absolute inset-0 [backface-visibility:hidden]"
                  style={{ transform: `rotateY(${i * step}deg) translateZ(${radius}px)` }}
                >
                  <Card t={t} />
                </div>
              ))}
            </motion.div>
          </div>
          <div className="mt-2 flex justify-center gap-3">
            <button type="button" aria-label="Depoimento anterior" onClick={() => snap(1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-bone hover:border-fire hover:text-fire focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Próximo depoimento" onClick={() => snap(-1)} className="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-bone hover:border-fire hover:text-fire focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </>
      ) : (
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} t={t} />
          ))}
        </div>
      )}
    </section>
  );
}
