import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Bike, BookOpen, Menu as MenuIcon, ShoppingCart, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { brand, brl, img, openStatus, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Logo } from '../ui/Brand';

export const nav = [
  ['#inicio', 'Início'],
  ['#especialidades', 'Especialidades'],
  ['#monte', 'Monte seu pedido'],
  ['#cardapio', 'Cardápio'],
  ['#sobre', 'Sobre'],
  ['#contato', 'Contato'],
] as const;

const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;
const minPrice = Math.min(...pizzas.map((p) => p.price));

/** Faixa promocional do topo (no modelo era o anúncio do template; aqui, informação real). */
export function PromoBar() {
  const [status, setStatus] = useState(() => openStatus());
  useEffect(() => {
    const t = setInterval(() => setStatus(openStatus()), 60_000);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative overflow-hidden border-b border-noite-line bg-vinho-selo">
      {brand.notice && <p role="status" className="bg-ouro px-4 py-2 text-center text-sm font-semibold text-noite">{brand.notice}</p>}
      <div className="mx-auto flex h-12 max-w-[1200px] items-center justify-center gap-x-6 px-4">
        <p className="title truncate text-[clamp(0.78rem,1.6vw,1.2rem)]">
          Apenas delivery · <span className="text-ouro">{brand.schedule.label}</span>
          <span className="hidden sm:inline"> · {brand.schedule.closedLabel.toLowerCase()}</span>
        </p>
        <span className="hidden items-center gap-2 rounded-full bg-noite/40 px-3 py-1 text-xs font-semibold md:flex">
          <span className={`h-2 w-2 rounded-full ${status.open ? 'bg-[#3BC45E]' : 'bg-creme/40'}`} />
          {status.text}
        </span>
        <a href="#cardapio" className="hidden h-8 items-center rounded-md bg-ouro px-4 text-xs font-bold uppercase tracking-[0.06em] text-noite transition hover:bg-ouro-soft sm:inline-flex">
          Faça seu pedido
        </a>
      </div>
    </div>
  );
}

export function Header() {
  const { count, openCart } = useOrder();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#inicio');

  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    nav.forEach(([h]) => {
      const el = document.querySelector(h);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-noite-line bg-noite/95 backdrop-blur">
      <div className="mx-auto flex h-[4.75rem] max-w-[1200px] items-center justify-between gap-6 px-4">
        <a href="#inicio" aria-label="La Fratelli Pizza — início">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-7">
            {nav.map(([h, l]) => (
              <li key={h}>
                <a href={h} aria-current={active === h ? 'location' : undefined} className={`relative block py-2 font-display text-[0.8rem] font-medium uppercase tracking-[0.06em] transition ${active === h ? 'text-ouro' : 'text-creme hover:text-ouro'}`}>
                  {l}
                  {active === h && <motion.span layoutId="nav-underline" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-ouro" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-4">
          <button type="button" onClick={openCart} aria-label={`Abrir pedido, ${count} ${count === 1 ? 'item' : 'itens'}`} className="relative grid h-10 w-10 place-items-center rounded-full border border-creme/40 transition hover:border-ouro hover:text-ouro">
            <ShoppingCart className="h-[18px] w-[18px]" />
            <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-vinho px-1 text-[0.65rem] font-bold tabular-nums text-creme">{count}</span>
          </button>
          <a href="#cardapio" className="btn-red hidden sm:inline-flex">
            Peça agora <ArrowRight className="h-4 w-4" />
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid h-10 w-10 place-items-center lg:hidden">
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.ul id="menu-mobile" initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden border-t border-noite-line px-4 lg:hidden">
            {nav.map(([h, l]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="title block border-b border-noite-line py-4 text-xl">{l}</a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

type Slide = { kind: 'video' } | { kind: 'img'; src: string; alt: string };
const slides: Slide[] = [
  { kind: 'img', src: 'queijo-derretendo.webp', alt: 'Fatia de pizza com queijo derretendo (imagem ilustrativa)' },
  { kind: 'video' },
  { kind: 'img', src: 'pizza-pepperoni.webp', alt: 'Pizza inteira vista de cima (imagem ilustrativa)' },
  { kind: 'img', src: 'margherita-farinha.webp', alt: 'Pizza com tomate e manjericão (imagem ilustrativa)' },
];

/** Brasas subindo, como no fundo do modelo. */
const embers = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  size: 2 + (i % 3),
  dur: 6 + ((i * 7) % 6),
  delay: -((i * 1.3) % 8),
}));

export function Hero() {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const t = setTimeout(() => setI((n) => (n + 1) % slides.length), 6500);
    return () => clearTimeout(t);
  }, [i, paused, reduce]);

  const s = slides[i];
  const ease = [0.2, 0.8, 0.2, 1] as const;

  return (
    <section id="inicio" className="relative overflow-hidden bg-noite" aria-label="La Fratelli Pizza" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_40%,rgba(158,37,54,0.35),transparent_60%)]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-full">
        {embers.map((e, k) => (
          <span key={k} className="absolute bottom-0 animate-ember rounded-full bg-ouro shadow-[0_0_8px_2px_rgba(246,168,33,0.6)]" style={{ left: e.left, width: e.size, height: e.size, animationDuration: `${e.dur}s`, animationDelay: `${e.delay}s` }} />
        ))}
      </div>

      <div className="relative mx-auto grid max-w-[1200px] items-center gap-4 px-4 pb-12 pt-8 lg:min-h-[560px] lg:grid-cols-[0.9fr_1.1fr] lg:pb-10 lg:pt-4">
        <div className="relative z-10 order-2 lg:order-1">
          <motion.p initial={reduce ? false : { opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, ease }} className="font-brush text-[clamp(1.4rem,2.6vw,2rem)] text-ouro">
            {brand.slogan}
          </motion.p>
          <h1 className="title mt-1 leading-[0.92]">
            <motion.span initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7, ease }} className="block text-[clamp(4.2rem,10vw,7.4rem)] text-creme">
              Pizza
            </motion.span>
            <motion.span initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7, ease }} className="block text-[clamp(2.3rem,5.2vw,4rem)] text-vinho-vivo">
              Feita pra você!
            </motion.span>
            <span className="sr-only"> — La Fratelli Pizza, {brand.city}</span>
          </h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35, duration: 0.7 }} className="mt-5 max-w-[26rem] text-[1.05rem] leading-relaxed text-creme/85">
            {brand.intro}
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.7, ease }} className="mt-7 flex flex-wrap gap-3">
            <a href="#cardapio" className="btn-red">
              Peça agora <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#cardapio" className="btn-ghost">
              Ver cardápio <BookOpen className="h-4 w-4" />
            </a>
          </motion.div>
          <div className="mt-7 flex items-center gap-3">
            <Bike className="h-9 w-9 text-creme" strokeWidth={1.4} />
            <p className="font-display text-sm uppercase leading-tight">
              <span className="block font-semibold text-ouro">Apenas delivery</span>
              {brand.schedule.label} · {brand.schedule.closedLabel.toLowerCase()}
            </p>
          </div>
        </div>

        <div className="relative order-1 aspect-[4/3] w-full lg:order-2 lg:aspect-auto lg:h-[540px]">
          <AnimatePresence mode="sync">
            <motion.div key={i} className="fade-mask absolute inset-0" initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1, ease }}>
              {s.kind === 'video' ? (
                <video className="h-full w-full object-cover" src={asset('video/abertura.mp4')} poster={asset('video/abertura-poster.webp')} muted loop playsInline autoPlay={!reduce} preload="auto" aria-hidden />
              ) : (
                <img src={img(s.src)} alt={s.alt} className="h-full w-full object-cover" />
              )}
            </motion.div>
          </AnimatePresence>

          <motion.div initial={reduce ? false : { scale: 0, rotate: -20 }} animate={{ scale: 1, rotate: 0 }} transition={{ delay: 0.6, type: 'spring', stiffness: 180, damping: 14 }} className="absolute right-[2%] top-[8%] z-10 grid h-[6.6rem] w-[6.6rem] place-items-center rounded-full border-2 border-dashed border-creme/80 bg-noite/85 text-center sm:h-32 sm:w-32">
            <span className="font-display uppercase leading-none">
              <span className="block text-[0.7rem] font-semibold">A partir de</span>
              <span className="mt-1 block font-display text-[1.75rem] text-ouro sm:text-[2.15rem]">
                <span className="mr-0.5 align-top text-[0.45em]">R$</span>
                {brl(minPrice).replace(/^R\$\s*/, '')}
              </span>
              <span className="mt-0.5 block text-[0.7rem] font-semibold">por pizza</span>
            </span>
          </motion.div>

          <div className="absolute bottom-2 right-2 z-10 flex items-center gap-2" role="group" aria-label="Imagens do destaque">
            {slides.map((_, k) => (
              <button key={k} type="button" onClick={() => setI(k)} aria-label={`Mostrar imagem ${k + 1}`} aria-pressed={i === k} className="grid h-6 w-6 place-items-center">
                <span className={`block h-2 rounded-full transition-all ${i === k ? 'w-2 bg-creme' : 'w-2 bg-creme/35 hover:bg-creme/70'}`} />
              </button>
            ))}
          </div>
          <p className="absolute bottom-3 left-2 z-10 font-sans text-[0.6rem] uppercase tracking-[0.12em] text-creme/45">{s.kind === 'video' ? 'Vídeo ilustrativo' : 'Imagem ilustrativa'}</p>
        </div>
      </div>
    </section>
  );
}
