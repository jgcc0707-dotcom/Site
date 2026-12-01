import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { img } from '../data/lafratelli';

/** Galeria provisória (banco de imagens) — trocar pelas fotos oficiais. */
const photos = [
  { f: 'hero-forno-a-lenha.webp', alt: 'Pizza diante do forno', span: 'md:col-span-2 md:row-span-2' },
  { f: 'massa-bolas.webp', alt: 'Massa descansando', span: 'md:row-span-2' },
  { f: 'tomates.webp', alt: 'Tomates', span: '' },
  { f: 'azeite.webp', alt: 'Azeite e azeitonas', span: '' },
  { f: 'pizza-folhas-burrata.webp', alt: 'Pizza com folhas', span: 'md:row-span-2' },
  { f: 'trigo-pao.webp', alt: 'Trigo', span: 'md:col-span-2' },
];

export function Gallery() {
  const [i, setI] = useState<number | null>(null);
  const go = useCallback((d: number) => setI((x) => (x == null ? x : (x + d + photos.length) % photos.length)), []);
  useEffect(() => {
    if (i == null) return;
    document.body.style.overflow = 'hidden';
    const k = (e: KeyboardEvent) => (e.key === 'Escape' ? setI(null) : e.key === 'ArrowRight' ? go(1) : e.key === 'ArrowLeft' ? go(-1) : null);
    document.addEventListener('keydown', k);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', k);
    };
  }, [i, go]);
  return (
    <section id="galeria" className="scroll-mt-16 bg-noir px-5 py-28 text-cream sm:px-8" aria-labelledby="gal-t">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="gal-t" className="font-serif text-[clamp(2.6rem,6vw,5rem)] leading-none">Galeria</h2>
          <p className="text-xs uppercase tracking-[0.16em] text-cream/50">Imagens ilustrativas</p>
        </div>
        <ul className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 md:auto-rows-[15rem] md:grid-cols-4">
          {photos.map((p, k) => (
            <motion.li key={p.f} className={p.span} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.06, duration: 0.7 }}>
              <button type="button" onClick={() => setI(k)} aria-label={`Ampliar: ${p.alt}`} className="group h-full w-full overflow-hidden">
                <img src={img(p.f)} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] group-hover:scale-105" />
              </button>
            </motion.li>
          ))}
        </ul>
      </div>
      <AnimatePresence>
        {i != null && (
          <motion.div role="dialog" aria-modal="true" aria-label={photos[i].alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setI(null)} className="fixed inset-0 z-[90] flex items-center justify-center bg-noir/95 p-4">
            <motion.img key={i} src={img(photos[i].f)} alt={photos[i].alt} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, d) => (d.offset.x < -60 ? go(1) : d.offset.x > 60 ? go(-1) : null)} onClick={(e) => e.stopPropagation()} className="max-h-[82vh] max-w-full object-contain" />
            <p className="absolute bottom-6 text-sm text-cream/70">{i + 1} / {photos.length} · {photos[i].alt} (ilustrativa)</p>
            <button type="button" aria-label="Fechar" onClick={() => setI(null)} className="absolute right-4 top-4 grid h-11 w-11 place-items-center text-cream"><X /></button>
            <button type="button" aria-label="Anterior" onClick={(e) => (e.stopPropagation(), go(-1))} className="absolute left-3 grid h-11 w-11 place-items-center text-cream"><ChevronLeft /></button>
            <button type="button" aria-label="Próxima" onClick={(e) => (e.stopPropagation(), go(1))} className="absolute right-3 grid h-11 w-11 place-items-center text-cream"><ChevronRight /></button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
