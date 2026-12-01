import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { useState } from 'react';
import { whatsappUrl } from '../config/restaurant';
import { FireTitle, Hud } from '../components/Hud';
import { Tilt } from '../components/Tilt';
import { img } from '../components/img';
import { categories, menu, type Category } from '../data/menu';

export function MenuSection() {
  const [active, setActive] = useState<Category>('entradas');
  const dishes = menu.filter((d) => d.category === active);

  return (
    <section id="cardapio" className="relative scroll-mt-24 overflow-hidden py-28 sm:py-36" aria-labelledby="cardapio-titulo">
      <div aria-hidden className="absolute left-1/2 top-40 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-ember/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Hud n={2} label="Cardápio" />
        <FireTitle className="mt-5 text-[clamp(3rem,10vw,8rem)]">
          <span id="cardapio-titulo">
            Escolha. <span className="text-outline">Deseje.</span> <span className="text-fire-gradient">Peça.</span>
          </span>
        </FireTitle>

        <div role="group" aria-label="Categorias do cardápio" className="no-scrollbar -mx-5 mt-12 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={active === c.id}
              onClick={() => setActive(c.id)}
              className="relative shrink-0 rounded-full px-5 py-3 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
            >
              {active === c.id && (
                <motion.span layoutId="cat-pill" className="absolute inset-0 rounded-full bg-gradient-to-r from-fire to-ember shadow-[0_0_30px_rgba(255,90,31,0.5)]" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />
              )}
              <span className={`relative ${active === c.id ? 'text-void' : 'text-bone/70 hover:text-bone'}`}>{c.label}</span>
            </button>
          ))}
        </div>

        <motion.div layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {dishes.map((d, i) => (
              <motion.div
                key={d.id}
                layout
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: [0.2, 0.8, 0.2, 1] }}
              >
                <Tilt className="h-full">
                  <article className="group relative h-full overflow-hidden rounded-3xl bg-steel ring-1 ring-white/10 transition hover:ring-fire/50">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img src={img(d.image)} alt={d.name} loading="lazy" width={1000} height={750} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-steel via-steel/10 to-transparent" />
                      <span className="absolute right-4 top-4 rounded-full bg-void/70 px-3 py-1 font-mono text-xs text-volt backdrop-blur">{d.price}</span>
                    </div>
                    <div className="relative p-6 [transform:translateZ(40px)]">
                      <h3 className="font-display text-3xl uppercase tracking-wide text-bone">{d.name}</h3>
                      <p className="mt-2 text-sm text-bone/65">{d.description}</p>
                      <a
                        href={whatsappUrl(`Olá! Quero pedir: ${d.name}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-fire transition hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
                      >
                        <span className="grid h-8 w-8 place-items-center rounded-full bg-fire/15 transition group-hover:rotate-90 group-hover:bg-fire group-hover:text-void">
                          <Plus className="h-4 w-4" />
                        </span>
                        Pedir este prato
                      </a>
                    </div>
                  </article>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-bone/45">Pratos e preços demonstrativos (R$ 00,00) — substituir pelo cardápio oficial.</p>
      </div>
    </section>
  );
}
