import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { brand, img } from '../data/lafratelli';
import { useOrder } from '../order/Order';

export function Logo({ light = true, className = '' }: { light?: boolean; className?: string }) {
  return (
    <span className={`inline-flex flex-col items-center leading-none ${className}`}>
      <span aria-hidden className="mb-1.5 flex h-[5px] w-7 overflow-hidden">
        <span className="flex-1 bg-[#1f7a43]" />
        <span className="flex-1 bg-cream" />
        <span className="flex-1 bg-rosso-bright" />
      </span>
      <span className={`font-serif text-[1.35rem] font-semibold tracking-[0.08em] ${light ? 'text-cream' : 'text-noir'}`}>LA FRATELLI</span>
      <span className={`-mt-0.5 font-script text-base ${light ? 'text-oro-soft' : 'text-rosso'}`}>{brand.tagline}</span>
    </span>
  );
}

const nav = [
  ['#cardapio', 'Cardápio'],
  ['#destaque', 'La Fratelli'],
  ['#galeria', 'Galeria'],
  ['#contato', 'Contato'],
] as const;

export function Header() {
  const { count, openCart } = useOrder();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${solid || open ? 'bg-noir/95 backdrop-blur' : ''}`}>
      <nav aria-label="Principal" className="mx-auto grid h-[4.5rem] max-w-7xl grid-cols-[3rem_1fr_3rem] items-center px-4 sm:px-8 md:grid-cols-[1fr_auto_1fr]">
        <ul className="hidden gap-8 md:flex">
          {nav.slice(0, 2).map(([h, l]) => (
            <li key={h}>
              <a href={h} className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/75 transition hover:text-cream">{l}</a>
            </li>
          ))}
        </ul>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid h-11 w-11 place-items-center text-cream md:hidden">
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
        <a href="#inicio" aria-label="La Fratelli — início" className="justify-self-center">
          <Logo />
        </a>
        <div className="flex items-center justify-end gap-6">
          <ul className="hidden gap-8 md:flex">
            {nav.slice(2).map(([h, l]) => (
              <li key={h}>
                <a href={h} className="text-xs font-semibold uppercase tracking-[0.18em] text-cream/75 transition hover:text-cream">{l}</a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={openCart} aria-label={`Abrir pedido${count ? `, ${count} itens` : ''}`} className="relative text-xs font-semibold uppercase tracking-[0.18em] text-cream">
            <span className="hidden sm:inline">Pedido</span>
            <span className={`ml-2 inline-grid h-6 min-w-6 place-items-center px-1 text-[0.7rem] ${count ? 'bg-rosso-bright' : 'border border-cream/40'}`}>{count}</span>
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden bg-noir px-6 md:hidden">
            {nav.map(([h, l]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="block border-t border-cream/10 py-5 font-serif text-3xl text-cream">{l}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

/** Abertura: a pizza monumental gira e cresce com a rolagem; o título editorial se abre. */
export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const rotate = useTransform(p, [0, 1], [0, reduce ? 0 : 140]);
  const scale = useTransform(p, [0, 1], [1, reduce ? 1 : 1.9]);
  const y = useTransform(p, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const textO = useTransform(p, [0, 0.45], [1, 0]);
  const textY = useTransform(p, [0, 0.45], ['0vh', '-12vh']);
  const ease = [0.2, 0.8, 0.2, 1] as const;

  return (
    <section id="inicio" ref={ref} className={`relative bg-noir text-cream ${reduce ? '' : 'h-[210vh]'}`} aria-label="La Fratelli Pizzaria Express">
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        {/* pizza monumental, metade para fora da tela */}
        <div className="absolute left-1/2 top-[56%] aspect-square w-[160vw] -translate-x-1/2 sm:top-[62%] sm:w-[min(115vw,135vh)]">
        <motion.div style={{ rotate, scale, y }} className="h-full w-full">
          <motion.img
            src={img('cut-calabresa.webp')}
            alt="Pizza artesanal vista de cima (imagem ilustrativa)"
            width={900}
            height={900}
            fetchPriority="high"
            initial={reduce ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease }}
            className="h-full w-full"
          />
        </motion.div>
        </div>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-noir via-noir/70 via-40% to-transparent" />

        <motion.div style={{ opacity: textO, y: textY }} className="relative z-10 flex h-full flex-col items-center px-6 pt-[16vh] text-center sm:pt-[18vh]">
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3, duration: 1 }} className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-oro-soft">
            Especialidades La Fratelli · {brand.city}
          </motion.p>
          <h1 className="mt-5 font-serif text-[clamp(3rem,10vw,8.5rem)] font-medium leading-[0.92] tracking-[-0.02em]">
            <motion.span className="block" initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.1, ease }}>
              Massa de longa
            </motion.span>
            <motion.span className="block italic text-oro-soft" initial={reduce ? false : { opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 1.1, ease }}>
              fermentação.
            </motion.span>
          </h1>
          <motion.div initial={reduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.9, ease }} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#cardapio" className="bg-cream px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-noir transition hover:bg-oro-soft">
              Faça seu pedido
            </a>
            <a href="#cardapio" className="border border-cream/45 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-cream transition hover:border-cream">
              Explore nosso cardápio
            </a>
          </motion.div>
        </motion.div>
        <span className="absolute bottom-4 right-5 z-10 text-[0.6rem] uppercase tracking-[0.16em] text-cream/50">Imagem ilustrativa</span>
      </div>
    </section>
  );
}
