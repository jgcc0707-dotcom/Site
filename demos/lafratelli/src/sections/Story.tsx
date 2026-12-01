import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { useRef } from 'react';
import { brand, brl, img, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';

function Word({ w, i, n, p }: { w: string; i: number; n: number; p: MotionValue<number> }) {
  const o = useTransform(p, [(i / n) * 0.8, (i / n) * 0.8 + 0.15], [0.12, 1]);
  return <motion.span style={{ opacity: o }}>{w} </motion.span>;
}

/** Texto oficial do cardápio que se revela com a rolagem. */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 55%'] });
  const words = brand.intro.split(' ');
  return (
    <section ref={ref} className="bg-cream px-6 py-32 text-noir sm:py-44" aria-label="Sobre a La Fratelli">
      <div className="mx-auto max-w-5xl">
        <p className="font-script text-3xl text-rosso">La Fratelli</p>
        <p className="mt-6 font-serif text-[clamp(2rem,4.8vw,4.2rem)] leading-[1.12] tracking-[-0.01em]">
          {reduce ? brand.intro : words.map((w, i) => <Word key={i} w={w} i={i} n={words.length} p={scrollYProgress} />)}
        </p>
        {brand.story && <p className="mt-10 max-w-2xl text-lg text-noir/70">{brand.story}</p>}
      </div>
    </section>
  );
}

/** Fotografia gigantesca com zoom na rolagem + a regra dos 2 sabores. */
export function GiantPhoto() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 1.25, 1]);
  const inset = useTransform(scrollYProgress, [0, 0.45], [reduce ? '0%' : '8%', '0%']);
  const clip = useTransform(inset, (v) => `inset(${v} ${v} ${v} ${v})`);
  return (
    <section ref={ref} className="relative h-[115svh] overflow-hidden bg-cream" aria-label="Até 2 sabores por pizza">
      <motion.div style={{ clipPath: clip }} className="absolute inset-0">
        <motion.img src={img('margherita-detalhe.webp')} alt="Pizza com muçarela e manjericão (imagem ilustrativa)" loading="lazy" style={{ scale }} className="h-full w-full object-cover" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-noir/85 via-noir/10 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-16 text-cream sm:px-12 sm:pb-20">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="font-serif text-[clamp(2.4rem,6vw,5.5rem)] leading-[0.95]">
              Até <em className="text-oro-soft">2 sabores</em>
              <br />
              por pizza.
            </p>
            <p className="max-w-sm text-cream/80">{brand.rules[1]}</p>
          </div>
        </div>
        <span className="absolute right-5 top-24 text-[0.6rem] uppercase tracking-[0.16em] text-cream/60">Imagem ilustrativa</span>
      </motion.div>
    </section>
  );
}

/** Produto em destaque: a pizza que leva o nome da casa. */
export function Featured() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { openPizza } = useOrder();
  const p = pizzas.find((x) => x.code === 'PZ113')!;
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });
  const clip = useTransform(scrollYProgress, [0, 1], [reduce ? 'inset(0% 0% 0% 0%)' : 'inset(30% 30% 30% 30%)', 'inset(0% 0% 0% 0%)']);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 1.35, 1]);
  const ingredients = p.desc.replace(/\.$/, '').split(/, | e /);
  return (
    <section id="destaque" ref={ref} className="scroll-mt-16 bg-noir text-cream" aria-labelledby="destaque-t">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <motion.div style={{ clipPath: clip }} className="relative h-[70svh] overflow-hidden lg:h-[100svh]">
          <motion.img src={img(p.photo)} alt="Pizza com salame e calabresa (imagem ilustrativa)" loading="lazy" style={{ scale }} className="h-full w-full object-cover" />
          <span className="absolute bottom-4 left-4 bg-noir/70 px-2 py-1 text-[0.6rem] uppercase tracking-[0.16em] text-cream/80">Imagem ilustrativa</span>
        </motion.div>
        <div className="flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-16">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-oro-soft">{p.code} · A pizza da casa</p>
          <h2 id="destaque-t" className="mt-5 font-serif text-[clamp(3rem,7vw,6rem)] leading-[0.9]">{p.name}</h2>
          <ol className="mt-10 grid grid-cols-2 gap-x-6 border-t border-cream/15">
            {ingredients.map((ing, i) => (
              <li key={ing} className="flex gap-3 border-b border-cream/15 py-3 text-sm text-cream/85">
                <span className="w-5 shrink-0 text-oro tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <span className="first-letter:uppercase">{ing}</span>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-wrap items-center gap-6">
            <p className="font-serif text-4xl">{brl(p.price)}</p>
            <button type="button" onClick={() => openPizza(p.code)} className="bg-cream px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-noir transition hover:bg-oro-soft">
              Pedir esta pizza
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  const hasPending = !brand.address || !brand.whatsapp || brand.hours.length === 0;
  return (
    <section id="contato" className="scroll-mt-16 bg-cream px-6 py-28 text-noir sm:py-36" aria-labelledby="contato-t">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2">
        <div>
          <p className="font-script text-3xl text-rosso">Siga a La Fratelli</p>
          <h2 id="contato-t" className="mt-3 font-serif text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.95]">{brand.instagramCall}</h2>
          <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-10 inline-flex items-center gap-3 border-b-2 border-noir pb-2 text-lg font-semibold transition hover:border-rosso hover:text-rosso">
            <Instagram className="h-5 w-5" /> {brand.instagram.handle}
          </a>
        </div>
        <div className="space-y-6 border-t border-noir/15 pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
          <p className="font-serif text-2xl">{brand.name} {brand.tagline}</p>
          <p className="text-noir/70">{brand.city}</p>
          {brand.address && <p>{brand.address}</p>}
          {brand.phone.display && <a href={brand.phone.href} className="block font-semibold">{brand.phone.display}</a>}
          {brand.hours.length > 0 && (
            <dl className="divide-y divide-noir/10">
              {brand.hours.map((h) => (
                <div key={h.days} className="flex justify-between py-2 text-sm">
                  <dt>{h.days}</dt>
                  <dd className="tabular-nums">{h.time}</dd>
                </div>
              ))}
            </dl>
          )}
          {hasPending && <p className="text-sm text-noir/55">Endereço, horários e WhatsApp: consulte o Instagram da pizzaria.</p>}
        </div>
      </div>
    </section>
  );
}
