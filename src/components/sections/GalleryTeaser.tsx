import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Picture } from '@/components/ui/Picture';
import { Reveal } from '@/components/ui/Reveal';
import { Container, SectionHeading } from '@/components/ui/Section';
import { gallery } from '@/data/gallery';

const pick = ['margherita-farinha', 'tomates', 'pizza-borda-tostada', 'azeite', 'queijo-derretendo'];

export function GalleryTeaser() {
  const items = pick.map((k) => gallery.find((g) => g.image === k)!).filter(Boolean);
  const layout = [
    'col-span-2 row-span-2',
    'col-span-1 row-span-1',
    'col-span-1 row-span-2 lg:row-span-1',
    'col-span-1 row-span-1',
    'col-span-2 row-span-1 lg:col-span-1',
  ];
  return (
    <section className="bg-ink py-24 sm:py-32 lg:py-40" aria-labelledby="gallery-teaser-title">
      <Container>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            numeral="IV"
            eyebrow="Galeria"
            title={
              <span id="gallery-teaser-title">
                Fogo, farinha <em className="text-flame-soft">e tempo</em>
              </span>
            }
          />
          <Reveal>
            <Link
              to="/galeria"
              className="group inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
            >
              Ver galeria completa
              <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid auto-rows-[9.5rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:mt-20 lg:auto-rows-[15rem] lg:grid-cols-4">
          {items.map((g, i) => (
            <Reveal key={g.image} delay={i * 0.06} className={layout[i]}>
              <Link to={`/galeria?foto=${g.image}`} className="group relative block h-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame" aria-label={`Ampliar: ${g.alt}`}>
                <Picture
                  src={g.image}
                  alt={g.alt}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-[1.07]"
                />
                <span aria-hidden className="absolute inset-0 bg-ink/0 transition duration-500 group-hover:bg-ink/25" />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
