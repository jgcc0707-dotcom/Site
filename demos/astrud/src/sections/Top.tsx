import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { astrud } from '../config/astrud';
import { GoldRule, Logo } from '../components/Brand';
import { useOrder } from '../order/OrderContext';

export const nav = [
  ['cardapio', 'Cardápio'],
  ['happy-wine', 'Happy Wine'],
  ['eventos', 'Eventos'],
  ['sobre', 'Sobre'],
  ['galeria', 'Galeria'],
  ['reservas', 'Reservas'],
  ['local', 'Localização'],
] as const;

const asset = (f: string) => `${import.meta.env.BASE_URL}${f}`;

/** Seção visível no momento (indicador ativo do menu). */
function useActiveSection() {
  const [active, setActive] = useState('');
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    nav.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return active;
}

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();
  const { count, setOpen: openOrder } = useOrder();

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || open ? 'bg-forest-deep/95 shadow-[0_10px_40px_-20px_rgba(0,0,0,0.6)] backdrop-blur' : 'bg-gradient-to-b from-forest-night/70 to-transparent'}`}>
      <nav aria-label="Principal" className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 sm:px-8 ${solid ? 'h-16' : 'h-20'}`}>
        <a href="#inicio" aria-label="Astrud — início">
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 xl:flex">
          {nav.map(([id, label]) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'location' : undefined}
                className={`relative rounded-full px-3.5 py-2 text-[0.88rem] font-medium transition ${active === id ? 'text-forest-deep' : 'text-cream/80 hover:text-cream'}`}
              >
                {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-tangerine" transition={{ type: 'spring', stiffness: 380, damping: 32 }} />}
                <span className="relative">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => openOrder(true)}
            aria-label={count ? `Abrir pedido, ${count} itens` : 'Abrir pedido'}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream transition hover:border-tangerine hover:text-tangerine"
          >
            <ShoppingBag className="h-[1.1rem] w-[1.1rem]" />
            <AnimatePresence>
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-tangerine px-1 text-[0.65rem] font-bold text-forest-deep"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
          <a href="#reservas" className="hidden h-11 items-center rounded-full bg-tangerine px-5 text-sm font-semibold text-forest-deep transition hover:bg-tangerine-soft sm:inline-flex">
            Reservar
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.div
            id="menu-movel"
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
            className="fixed inset-x-0 bottom-0 top-16 overflow-y-auto bg-forest-deep px-6 pb-10 pt-6 xl:hidden"
          >
            <ul>
              {nav.map(([id, label], i) => (
                <motion.li key={id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 + i * 0.05 }}>
                  <a href={`#${id}`} onClick={() => setOpen(false)} className={`flex items-baseline gap-4 border-b border-cream/10 py-4 font-logo text-[2.1rem] ${active === id ? 'text-tangerine' : 'text-cream'}`}>
                    <span className="text-xs tracking-widest text-gold">0{i + 1}</span>
                    {label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-cream/60">
              {astrud.address} · {astrud.city}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, reduce ? 1.05 : 1.18]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-25%']);
  const ease = [0.2, 0.8, 0.2, 1] as const;
  const letters = 'ASTRUD'.split('');

  return (
    <section ref={ref} id="inicio" className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-forest-night text-cream lg:items-center" aria-label="Astrud">
      {/* Foto (ilustrativa) com parallax */}
      <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0 -z-20 lg:left-[46%]">
        <img
          src={asset('foto/hero-vinho-1800.webp')}
          srcSet={`${asset('foto/hero-vinho-900.webp')} 900w, ${asset('foto/hero-vinho-1800.webp')} 1800w`}
          sizes="(min-width: 1024px) 54vw, 100vw"
          alt="Vinho tinto sendo servido na taça (imagem ilustrativa)"
          width={1800}
          height={2699}
          fetchPriority="high"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-night via-forest-night/75 to-forest-night/30 lg:bg-gradient-to-r lg:from-forest-night lg:from-[46%] lg:via-forest-night/40 lg:to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-4 -z-10 border border-gold/25 sm:inset-6" />
      <span className="absolute right-10 top-28 hidden rounded-full bg-forest-night/60 px-3 py-1 text-[0.65rem] uppercase tracking-[0.2em] text-cream/60 backdrop-blur lg:block">Imagem ilustrativa</span>

      <motion.div style={{ y: textY }} className="mx-auto w-full max-w-7xl px-6 pb-20 pt-32 sm:px-10 lg:pb-0">
        <div className="max-w-xl">
          <motion.p initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease }} className="text-[0.72rem] font-semibold uppercase tracking-[0.42em] text-tangerine">
            {astrud.kind} · {astrud.city}
          </motion.p>
          <h1 className="mt-6 flex font-logo text-[clamp(4.2rem,16vw,9.5rem)] leading-[0.85] tracking-[0.02em]" aria-label="Astrud">
            {letters.map((l, i) => (
              <span key={i} aria-hidden className="inline-block overflow-hidden pb-2">
                <motion.span className="inline-block" initial={reduce ? false : { y: '110%' }} animate={{ y: '0%' }} transition={{ duration: 1.1, delay: 0.15 + i * 0.07, ease }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>
          <GoldRule className="mt-6 !justify-start" width="w-14" />
          <motion.p initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.75, ease }} className="mt-6 font-logo text-3xl text-cream sm:text-4xl">
            Pronto(a) para <em className="not-italic text-tangerine">comer bem.</em>
          </motion.p>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.95 }} className="mt-4 max-w-md text-cream/75">
            {astrud.offer.join(' · ')}. {astrud.motto.join(', ').toLowerCase().replace(/^./, (c) => c.toUpperCase())}.
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.1, ease }} className="mt-10 flex flex-wrap gap-3">
            <a href="#cardapio" className="group relative inline-flex h-12 items-center overflow-hidden rounded-full bg-tangerine px-7 text-sm font-semibold text-forest-deep transition hover:shadow-[0_14px_34px_-12px_rgba(247,141,31,0.9)]">
              <span className="relative z-10">Conheça nosso cardápio</span>
              <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
            <a href="#reservas" className="inline-flex h-12 items-center rounded-full border border-cream/35 px-7 text-sm font-semibold text-cream transition hover:border-tangerine hover:text-tangerine">
              Faça sua reserva
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
