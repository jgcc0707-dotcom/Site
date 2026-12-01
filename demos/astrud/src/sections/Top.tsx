import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion';
import { MapPin, Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { astrud, telLink } from '../config/astrud';
import { AstrudLogo, GoldRule, Logo } from '../components/Brand';

const nav = [
  ['#happy-wine', 'Happy Wine'],
  ['#a-la-carte', 'À la carte'],
  ['#celebration', 'Eventos'],
  ['#espaco', 'Seu niver aqui'],
  ['#tpm', 'TPM'],
  ['#local', 'Onde estamos'],
] as const;

const img = (f: string) => `${import.meta.env.BASE_URL}ig/${f}`;

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-500 ${solid || open ? 'border-tangerine/20 bg-forest-deep/95 backdrop-blur' : 'border-transparent bg-forest-deep/60 backdrop-blur-sm'}`}>
      <nav aria-label="Principal" className="mx-auto flex h-[4.25rem] max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" aria-label="Astrud — início" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tangerine">
          <Logo />
        </a>
        <ul className="hidden items-center gap-6 lg:flex">
          {nav.map(([h, l]) => (
            <li key={h}>
              <a href={h} className="group relative text-[0.92rem] font-medium text-cream/85 transition hover:text-tangerine">
                {l}
                <span className="absolute -bottom-1 left-1/2 h-px w-0 -translate-x-1/2 bg-tangerine transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={telLink} className="hidden items-center gap-2 rounded-full bg-tangerine px-5 py-2.5 text-sm font-semibold text-forest-deep transition hover:bg-tangerine-soft sm:inline-flex">
            <Phone className="h-4 w-4" /> Fale com a gente
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="menu-movel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-t border-tangerine/20 bg-forest-deep px-6 lg:hidden"
          >
            {nav.map(([h, l]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="block border-b border-cream/10 py-4 font-logo text-3xl text-cream">
                  {l}
                </a>
              </li>
            ))}
            <li className="py-5">
              <a href={telLink} className="flex items-center justify-center gap-2 rounded-full bg-tangerine py-3.5 font-semibold text-forest-deep">
                <Phone className="h-4 w-4" /> {astrud.phone.display}
              </a>
            </li>
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 700], [0, reduce ? 0 : -70]);
  // composição de fotos reage ao mouse/dedo
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 16 });
  const sy = useSpring(py, { stiffness: 90, damping: 16 });
  const rotY = useTransform(sx, [-1, 1], [-10, 10]);
  const rotX = useTransform(sy, [-1, 1], [8, -8]);
  const shiftA = useTransform(sx, (v) => v * -18);
  const shiftB = useTransform(sx, (v) => v * 24);

  return (
    <section
      id="inicio"
      className="relative isolate overflow-hidden bg-forest-deep pb-20 pt-32 text-cream sm:pb-28 sm:pt-40"
      aria-label="Astrud"
      onPointerMove={(e) => {
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        px.set(((e.clientX - r.left) / r.width) * 2 - 1);
        py.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
    >
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(247,141,31,0.22),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(36,92,68,0.8),transparent_60%)]" />
      {/* moldura dourada fina, como nos posts */}
      <div aria-hidden className="pointer-events-none absolute inset-4 -z-10 border border-gold/30 sm:inset-6" />

      <motion.div style={{ y: lift }} className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-xs font-semibold uppercase tracking-[0.35em] text-tangerine"
          >
            {astrud.kind} · {astrud.city}
          </motion.p>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease: [0.2, 0.8, 0.2, 1] }}
            className="mt-6 font-logo text-[clamp(3rem,9vw,6.2rem)] leading-[0.98] text-cream"
          >
            Pronto(a) para <span className="text-tangerine">comer bem!</span>
          </motion.h1>
          <GoldRule className="mt-8 !justify-start" width="w-16" />
          <motion.ul
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-7 flex flex-wrap gap-2"
          >
            {astrud.offer.map((o) => (
              <li key={o} className="rounded-full border border-tangerine/40 bg-tangerine/10 px-4 py-2 text-sm font-medium text-cream">
                {o}
              </li>
            ))}
          </motion.ul>
          <p className="mt-6 flex items-start gap-2 text-cream/75">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" />
            {astrud.address} · {astrud.city} – {astrud.state}
          </p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <a href="#happy-wine" className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-tangerine px-8 font-semibold text-forest-deep shadow-[0_14px_34px_-12px_rgba(247,141,31,0.9)] transition hover:-translate-y-0.5 hover:bg-tangerine-soft">
              Conheça o Happy Wine
            </a>
            <a href={telLink} className="inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full border border-cream/30 px-8 font-semibold text-cream transition hover:border-tangerine hover:text-tangerine">
              <Phone className="h-4 w-4" /> {astrud.phone.display}
            </a>
          </motion.div>
        </div>

        {/* Logo + fotos do Instagram, com profundidade */}
        <div className="relative mx-auto h-[22rem] w-full max-w-md [perspective:1200px] sm:h-[28rem]">
          <motion.div style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }} className="relative h-full w-full">
            <div className="absolute inset-0 grid place-items-center" style={{ transform: 'translateZ(40px)' }}>
              <motion.div
                initial={reduce ? false : { scale: 0.6, opacity: 0, rotate: -30 }}
                animate={{ scale: 1, opacity: 1, rotate: 0 }}
                transition={{ duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
                className="w-[62%] drop-shadow-[0_30px_50px_rgba(0,0,0,0.5)]"
              >
                <AstrudLogo className="h-auto w-full" />
              </motion.div>
            </div>
            <motion.figure
              style={{ x: shiftA }}
              initial={reduce ? false : { opacity: 0, x: -40, rotate: -14 }}
              animate={{ opacity: 1, rotate: -8 }}
              transition={{ delay: 0.5, duration: 0.9 }}
              className="absolute -left-2 bottom-0 w-[42%] overflow-hidden rounded-xl border-4 border-cream shadow-2xl sm:-left-6"
            >
              <img src={img('pintura-e-vinho.webp')} alt="Evento de pintura com vinho no Astrud" width={356} height={382} className="h-auto w-full" />
            </motion.figure>
            <motion.figure
              style={{ x: shiftB }}
              initial={reduce ? false : { opacity: 0, x: 40 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.9 }}
              className="absolute -right-1 top-2 w-[34%] overflow-hidden rounded-full border-4 border-tangerine shadow-2xl sm:-right-4"
            >
              <img src={img('seu-niver-aqui.webp')} alt="Mesa posta para aniversário no salão do Astrud" width={220} height={220} className="h-auto w-full" />
            </motion.figure>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
