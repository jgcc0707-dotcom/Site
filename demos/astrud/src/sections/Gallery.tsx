import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Reveal } from '../components/Brand';
import { galleryPhotos } from '../data/menu';

const asset = (f: string) => `${import.meta.env.BASE_URL}${f}`;
const spans = ['md:col-span-2 md:row-span-2', '', 'md:row-span-2', '', 'md:col-span-2', '', 'md:row-span-2', '', ''];

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const go = useCallback((d: number) => setOpen((i) => (i == null ? i : (i + d + galleryPhotos.length) % galleryPhotos.length)), []);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open == null) return;
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', key);
    return () => {
      document.removeEventListener('keydown', key);
      document.body.style.overflow = '';
      prev?.focus();
    };
  }, [open, go]);

  const photo = open != null ? galleryPhotos[open] : null;

  return (
    <section id="galeria" className="scroll-mt-16 bg-cream py-24 sm:py-32" aria-labelledby="gal-title">
      <div className="mx-auto max-w-7xl px-5 sm:px-10">
        <Reveal>
          <p className="text-[0.72rem] font-semibold uppercase tracking-[0.4em] text-tangerine-deep">Galeria</p>
          <h2 id="gal-title" className="mt-4 font-logo text-5xl text-forest sm:text-6xl">Momentos à mesa</h2>
          <p className="mt-3 text-sm text-forest/60">Fotos marcadas com @astrudpp são do Instagram oficial; as demais são ilustrativas.</p>
        </Reveal>
        <ul className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:gap-4 md:auto-rows-[13rem] md:grid-cols-4">
          {galleryPhotos.map((p, i) => (
            <motion.li
              key={p.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-5%' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.06 }}
              className={spans[i] ?? ''}
            >
              <button type="button" onClick={() => setOpen(i)} aria-label={`Ampliar: ${p.alt}`} className="group relative h-full w-full overflow-hidden rounded-xl">
                <img src={asset(p.src)} alt={p.alt} loading="lazy" className="h-full w-full object-cover transition duration-[1.2s] ease-out group-hover:scale-110" />
                <span aria-hidden className="absolute inset-0 bg-forest-night/0 transition duration-500 group-hover:bg-forest-night/25" />
                <span className={`absolute bottom-2 left-2 rounded-full px-2.5 py-0.5 text-[0.58rem] font-bold uppercase tracking-[0.14em] ${p.official ? 'bg-tangerine text-forest-deep' : 'bg-forest-night/65 text-cream/85'}`}>
                  {p.official ? '@astrudpp' : 'Ilustrativa'}
                </span>
              </button>
            </motion.li>
          ))}
        </ul>
      </div>

      <AnimatePresence>
        {photo && (
          <motion.div role="dialog" aria-modal="true" aria-label={photo.alt} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[80] flex items-center justify-center bg-forest-night/95 p-4" onClick={() => setOpen(null)}>
            <motion.img
              key={photo.src}
              src={asset(photo.src)}
              alt={photo.alt}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              onDragEnd={(_, info) => (info.offset.x < -60 ? go(1) : info.offset.x > 60 ? go(-1) : undefined)}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[80vh] max-w-full cursor-grab rounded-xl object-contain active:cursor-grabbing"
            />
            <p className="absolute bottom-6 inset-x-0 text-center text-sm text-cream/75">
              {open! + 1} / {galleryPhotos.length} — {photo.alt} {photo.official ? '· @astrudpp' : '· imagem ilustrativa'}
            </p>
            <button ref={closeRef} type="button" aria-label="Fechar" onClick={() => setOpen(null)} className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream hover:border-tangerine hover:text-tangerine">
              <X className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Anterior" onClick={(e) => (e.stopPropagation(), go(-1))} className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/25 text-cream hover:border-tangerine hover:text-tangerine">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" aria-label="Próxima" onClick={(e) => (e.stopPropagation(), go(1))} className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full border border-cream/25 text-cream hover:border-tangerine hover:text-tangerine">
              <ChevronRight className="h-5 w-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
