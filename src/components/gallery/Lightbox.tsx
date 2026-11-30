import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect } from 'react';
import { Dialog } from '@/components/ui/Dialog';
import { Picture } from '@/components/ui/Picture';
import type { GalleryItem } from '@/data/gallery';

export function Lightbox({
  items,
  index,
  onClose,
  onIndex,
}: {
  items: GalleryItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const item = index != null ? items[index] : null;
  const go = (delta: number) => index != null && onIndex((index + delta + items.length) % items.length);

  useEffect(() => {
    if (index == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  });

  const navBtn =
    'grid h-12 w-12 place-items-center rounded-full border border-cream/20 bg-ink/60 text-cream backdrop-blur transition hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame active:scale-95';

  return (
    <Dialog open={index != null} onClose={onClose} title={item?.alt ?? 'Imagem da galeria'} variant="fullscreen">
      {item && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between px-5 py-4 sm:px-8">
            <p className="text-xs uppercase tracking-[0.24em] text-cream/65 tabular-nums" aria-live="polite">
              {index! + 1} / {items.length}
            </p>
            <button type="button" onClick={onClose} className={navBtn} aria-label="Fechar galeria">
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-24">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={item.image}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -60) go(1);
                  else if (info.offset.x > 60) go(-1);
                }}
                className="flex h-full max-h-full w-full max-w-6xl cursor-grab touch-pan-y flex-col items-center justify-center active:cursor-grabbing"
              >
                <Picture
                  src={item.image}
                  alt={item.alt}
                  sizes="100vw"
                  priority
                  className="max-h-[calc(100dvh-11rem)] w-auto max-w-full bg-transparent"
                  imgClassName="!relative !h-auto max-h-[calc(100dvh-11rem)] !w-auto max-w-full object-contain pointer-events-none"
                />
                <figcaption className="mt-4 max-w-xl px-2 text-center text-sm text-cream/70">
                  {item.alt}
                  {item.illustrative && <span className="ml-2 text-xs text-cream/60">· Imagem ilustrativa</span>}
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <button type="button" onClick={() => go(-1)} className={`${navBtn} absolute left-6 top-1/2 hidden -translate-y-1/2 sm:grid`} aria-label="Imagem anterior">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} className={`${navBtn} absolute right-6 top-1/2 hidden -translate-y-1/2 sm:grid`} aria-label="Próxima imagem">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <div className="flex justify-center gap-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4 sm:hidden">
            <button type="button" onClick={() => go(-1)} className={navBtn} aria-label="Imagem anterior">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} className={navBtn} aria-label="Próxima imagem">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </Dialog>
  );
}
