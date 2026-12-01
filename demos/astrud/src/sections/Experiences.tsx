import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';

const asset = (f: string) => `${import.meta.env.BASE_URL}${f}`;

/** Experiências oficiais do Astrud — palavras gigantes preenchidas por foto. */
const rows = [
  { word: 'Happy Wine', href: '#happy-wine', image: 'foto/brinde.webp', official: false, text: '3 horas de vinho à vontade — tinto, branco e rosé — com 10 fingers, prato principal e sobremesa.' },
  { word: 'Jantar', href: '#cardapio', image: 'foto/carbonara.webp', official: false, text: 'Pratos individuais: espaguetes e risotos. Monte seu pedido e envie pelo WhatsApp.' },
  { word: 'Eventos', href: '#eventos', image: 'ig/agenda-eventos.webp', official: true, text: 'Astrud Celebration: fingers, comidinhas e menus personalizados para o seu evento.' },
  { word: 'Seu niver', href: '#reservas', image: 'ig/seu-niver-aqui.webp', official: true, text: 'Aniversários no nosso salão, para até 40 pessoas, com comandas individuais.' },
  { word: 'TPM', href: '#eventos', image: 'ig/pintura-e-vinho.webp', official: true, text: 'Terça para Mulheres, recepcionadas pela chef Simone Alessi.' },
];

export function Experiences() {
  const [active, setActive] = useState(0);
  return (
    <section className="relative bg-forest-night py-24 text-cream sm:py-32" aria-labelledby="exp-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <div className="text-center">
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-tangerine">Experiências</p>
          <h2 id="exp-title" className="mt-4 font-logo text-4xl sm:text-5xl">
            Como o Astrud recebe você
          </h2>
        </div>

        <ul className="mt-14 border-t border-cream/10">
          {rows.map((r, i) => {
            const on = active === i;
            return (
              <motion.li
                key={r.word}
                className="border-b border-cream/10"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                viewport={{ margin: '-42% 0px -42% 0px' }}
                onViewportEnter={() => window.matchMedia('(hover: none)').matches && setActive(i)}
              >
                <a href={r.href} className="group grid items-center gap-4 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-10 sm:py-6" aria-label={`${r.word}: ${r.text}`}>
                  <span className="flex min-w-0 items-center gap-6">
                    <span
                      className="block truncate bg-cover bg-center font-logo text-[clamp(2.8rem,9vw,6.8rem)] leading-[1.08] text-transparent transition-[filter] duration-700 [-webkit-background-clip:text] [background-clip:text]"
                      style={{ backgroundImage: `url(${asset(r.image)})`, filter: on ? 'none' : 'grayscale(1) brightness(1.6)' }}
                    >
                      {r.word}
                    </span>
                    <ArrowRight className={`hidden h-10 w-10 shrink-0 transition duration-500 sm:block ${on ? 'translate-x-0 text-tangerine opacity-100' : '-translate-x-4 opacity-0'}`} strokeWidth={1.2} />
                  </span>
                  <span className="max-w-xs text-sm text-cream/70 sm:text-right">{r.text}</span>
                </a>
                <AnimatePresence initial={false}>
                  {on && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }} className="overflow-hidden">
                      <div className="relative mb-6 h-40 overflow-hidden rounded-xl sm:h-56">
                        <img src={asset(r.image)} alt="" loading="lazy" className="h-full w-full scale-105 object-cover" />
                        <span className={`absolute bottom-3 left-3 rounded-full px-2.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] ${r.official ? 'bg-tangerine text-forest-deep' : 'bg-forest-night/70 text-cream/85'}`}>
                          {r.official ? '@astrudpp' : 'Ilustrativa'}
                        </span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/** Assinatura gigante no rodapé, ocupando toda a largura (como no modelo). */
export function GiantWordmark() {
  return (
    <div aria-hidden className="overflow-hidden bg-forest-night px-3 pb-2 pt-10">
      <p className="select-none text-center font-logo text-[23vw] leading-[0.8] text-tangerine">ASTRUD</p>
    </div>
  );
}
