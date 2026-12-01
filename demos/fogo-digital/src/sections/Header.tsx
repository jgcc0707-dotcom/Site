import { AnimatePresence, motion } from 'framer-motion';
import { Flame, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { restaurant, whatsappUrl } from '../config/restaurant';
import { Magnetic } from '../components/Magnetic';

const links = [
  ['#sobre', 'Sobre'],
  ['#cardapio', 'Cardápio'],
  ['#galeria', 'Galeria'],
  ['#depoimentos', 'Depoimentos'],
  ['#local', 'Localização'],
] as const;

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 30);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {restaurant.isDemo && (
        <p className="bg-gradient-to-r from-ember via-fire to-volt py-1.5 text-center text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-void">
          Demonstração — conteúdo ilustrativo
        </p>
      )}
      <div className={`transition-all duration-500 ${solid || open ? 'border-b border-white/10 bg-void/80 backdrop-blur-xl' : 'bg-transparent'}`}>
        <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
          <a href="#topo" className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-fire to-ember shadow-[0_0_24px_rgba(255,90,31,0.6)] transition group-hover:rotate-12">
              <Flame className="h-5 w-5 text-void" strokeWidth={2.4} />
            </span>
            <span className="font-display text-xl uppercase tracking-wide text-bone">{restaurant.name}</span>
          </a>
          <ul className="hidden items-center gap-8 lg:flex">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="group relative text-sm font-medium text-bone/75 transition hover:text-bone focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
                  {label}
                  <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-fire to-volt transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-3">
            <Magnetic className="hidden sm:inline-flex">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-gradient-to-r from-fire to-ember px-5 py-2.5 text-sm font-bold text-void shadow-[0_0_30px_rgba(255,90,31,0.45)] transition hover:shadow-[0_0_44px_rgba(255,90,31,0.75)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
              >
                Pedir agora
              </a>
            </Magnetic>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="menu-movel"
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-bone lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movel"
            initial={{ clipPath: 'circle(0% at 100% 0%)' }}
            animate={{ clipPath: 'circle(150% at 100% 0%)' }}
            exit={{ clipPath: 'circle(0% at 100% 0%)' }}
            transition={{ duration: 0.6, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-0 top-[calc(4rem+1.75rem)] z-40 overflow-y-auto bg-void px-6 pt-8 lg:hidden"
          >
            <ul className="space-y-2">
              {links.map(([href, label], i) => (
                <motion.li key={href} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.06 }}>
                  <a href={href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 border-b border-white/10 py-4 font-display text-5xl uppercase text-bone">
                    <span className="font-mono text-xs text-volt">0{i + 1}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="mt-10 block rounded-full bg-gradient-to-r from-fire to-ember py-4 text-center font-bold text-void">
              Pedir pelo WhatsApp
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
