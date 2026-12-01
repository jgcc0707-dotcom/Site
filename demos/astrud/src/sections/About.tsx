import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { astrud } from '../config/astrud';
import { GoldRule, Reveal } from '../components/Brand';

const asset = (f: string) => `${import.meta.env.BASE_URL}${f}`;

/** Fatos confirmados (cardápio + Instagram). A história em si é provisória. */
const pillars = [
  { title: 'Wine bar', text: 'Happy Wine com 3 horas de vinho à vontade: tinto, branco e rosé.' },
  { title: 'Produção artesanal', text: 'Produção diária e artesanal — alguns fingers variam conforme a disponibilidade dos ingredientes.' },
  { title: 'Salão para eventos', text: 'Aniversários e encontros para até 40 pessoas, com comandas individuais.' },
];

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 60, reduce ? 0 : -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : -30, reduce ? 0 : 50]);

  return (
    <section ref={ref} id="sobre" className="relative scroll-mt-16 overflow-hidden bg-forest-deep py-28 text-cream sm:py-36" aria-labelledby="sobre-title">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:pt-10">
          <Reveal>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-tangerine">Sobre o Astrud</p>
            <h2 id="sobre-title" className="mt-5 font-logo text-5xl leading-[1.02] sm:text-6xl">
              Vinho, gastronomia <span className="text-tangerine">e boas companhias.</span>
            </h2>
            <GoldRule className="mt-8 !justify-start" width="w-14" />
            {astrud.aboutIsPlaceholder && (
              <p className="mt-8 inline-block rounded-full border border-gold/40 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-gold-soft">Texto provisório — substituir pela história oficial</p>
            )}
            <p className="mt-5 max-w-md text-lg leading-relaxed text-cream/80">
              Espaço reservado para a história do Astrud: como nasceu, quem está à frente da cozinha e o que torna cada noite especial.
            </p>
          </Reveal>
          <ul className="mt-12 space-y-7">
            {pillars.map((p, i) => (
              <Reveal key={p.title} delay={0.08 * i}>
                <li className="grid grid-cols-[auto_1fr] gap-5 border-t border-cream/10 pt-6">
                  <span className="font-logo text-2xl text-gold">0{i + 1}</span>
                  <span>
                    <span className="block font-logo text-2xl">{p.title}</span>
                    <span className="mt-1 block text-cream/70">{p.text}</span>
                  </span>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>

        {/* Composição assimétrica de fotos (oficiais do Instagram + ilustrativa identificada) */}
        <div className="relative h-[34rem] sm:h-[40rem] lg:col-span-7">
          <motion.figure style={{ y: y1 }} className="absolute right-0 top-0 w-[62%] overflow-hidden rounded-2xl shadow-2xl ring-1 ring-cream/10">
            <img src={asset('foto/mesa-noite.webp')} alt="Mesa posta à noite (imagem ilustrativa)" width={900} height={1125} loading="lazy" className="h-auto w-full" />
            <figcaption className="absolute bottom-3 right-3 rounded-full bg-forest-night/70 px-2.5 py-0.5 text-[0.58rem] uppercase tracking-[0.16em] text-cream/85">Ilustrativa</figcaption>
          </motion.figure>
          <motion.figure style={{ y: y2 }} className="absolute bottom-6 left-0 w-[48%] overflow-hidden rounded-2xl border-[6px] border-forest-deep shadow-2xl">
            <img src={asset('ig/pintura-e-vinho.webp')} alt="Evento de pintura com vinho no Astrud" width={356} height={382} loading="lazy" className="h-auto w-full" />
            <figcaption className="absolute bottom-2 left-2 rounded-full bg-tangerine px-2.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-forest-deep">{astrud.instagram.handle}</figcaption>
          </motion.figure>
          <div aria-hidden className="absolute bottom-0 right-[8%] h-28 w-28 rounded-full border border-gold/40 sm:h-36 sm:w-36" />
        </div>
      </div>
    </section>
  );
}
