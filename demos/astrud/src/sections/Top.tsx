import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { astrud, telLink } from '../config/astrud';
import { GoldRule, HarlequinBand, Logo, harlequinBg } from '../components/Brand';

const nav = [
  ['#happy-wine', 'Happy Wine'],
  ['#a-la-carte', 'À la carte'],
  ['#celebration', 'Celebration'],
  ['#espaco', 'Nosso espaço'],
  ['#tpm', 'TPM'],
  ['#contato', 'Contato'],
] as const;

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
    <header className={`fixed inset-x-0 top-0 z-50 bg-cream/95 backdrop-blur transition-shadow duration-500 ${solid || open ? 'shadow-[0_10px_30px_-18px_rgba(15,36,87,0.5)]' : ''}`}>
      <HarlequinBand count={48} className="h-2 w-full" animated={false} />
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" aria-label="Astrud — início" className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
          <Logo className="text-3xl" />
        </a>
        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map(([h, l]) => (
            <li key={h}>
              <a href={h} className="group relative font-serif text-[1.05rem] font-semibold text-navy transition hover:text-crimson">
                {l}
                <span className="absolute -bottom-1 left-1/2 h-0.5 w-0 -translate-x-1/2 bg-crimson transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a href={telLink} className="hidden items-center gap-2 rounded-full bg-crimson px-5 py-2.5 text-sm font-semibold text-cream shadow-[0_8px_20px_-8px_rgba(226,40,62,0.8)] transition hover:bg-crimson-deep sm:inline-flex">
            <Phone className="h-4 w-4" /> Fale com a gente
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-movel"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            className="grid h-11 w-11 place-items-center rounded-full border border-navy/20 text-navy lg:hidden"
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
            className="overflow-hidden border-t border-gold/30 bg-cream px-6 lg:hidden"
          >
            {nav.map(([h, l]) => (
              <li key={h}>
                <a href={h} onClick={() => setOpen(false)} className="block border-b border-navy/10 py-4 font-serif text-2xl font-semibold text-navy">
                  {l}
                </a>
              </li>
            ))}
            <li className="py-5">
              <a href={telLink} className="flex items-center justify-center gap-2 rounded-full bg-crimson py-3.5 font-semibold text-cream">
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
  const drift = useTransform(scrollY, [0, 800], [0, reduce ? 0 : 120]);
  const lift = useTransform(scrollY, [0, 800], [0, reduce ? 0 : -60]);

  return (
    <section id="inicio" className="relative isolate overflow-hidden bg-cream pb-20 pt-32 sm:pb-28 sm:pt-36" aria-label="Astrud">
      {/* moldura arlequim, como nos cartões do cardápio */}
      <motion.div aria-hidden style={{ y: drift, backgroundImage: harlequinBg, backgroundSize: '240px auto' }} className="absolute inset-0 -z-10" />
      <motion.div style={{ y: lift }} className="relative mx-auto max-w-4xl px-4 sm:px-8">
        <div className="rounded-sm bg-gradient-to-br from-gold-soft via-gold to-gold-soft p-[3px] shadow-[0_40px_80px_-30px_rgba(15,36,87,0.55)]">
          <div className="border border-gold/60 bg-cream px-6 py-14 text-center sm:px-14 sm:py-20">
            <motion.h1
              initial={reduce ? false : { opacity: 0, letterSpacing: '0.4em' }}
              animate={{ opacity: 1, letterSpacing: '0.04em' }}
              transition={{ duration: 1.4, ease: [0.2, 0.8, 0.2, 1] }}
              className="font-logo text-[clamp(3.6rem,15vw,8.5rem)] leading-none text-navy"
            >
              ASTRUD
            </motion.h1>
            <GoldRule className="mt-6" />
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-6 font-serif text-sm font-semibold uppercase tracking-[0.35em] text-navy sm:text-base"
            >
              {astrud.signature}
            </motion.p>
            <ul className="mt-8 space-y-1">
              {astrud.motto.map((m, i) => (
                <motion.li
                  key={m}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.85 + i * 0.15, duration: 0.7 }}
                  className={`font-serif text-2xl italic sm:text-3xl ${i === 2 ? 'text-crimson' : 'text-navy/85'}`}
                >
                  {m}
                </motion.li>
              ))}
            </ul>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.8 }}
              className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
            >
              <a href="#happy-wine" className="inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-navy px-7 text-sm font-semibold uppercase tracking-[0.08em] text-cream sm:px-9 sm:text-base sm:tracking-[0.12em] shadow-[0_12px_28px_-10px_rgba(22,51,122,0.8)] transition hover:-translate-y-0.5 hover:bg-navy-deep">
                Conheça o Happy Wine
              </a>
              <a href={telLink} className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-crimson px-8 font-semibold text-crimson transition hover:bg-crimson hover:text-cream">
                <Phone className="h-4 w-4" /> {astrud.phone.display}
              </a>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
