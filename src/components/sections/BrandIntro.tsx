import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Picture } from '@/components/ui/Picture';
import { Reveal } from '@/components/ui/Reveal';
import { Container, Eyebrow } from '@/components/ui/Section';

const pillars = [
  {
    numeral: 'I',
    title: 'Forno a lenha',
    text: 'O calor intenso e seco da lenha assa a pizza rapidamente: a borda cresce, ganha leveza e aquelas marcas tostadas que só o fogo de verdade consegue dar.',
    image: 'pizza-borda-tostada',
    alt: 'Pizza com bordas altas e marcas tostadas do forno a lenha',
  },
  {
    numeral: 'II',
    title: 'Massa de longa fermentação',
    text: 'A massa descansa com calma antes de ir ao forno. É o tempo que desenvolve sabor, aroma e uma textura leve — aerada por dentro, crocante por fora.',
    image: 'massa-bolas',
    alt: 'Bolas de massa descansando sobre a bancada enfarinhada',
  },
  {
    numeral: 'III',
    title: 'Molho de tomate artesanal',
    text: 'O molho é a base de sabor de cada pizza. Por isso ele é artesanal, feito com o mesmo cuidado que a massa e o fogo recebem.',
    image: 'tomates',
    alt: 'Tomates maduros e brilhantes, a base do molho artesanal',
  },
];

export function BrandIntro() {
  return (
    <section id="a-casa" className="relative scroll-mt-20 overflow-hidden bg-ink py-24 sm:py-32 lg:py-40" aria-labelledby="intro-title">
      <Container>
        <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-7">
            <Eyebrow numeral="I">A Casa</Eyebrow>
            <h2 id="intro-title" className="mt-6 text-balance font-display text-[2.15rem] font-normal leading-[1.06] text-cream sm:text-5xl lg:text-[3.7rem]">
              Três cuidados que <em className="text-flame-soft">mudam tudo</em> o que chega à sua mesa.
            </h2>
          </Reveal>
          <Reveal delay={0.15} className="lg:col-span-5 lg:pb-3">
            <p className="text-lg leading-relaxed text-cream/70">
              Na Tramonti, a pizza começa muito antes do pedido: no tempo dado à massa, no molho feito de forma artesanal e no fogo
              da lenha. Cuidados que se sentem na primeira mordida.
            </p>
            <Link
              to="/a-casa"
              className="group mt-8 inline-flex items-center gap-3 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame"
            >
              Conheça a Tramonti
              <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-lux group-hover:translate-x-1.5" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-20 grid gap-16 md:grid-cols-3 md:gap-6 lg:mt-28 lg:gap-10">
          {pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12} className={i === 1 ? 'md:mt-24' : undefined}>
              <article className="group">
                <div className="relative overflow-hidden">
                  <Picture
                    src={p.image}
                    alt={p.alt}
                    aspect="4/5"
                    sizes="(min-width: 768px) 32vw, 100vw"
                    imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-105"
                  />
                  <span aria-hidden className="absolute left-5 top-4 font-display text-[5rem] italic leading-none text-cream/90 drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)] lg:text-[6rem]">
                    {p.numeral}
                  </span>
                </div>
                <div className="mt-7">
                  <h3 className="font-display text-[1.7rem] font-normal leading-tight text-cream lg:text-[1.95rem]">{p.title}</h3>
                  <p className="mt-4 max-w-md leading-relaxed text-cream/65">{p.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
