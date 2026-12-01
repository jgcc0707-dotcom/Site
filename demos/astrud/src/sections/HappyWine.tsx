import { motion, useReducedMotion } from 'framer-motion';
import { Diamond } from 'lucide-react';
import { useOpenDish } from '../order/DishModal';
import { GoldRule, HappyWineBadge, HarlequinBand, Plaque, Reveal } from '../components/Brand';
import { happyWine } from '../data/menu';

export function HappyWine() {
  const reduce = useReducedMotion();
  const openDish = useOpenDish();
  return (
    <section id="happy-wine" className="relative scroll-mt-16 overflow-hidden bg-navy pb-24 text-cream" aria-labelledby="hw-title">
      <HarlequinBand count={30} className="h-6 w-full sm:h-8" />
      <div className="mx-auto max-w-6xl px-5 pt-20 sm:px-8">
        <Reveal className="text-center">
          <h2 id="hw-title" className="sr-only">
            Happy Wine
          </h2>
          <HappyWineBadge className="mx-auto max-w-md" />
          <p className="mt-8 font-serif text-3xl font-semibold uppercase tracking-[0.12em] sm:text-4xl">{happyWine.headline}</p>
          <p className="mt-3 flex items-center justify-center gap-3 font-serif text-xl font-semibold uppercase tracking-[0.25em] text-sun">
            {happyWine.wines.map((w, i) => (
              <span key={w} className="flex items-center gap-3">
                {i > 0 && <span className="h-1.5 w-1.5 rounded-full bg-crimson" />}
                {w}
              </span>
            ))}
          </p>
        </Reveal>

        {/* 4 etapas */}
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {happyWine.stages.map((s, i) => (
            <motion.article
              key={s.step}
              initial={reduce ? false : { opacity: 0, y: 40, rotate: i % 2 ? 2 : -2 }}
              whileInView={{ opacity: 1, y: 0, rotate: 0 }}
              viewport={{ once: true, margin: '-8%' }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
              whileHover={reduce ? undefined : { y: -8 }}
              className="flex flex-col rounded-sm bg-gradient-to-br from-gold-soft to-gold p-[2px]"
            >
              <div className="flex flex-1 flex-col items-center bg-cream px-5 py-8 text-center text-navy">
                <Plaque>{s.step}</Plaque>
                <h3 className="mt-4 font-serif text-2xl font-bold uppercase tracking-[0.08em]">{s.title}</h3>
                <GoldRule width="w-10" className="mt-3" />
                {s.intro && <p className="mt-4 font-serif text-lg">{s.intro}</p>}
                <ul className="mt-4 flex-1 space-y-1.5 font-serif text-[1.15rem] leading-snug">
                  {s.items.map((it, k) => (
                    <li key={it}>
                      {s.choice && k > 0 && <span className="my-1 block font-semibold text-crimson">ou</span>}
                      {it}
                    </li>
                  ))}
                </ul>
                {s.phrase && <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-navy/70">{s.phrase}</p>}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Preços */}
        <div className="mt-20 grid gap-6 sm:grid-cols-3">
          {happyWine.prices.map((p, i) => (
            <Reveal key={p.label} delay={i * 0.1}>
              <div className="group relative h-full overflow-hidden rounded-sm border-2 border-gold/70 bg-navy-deep px-6 py-10 text-center transition hover:border-sun">
                <span className="absolute -right-10 -top-10 h-24 w-24 rotate-45 bg-crimson/20 transition group-hover:bg-crimson/40" aria-hidden />
                <p className="font-serif text-xl font-bold uppercase tracking-[0.15em] text-sun">{p.label}</p>
                <p className="mt-3 font-slab text-6xl text-cream sm:text-7xl">
                  <span className="mr-1 align-top text-2xl">R$</span>
                  {p.price}
                </p>
                <GoldRule width="w-10" className="mt-4" />
                <p className="mt-4 text-sm font-semibold uppercase tracking-[0.12em] text-cream/85">{p.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Regrinhas de ouro */}
        <Reveal className="mx-auto mt-16 max-w-3xl">
          <div className="rounded-sm border-2 border-gold/70 bg-cream p-7 text-navy sm:p-10">
            <h3 className="text-center font-serif text-3xl font-bold uppercase tracking-[0.06em] text-crimson">Regrinhas de ouro</h3>
            <ul className="mt-6 space-y-3 font-serif text-lg">
              {happyWine.rules.map((r) => (
                <li key={r} className="flex gap-3">
                  <Diamond className="mt-1.5 h-3.5 w-3.5 shrink-0 fill-gold text-gold" />
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <p className="mx-auto mt-12 max-w-4xl bg-navy-deep px-6 py-4 text-center text-xs font-semibold uppercase tracking-[0.2em] text-cream ring-1 ring-gold/40 [clip-path:polygon(18px_0,calc(100%-18px)_0,100%_50%,calc(100%-18px)_100%,18px_100%,0_50%)] sm:text-sm">
          {happyWine.summary.join(' • ')}
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button type="button" onClick={() => openDish('happy-wine')} className="inline-flex h-12 items-center rounded-full bg-crimson px-8 text-sm font-semibold uppercase tracking-[0.12em] text-cream shadow-[0_12px_28px_-10px_rgba(226,40,62,0.9)] transition hover:-translate-y-0.5 hover:bg-crimson-deep">
            Adicionar ao pedido
          </button>
          <a href="#reservas" className="inline-flex h-12 items-center rounded-full border-2 border-cream/50 px-8 text-sm font-semibold uppercase tracking-[0.12em] text-cream transition hover:border-sun hover:text-sun">
            Reservar mesa
          </a>
        </div>
      </div>
    </section>
  );
}

