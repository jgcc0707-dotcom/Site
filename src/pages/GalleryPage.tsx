import { motion, AnimatePresence } from 'framer-motion';
import { Expand } from 'lucide-react';
import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Seo } from '@/components/Seo';
import { Lightbox } from '@/components/gallery/Lightbox';
import { PageHeader } from '@/components/sections/PageHeader';
import { Picture } from '@/components/ui/Picture';
import { Container } from '@/components/ui/Section';
import { gallery, galleryCategories, type GalleryCategory } from '@/data/gallery';
import { cn } from '@/lib/format';
import { breadcrumbSchema } from '@/lib/schema';

export default function GalleryPage() {
  const [params, setParams] = useSearchParams();
  const filter = (params.get('tema') as GalleryCategory | null) ?? 'todas';
  const photo = params.get('foto');

  const items = useMemo(() => (filter === 'todas' ? gallery : gallery.filter((g) => g.category === filter)), [filter]);
  const openIndex = photo ? items.findIndex((g) => g.image === photo) : -1;

  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <>
      <Seo
        title="Galeria"
        path="/galeria"
        description="Galeria da Tramonti Pizza Delivery: pizzas, ingredientes, forno a lenha, preparação e ambiente."
        image="pizza-folhas-burrata"
        jsonLd={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'Galeria', path: '/galeria' },
        ])}
      />
      <PageHeader
        compact
        crumb="Galeria"
        eyebrow="Galeria editorial"
        title={
          <>
            Do forno, <em className="text-flame-soft">em imagens</em>
          </>
        }
        image="pizza-fatiada-tabua"
        imageAlt="Pizza fatiada sobre tábua de madeira"
      />

      <section className="bg-ink pb-28 pt-12 sm:pt-16" aria-label="Fotografias">
        <Container>
          <div role="group" aria-label="Filtrar galeria" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
            {galleryCategories.map((c) => {
              const active = filter === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ tema: c.id === 'todas' ? null : c.id, foto: null })}
                  className={cn(
                    'h-10 shrink-0 border px-4 text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition duration-300 ease-lux focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame',
                    active ? 'border-flame bg-flame text-ink' : 'border-cream/15 text-cream/70 hover:border-cream/40 hover:text-cream',
                  )}
                >
                  {c.label}
                </button>
              );
            })}
          </div>

          <motion.ul layout className="mt-10 columns-1 gap-4 min-[480px]:columns-2 lg:columns-3 lg:gap-6">
            <AnimatePresence initial={false}>
              {items.map((g, i) => (
                <motion.li
                  key={g.image}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: Math.min(i, 8) * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-4 break-inside-avoid lg:mb-6"
                >
                  <button
                    type="button"
                    onClick={() => update({ foto: g.image })}
                    className="group relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-2 focus-visible:ring-offset-ink"
                    aria-label={`Ampliar: ${g.alt}`}
                  >
                    <Picture
                      src={g.image}
                      alt={g.alt}
                      sizes="(min-width: 1024px) 33vw, (min-width: 480px) 50vw, 100vw"
                      imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.05]"
                    />
                    <span aria-hidden className="absolute inset-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink/85 via-ink/0 to-transparent p-5 opacity-0 transition duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-flame">
                        {galleryCategories.find((c) => c.id === g.category)?.label}
                      </span>
                      <Expand className="h-4 w-4 text-cream" />
                    </span>
                  </button>
                </motion.li>
              ))}
            </AnimatePresence>
          </motion.ul>

          <p className="mt-10 text-center text-xs text-cream/60">
            Imagens ilustrativas. As fotografias oficiais da Tramonti podem substituí-las a qualquer momento.
          </p>
        </Container>
      </section>

      <Lightbox
        items={items}
        index={openIndex >= 0 ? openIndex : null}
        onClose={() => update({ foto: null })}
        onIndex={(i) => update({ foto: items[i].image })}
      />
    </>
  );
}
