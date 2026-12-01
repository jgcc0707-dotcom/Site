import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { brl, img } from '../data/brasita';
import { categories, type Pizza } from '../data/menu';
import { useOrder } from '../order/Order';

const find = (name: string) => {
  for (const c of categories) {
    const it = c.items.find((i) => i.name === name);
    if (it) return { item: it, category: c.title };
  }
  return null;
};
const scenes = [
  { name: 'Lombo Prime', tag: 'Prime da Brasita', photo: 'lombo-prime.webp' },
  { name: 'Ferrero Rocher', tag: 'Pizza doce especial', photo: 'pizza-ferrero.webp' },
  { name: 'Kinder Bueno', tag: 'Pizza doce especial', photo: 'pizza-kinder.webp' },
  { name: 'Morango da Casa', tag: 'Pizza doce especial', photo: 'pizza-morango.webp' },
];

/** "Sabores em cena": a rolagem vertical desliza os sabores na horizontal. */
export function Showcase() {
  const ref = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [dist, setDist] = useState(0);
  const { pick } = useOrder();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  useEffect(() => {
    const s = () => track.current && setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    s();
    window.addEventListener('resize', s);
    return () => window.removeEventListener('resize', s);
  }, []);

  const cards = scenes.map((s) => {
    const f = find(s.name);
    return (
      <article key={s.name} className="group relative h-[68vh] w-[82vw] shrink-0 overflow-hidden rounded-[2rem] sm:w-[60vw] lg:w-[44vw]">
        <img src={img(s.photo)} alt={`Pizza ${s.name} da Brasita`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-[1.4s] group-hover:scale-105" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.3em] text-mustard">{s.tag}</p>
          <h3 className="mt-2 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-none text-paper">{s.name}</h3>
          {f && (
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <span className="text-sm text-paper/80">
                Broto {brl(f.item.broto!)} · Grande {brl(f.item.grande!)}
              </span>
              <button type="button" onClick={() => pick({ kind: 'pizza', item: f.item as Pizza, category: f.category })} className="inline-flex h-11 items-center rounded-full bg-mustard px-5 text-sm font-bold text-ink transition hover:bg-mustard-soft">
                Quero essa
              </button>
            </div>
          )}
        </div>
      </article>
    );
  });

  if (reduce) {
    return (
      <section className="bg-ink py-24" aria-label="Sabores em cena">
        <div className="no-scrollbar flex gap-5 overflow-x-auto px-5">{cards}</div>
      </section>
    );
  }
  return (
    <section ref={ref} className="relative h-[320vh] bg-ink" aria-labelledby="cena">
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center gap-6 overflow-hidden pt-14">
        <div className="flex items-end justify-between px-5 sm:px-10">
          <h2 id="cena" className="font-display text-[clamp(2.6rem,7vw,6rem)] uppercase leading-none text-paper">
            Sabores <span className="text-transparent [-webkit-text-stroke:2px_#F2B632]">em cena</span>
          </h2>
          <span className="hidden text-[0.65rem] font-bold uppercase tracking-[0.35em] text-paper/50 sm:block">Fotos reais da Brasita</span>
        </div>
        <motion.div ref={track} style={{ x }} className="flex gap-5 px-5 sm:px-10">
          {cards}
        </motion.div>
      </div>
    </section>
  );
}
