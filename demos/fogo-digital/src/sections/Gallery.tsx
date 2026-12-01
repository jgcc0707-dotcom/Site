import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { FireTitle, Hud } from '../components/Hud';
import { Tilt } from '../components/Tilt';
import { img } from '../components/img';
import { gallery } from '../data/menu';
import { useMotionOK } from '../hooks/useMotionOK';

function Lightbox({ index, onClose, onIndex }: { index: number | null; onClose: () => void; onIndex: (i: number) => void }) {
  const go = useCallback((d: number) => index != null && onIndex((index + d + gallery.length) % gallery.length), [index, onIndex]);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (index == null) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [index, onClose, go]);

  return (
    <AnimatePresence>
      {index != null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={gallery[index].alt}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-void/95 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.img
            key={index}
            src={img(gallery[index].image)}
            alt={gallery[index].alt}
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 0.4 }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => (info.offset.x < -60 ? go(1) : info.offset.x > 60 ? go(-1) : undefined)}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[80vh] max-w-full cursor-grab rounded-2xl object-contain shadow-[0_0_80px_rgba(255,90,31,0.35)] active:cursor-grabbing"
          />
          <p className="absolute bottom-6 left-0 right-0 text-center text-sm text-bone/70">
            {index + 1} / {gallery.length} — {gallery[index].alt}
          </p>
          <button ref={closeRef} type="button" aria-label="Fechar" onClick={onClose} className="absolute right-5 top-5 grid h-12 w-12 place-items-center rounded-full border border-white/20 text-bone hover:border-fire hover:text-fire">
            <X className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Anterior" onClick={(e) => (e.stopPropagation(), go(-1))} className="absolute left-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-bone hover:border-fire hover:text-fire">
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button type="button" aria-label="Próxima" onClick={(e) => (e.stopPropagation(), go(1))} className="absolute right-4 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full border border-white/20 text-bone hover:border-fire hover:text-fire">
            <ChevronRight className="h-5 w-5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Card({ i, onOpen, tall }: { i: number; onOpen: (i: number) => void; tall: boolean }) {
  return (
    <Tilt className={`shrink-0 ${tall ? 'h-[26rem] w-[19rem] sm:h-[32rem] sm:w-[24rem]' : 'h-[20rem] w-[17rem] sm:h-[24rem] sm:w-[22rem]'}`}>
      <button type="button" onClick={() => onOpen(i)} aria-label={`Ampliar: ${gallery[i].alt}`} className="group relative block h-full w-full overflow-hidden rounded-3xl ring-1 ring-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt">
        <img src={img(gallery[i].image)} alt={gallery[i].alt} loading="lazy" draggable={false} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-void/80 via-transparent to-transparent opacity-80" />
        <span className="absolute bottom-4 left-4 font-mono text-xs uppercase tracking-[0.25em] text-bone/85">{String(i + 1).padStart(2, '0')}</span>
      </button>
    </Tilt>
  );
}

/** Desktop: a rolagem vertical move a galeria na horizontal. */
function HorizontalGallery({ heading, onOpen }: { heading: ReactNode; onOpen: (i: number) => void }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  useEffect(() => {
    const sync = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 64));
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  return (
    <section id="galeria" ref={section} className="relative" style={{ height: `${Math.max(200, 100 + distance / 8)}vh` }} aria-label="Galeria">
      <div className="sticky top-0 flex h-screen flex-col justify-center gap-10 overflow-hidden pt-16">
        {heading}
        <motion.div ref={track} style={{ x }} className="flex items-center gap-6 pl-8 pr-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {gallery.map((_, i) => (
            <Card key={i} i={i} onOpen={onOpen} tall={i % 2 === 0} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/** Celular: carrossel arrastável com inércia. */
function DragGallery({ heading, onOpen, ok }: { heading: ReactNode; onOpen: (i: number) => void; ok: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  useEffect(() => {
    const sync = () => track.current && setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth + 20));
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);
  return (
    <section id="galeria" className="scroll-mt-24 overflow-hidden py-24" aria-label="Galeria">
      {heading}
      <div className="mt-10 pl-5">
        <motion.div
          ref={track}
          drag={ok ? 'x' : false}
          dragConstraints={{ left: -distance, right: 0 }}
          dragTransition={{ power: 0.35, timeConstant: 300 }}
          className={`flex gap-4 ${ok ? 'cursor-grab active:cursor-grabbing' : 'no-scrollbar overflow-x-auto pr-5'}`}
        >
          {gallery.map((_, i) => (
            <Card key={i} i={i} onOpen={onOpen} tall={i % 2 === 0} />
          ))}
        </motion.div>
        {ok && <p className="mt-4 font-mono text-[0.65rem] uppercase tracking-[0.3em] text-bone/60">← Arraste para ver mais →</p>}
      </div>
    </section>
  );
}

export function Gallery() {
  const ok = useMotionOK();
  const [open, setOpen] = useState<number | null>(null);
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const sync = () => setDesktop(window.innerWidth >= 768);
    sync();
    window.addEventListener('resize', sync);
    return () => window.removeEventListener('resize', sync);
  }, []);

  const heading = (
    <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
      <Hud n={3} label="Galeria" />
      <FireTitle className="mt-5 text-[clamp(2.6rem,8vw,6.5rem)]">
        Olhe de perto. <span className="text-fire-gradient">Agora tente resistir.</span>
      </FireTitle>
    </div>
  );

  return (
    <>
      {desktop && ok ? <HorizontalGallery heading={heading} onOpen={setOpen} /> : <DragGallery heading={heading} onOpen={setOpen} ok={ok} />}
      <Lightbox index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </>
  );
}
