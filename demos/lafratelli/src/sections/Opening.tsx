import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Menu as MenuIcon, ShoppingBag, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { brand } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Flag, Frame, Logo } from '../ui/Brand';
import { useViewport } from '../ui/useViewport';

const EASE = [0.2, 0.8, 0.2, 1] as const;
const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;

export const nav = [
  ['#a-casa', 'A casa'],
  ['#la-fratelli', 'A pizza'],
  ['#cardapio', 'Cardápio'],
  ['#dois-sabores', 'Dois sabores'],
  ['#contato', 'Contato'],
] as const;

export function Header() {
  const { count, openCart } = useOrder();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setSolid(y > window.innerHeight * 0.9));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${solid || open ? 'border-b border-paper/10 bg-vinho-ink/95 backdrop-blur-md' : 'border-b border-transparent'}`}>
      <div className="mx-auto grid h-[4.5rem] max-w-[90rem] grid-cols-[1fr_auto_1fr] items-center px-4 sm:px-8">
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-8">
            {nav.slice(0, 3).map(([h, l]) => (
              <li key={h}>
                <a href={h} className="label text-paper/75 transition hover:text-paper">{l}</a>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid h-11 w-11 place-items-center text-paper lg:hidden">
          {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
        <a href="#inicio" aria-label="La Fratelli Pizzaria Express — início">
          <Logo />
        </a>
        <div className="flex items-center justify-end gap-8">
          <ul className="hidden gap-8 lg:flex">
            {nav.slice(3).map(([h, l]) => (
              <li key={h}>
                <a href={h} className="label text-paper/75 transition hover:text-paper">{l}</a>
              </li>
            ))}
          </ul>
          <button type="button" onClick={openCart} aria-label={`Abrir pedido, ${count} ${count === 1 ? 'item' : 'itens'}`} className="label flex h-11 items-center gap-2.5 text-paper">
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
            <span className="hidden sm:inline">Pedido</span>
            <span className="grid h-6 min-w-6 place-items-center bg-paper px-1 text-[0.7rem] tabular-nums tracking-normal text-vinho">{count}</span>
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul id="menu-mobile" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.4, ease: EASE }} className="overflow-hidden px-5 lg:hidden">
            {nav.map(([h, l]) => (
              <li key={h} className="border-t border-paper/10">
                <a href={h} onClick={() => setOpen(false)} className="menu-title block py-4 text-3xl text-paper">{l}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

/**
 * Abertura: o vídeo ocupa a tela; ao rolar ele recua para dentro de uma
 * moldura de cardápio, enquanto o fundo vira o vinho da marca.
 */
export function VideoHero() {
  const { desk } = useViewport();
  return desk ? <DesktopHero /> : <MobileHero />;
}

/** Pausa o vídeo fora da tela (economia de bateria e CPU) e respeita "reduzir movimento". */
function useAutoPause(reduce: boolean | null) {
  const video = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (reduce) {
      v.pause();
      return;
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return video;
}

const videoProps = (reduce: boolean | null) => ({
  src: asset('video/abertura.mp4'),
  poster: asset('video/abertura-poster.webp'),
  muted: true,
  loop: true,
  playsInline: true,
  autoPlay: !reduce,
  preload: 'auto' as const,
  'aria-hidden': true,
});

/**
 * Celular: o vídeo é horizontal, então entra emoldurado como uma página
 * do cardápio (sem esticar), com a marca acima e o pedido abaixo.
 */
function MobileHero() {
  const reduce = useReducedMotion();
  const video = useAutoPause(reduce);
  return (
    <section id="inicio" className="flex min-h-svh flex-col items-center justify-center gap-8 bg-vinho px-5 pb-10 pt-24 text-center text-paper" aria-label="La Fratelli Pizzaria Express">
      <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }} className="flex flex-col items-center">
        <Flag className="h-2 w-14" />
        <h1 className="mt-5">
          <span className="sr-only">La Fratelli Pizzaria Express — pizzas artesanais em {brand.city}</span>
          <span aria-hidden className="menu-title block text-[clamp(2.6rem,13vw,4rem)]">La Fratelli</span>
          <span aria-hidden className="mt-1 block font-script text-[2.1rem] leading-none text-paper/95">{brand.tagline}</span>
        </h1>
      </motion.div>
      <motion.div initial={reduce ? false : { opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.2, duration: 1, ease: EASE }} className="w-full max-w-md">
        <Frame className="p-3" tone="text-paper/70">
          <div className="relative aspect-[3/2] overflow-hidden bg-ink">
            <video ref={video} {...videoProps(reduce)} className="h-full w-full object-cover" />
            <span className="absolute bottom-1.5 right-2 font-sans text-[0.55rem] uppercase tracking-[0.14em] text-paper/60">Vídeo ilustrativo</span>
          </div>
        </Frame>
      </motion.div>
      <motion.div initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.9 }} className="flex w-full max-w-md flex-col gap-3">
        <p className="label mb-2 text-paper/75">Massa de longa fermentação</p>
        <a href="#cardapio" className="btn-paper w-full">Faça seu pedido</a>
        <a href="#la-fratelli" className="btn-line w-full">Conheça a pizza da casa</a>
      </motion.div>
    </section>
  );
}

function DesktopHero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const video = useAutoPause(reduce);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const inset = useTransform(p, [0, 0.55], reduce ? ['0%', '0%'] : ['0%', '11%']);
  const clip = useTransform(inset, (v) => `inset(${v} calc(${v} * 0.75) ${v} calc(${v} * 0.75))`);
  const scale = useTransform(p, [0, 0.55], [reduce ? 1 : 1.12, 1]);
  const veil = useTransform(p, [0, 0.5], [0.55, 0.25]);
  const introY = useTransform(p, [0, 0.35], ['0%', reduce ? '0%' : '-30%']);
  const introO = useTransform(p, [0, 0.28], [1, 0]);
  const frameO = useTransform(p, [0.35, 0.55], [0, 1]);
  const outroO = useTransform(p, [0.55, 0.75], [0, 1]);
  const outroY = useTransform(p, [0.55, 0.75], [24, 0]);

  return (
    <section id="inicio" ref={ref} className="relative h-[230svh] bg-vinho" aria-label="La Fratelli Pizzaria Express">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ clipPath: clip }} className="absolute inset-0 bg-ink">
          <motion.video ref={video} style={{ scale }} className="h-full w-full object-cover" {...videoProps(reduce)} />
          <motion.div aria-hidden style={{ opacity: veil }} className="absolute inset-0 bg-ink" />
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(20,11,12,0.75))]" />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/80 to-transparent" />
        </motion.div>

        {/* moldura que aparece quando o vídeo recua */}
        <motion.div aria-hidden style={{ opacity: frameO }} className="pointer-events-none absolute inset-[calc(11%-14px)_calc(8.25%-14px)] border border-paper/35" />

        {/* abertura */}
        <motion.div style={{ y: introY, opacity: introO }} className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-paper">
          <motion.div initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.9, ease: EASE }}>
            <Flag className="h-2 w-16 sm:h-2.5 sm:w-20" />
          </motion.div>
          <h1 className="mt-6">
            <span className="sr-only">La Fratelli Pizzaria Express — pizzas artesanais em {brand.city}</span>
            <span aria-hidden className="block overflow-hidden">
              <motion.span className="menu-title block text-[clamp(3.6rem,11vw,11rem)] tracking-[0.02em]" initial={reduce ? false : { y: '105%' }} animate={{ y: 0 }} transition={{ delay: 0.15, duration: 1.1, ease: EASE }}>
                La Fratelli
              </motion.span>
            </span>
            <motion.span aria-hidden className="mt-1 block font-script text-[clamp(2rem,5vw,4.2rem)] leading-none text-paper/95" initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.9, ease: EASE }}>
              {brand.tagline}
            </motion.span>
          </h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.9 }} className="label mt-8 text-paper/80">
            Massa de longa fermentação · {brand.city}
          </motion.p>
        </motion.div>

        {/* depois que o vídeo vira quadro */}
        <motion.div style={{ opacity: outroO, y: outroY }} className="absolute inset-x-0 bottom-[calc(11%+1.5rem)] flex flex-col items-center gap-5 px-6 text-center text-paper sm:bottom-[calc(11%+2.5rem)]">
          <p className="menu-title text-[clamp(1.9rem,4.6vw,3.6rem)]">Feita com tempo.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <a href="#cardapio" className="btn-paper">Faça seu pedido</a>
            <a href="#la-fratelli" className="btn-line">Conheça a pizza da casa</a>
          </div>
        </motion.div>

        <motion.a href="#a-casa" style={{ opacity: introO }} className="label absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-paper/70">
          Role
          <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.5} />
        </motion.a>
        <p className="absolute bottom-3 right-4 font-sans text-[0.6rem] uppercase tracking-[0.14em] text-paper/45">Vídeo ilustrativo</p>
      </div>
    </section>
  );
}
