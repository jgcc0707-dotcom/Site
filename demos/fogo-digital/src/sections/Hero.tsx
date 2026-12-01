import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { restaurant, whatsappUrl } from '../config/restaurant';
import { Magnetic } from '../components/Magnetic';
import { SplitText } from '../components/SplitText';
import { WhatsAppIcon } from '../components/icons';
import { img } from '../components/img';
import { useMotionOK } from '../hooks/useMotionOK';

const HeroScene = lazy(() => import('../components/HeroScene'));

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ok = useMotionOK();
  const [show3d, setShow3d] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', ok ? '30%' : '0%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', ok ? '-40%' : '0%']);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  // O 3D só carrega depois que a página ficou interativa (não atrasa o carregamento).
  useEffect(() => {
    if (!ok) return;
    const idle = (window as any).requestIdleCallback ?? ((cb: () => void) => setTimeout(cb, 600));
    idle(() => setShow3d(true));
  }, [ok]);

  return (
    <section id="topo" ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden pb-20 pt-40 sm:items-center sm:pb-0" aria-label="Início">
      {/* Foto integrada ao fundo, em duotone quente */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 -z-30">
        <img
          src={img('hero-chef-1800.webp')}
          srcSet={`${img('hero-chef-800.webp')} 800w, ${img('hero-chef-1800.webp')} 1800w`}
          sizes="100vw"
          alt="Chef cozinhando com chamas altas na frigideira"
          width={1800}
          height={1200}
          fetchPriority="high"
          className="h-full w-full object-cover object-[70%_center] opacity-60 [filter:saturate(1.3)_contrast(1.1)]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-20 bg-[linear-gradient(105deg,#07070A_20%,rgba(7,7,10,0.75)_50%,rgba(255,31,61,0.25)_100%)]" />
      <div aria-hidden className="absolute inset-0 -z-20 bg-gradient-to-t from-void via-transparent to-void/60" />
      {/* Luzes difusas em movimento */}
      <div aria-hidden className="absolute -left-40 top-10 -z-10 h-[38rem] w-[38rem] animate-drift rounded-full bg-fire/25 blur-[120px] motion-reduce:animate-none" />
      <div aria-hidden className="absolute -right-40 bottom-0 -z-10 h-[30rem] w-[30rem] animate-drift rounded-full bg-neon/20 blur-[120px] [animation-delay:-9s] motion-reduce:animate-none" />
      <div aria-hidden className="grid-lines absolute inset-0 -z-10 opacity-40" />

      {show3d && (
        <div className="absolute inset-0 -z-10">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </div>
      )}

      <motion.div style={{ y: textY, opacity: fade }} className="mx-auto w-full max-w-7xl px-5 sm:px-8">
        <p className="mb-6 inline-flex items-center gap-3 rounded-full border border-fire/40 bg-fire/10 px-4 py-1.5 font-mono text-[0.68rem] uppercase tracking-[0.3em] text-volt backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-volt" />
          <span className="hidden sm:inline">Restaurante ·</span> {restaurant.city} – {restaurant.state}
        </p>
        <h1 className="font-display text-[clamp(3.6rem,15vw,11.5rem)] uppercase leading-[0.86] tracking-tight">
          <SplitText text="Fome" className="block text-bone" delay={0.2} />
          <SplitText text="não" className="text-outline block" delay={0.4} />
          <SplitText text="espera." className="text-fire-gradient block drop-shadow-[0_0_40px_rgba(255,90,31,0.45)]" delay={0.55} />
        </h1>
        <motion.p
          initial={ok ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-6 max-w-md text-lg text-bone/80 sm:text-xl"
        >
          {restaurant.tagline}
        </motion.p>
        <motion.div
          initial={ok ? { opacity: 0, y: 20 } : false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8 }}
          className="mt-10 flex flex-col gap-4 sm:flex-row"
        >
          <Magnetic>
            <a
              href="#cardapio"
              className="group relative inline-flex h-14 w-full items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-fire via-ember to-neon px-9 font-bold uppercase tracking-wider text-void shadow-[0_0_40px_rgba(255,90,31,0.5)] transition hover:shadow-[0_0_60px_rgba(255,46,136,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt sm:w-auto"
            >
              <span className="relative z-10">Ver cardápio</span>
              <span aria-hidden className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            </a>
          </Magnetic>
          <Magnetic>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-full border border-bone/25 bg-white/5 px-8 font-semibold text-bone backdrop-blur transition hover:border-volt hover:text-volt focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt sm:w-auto"
            >
              <WhatsAppIcon className="h-5 w-5" /> Reservar pelo WhatsApp
            </a>
          </Magnetic>
        </motion.div>
      </motion.div>

      <a href="#sobre" aria-label="Rolar para a próxima seção" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-mono text-[0.6rem] uppercase tracking-[0.4em] text-bone/50 sm:flex">
        Role
        <ArrowDown className="h-4 w-4 animate-bounce text-fire" />
      </a>
    </section>
  );
}
