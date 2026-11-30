import { Seo } from '@/components/Seo';
import { CinematicBreak } from '@/components/sections/CinematicBreak';
import { PageHeader } from '@/components/sections/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Picture } from '@/components/ui/Picture';
import { Reveal } from '@/components/ui/Reveal';
import { Container, Eyebrow, Ornament } from '@/components/ui/Section';
import { breadcrumbSchema } from '@/lib/schema';

/**
 * Página editorial "A Casa".
 * O texto se limita aos diferenciais divulgados pela Tramonti (forno a lenha,
 * massa de longa fermentação e molho de tomate artesanal) — sem datas, histórias ou certificações não confirmadas.
 * Quando a casa fornecer sua história oficial, ela pode ser inserida na seção "Manifesto".
 */
const chapters = [
  {
    numeral: 'I',
    eyebrow: 'O fogo',
    title: 'Forno a lenha',
    paragraphs: [
      'Há pizzas que só existem com fogo de verdade. No forno a lenha, o calor vem da chama, da cúpula e do piso ao mesmo tempo — e envolve a massa por inteiro.',
      'O resultado é uma borda que cresce e ganha leveza, um fundo firme e aquelas marcas tostadas que dão caráter a cada pizza. Um sabor que o forno elétrico não reproduz.',
    ],
    image: 'hero-forno-a-lenha',
    alt: 'Pizza diante da boca do forno a lenha, com o fogo aceso ao fundo',
    detail: 'pizza-borda-tostada',
    detailAlt: 'Detalhe da borda tostada de uma pizza',
  },
  {
    numeral: 'II',
    eyebrow: 'O tempo',
    title: 'Massa de longa fermentação',
    paragraphs: [
      'Antes do fogo, existe a espera. A massa de longa fermentação descansa sem pressa, e é nesse tempo que ela desenvolve aroma, sabor e uma estrutura mais leve.',
      'Na boca, a diferença aparece: uma massa aerada por dentro, crocante por fora, que sustenta a cobertura sem pesar.',
    ],
    image: 'massa-bolas',
    alt: 'Bolas de massa em descanso sobre a bancada enfarinhada',
    detail: 'trigo-pao',
    detailAlt: 'Trigo e pão rústico',
  },
  {
    numeral: 'III',
    eyebrow: 'O sabor',
    title: 'Molho de tomate artesanal',
    paragraphs: [
      'Entre a massa e a cobertura existe o molho, e é ele que dá o tom de cada pizza. Na Tramonti, o molho de tomate é artesanal.',
      'É o tipo de detalhe que não aparece na foto, mas aparece no sabor: o tomate em primeiro plano, equilibrando o queijo e os ingredientes de cima.',
    ],
    image: 'tomates',
    alt: 'Tomates maduros e brilhantes em fundo escuro',
    detail: 'margherita-detalhe',
    detailAlt: 'Detalhe de pizza com molho de tomate e manjericão',
  },
];

export default function AboutPage() {
  return (
    <>
      <Seo
        title="A Casa"
        path="/a-casa"
        description="Forno a lenha, massa de longa fermentação e molho de tomate artesanal: os cuidados que definem as pizzas da Tramonti Pizza Delivery, em Presidente Prudente – SP."
        image="massa-bolas"
        jsonLd={breadcrumbSchema([
          { name: 'Início', path: '/' },
          { name: 'A Casa', path: '/a-casa' },
        ])}
      />
      <PageHeader
        crumb="A Casa"
        eyebrow="A Tramonti"
        title={
          <>
            Fogo, massa <em className="text-flame-soft">e molho.</em>
          </>
        }
        lead="Os três cuidados que guiam cada pizza que sai da nossa cozinha."
        image="pizza-folhas-escura"
        imageAlt="Pizza de massa fina com folhas verdes sobre fundo escuro"
      />

      {/* Manifesto */}
      <section className="bg-ink py-24 sm:py-32 lg:py-40" aria-label="Manifesto">
        <Container>
          <Reveal className="mx-auto max-w-4xl text-center">
            <Ornament />
            <p className="mt-10 text-balance font-display text-[1.75rem] font-normal leading-[1.25] text-cream sm:text-[2.6rem] sm:leading-[1.2]">
              Uma boa pizza não tem atalhos. Ela pede <em className="text-flame-soft">fogo de lenha</em>,{' '}
              <em className="text-flame-soft">massa que descansou o tempo certo</em> e{' '}
              <em className="text-flame-soft">molho artesanal</em>. É assim que a Tramonti faz.
            </p>
            <Ornament className="mt-10" />
          </Reveal>
        </Container>
      </section>

      {chapters.map((c, idx) => (
        <section key={c.title} className={idx % 2 ? 'bg-graphite py-24 sm:py-32 lg:py-40' : 'bg-ink py-24 sm:py-32 lg:pb-40 lg:pt-10'} aria-labelledby={`cap-${idx}`}>
          <Container>
            <div className={`grid items-center gap-14 lg:grid-cols-12 lg:gap-16 ${idx % 2 ? 'lg:[&>*:first-child]:order-2' : ''}`}>
              <Reveal className="relative lg:col-span-7">
                <Picture src={c.image} alt={c.alt} aspect="5/6" sizes="(min-width: 1024px) 55vw, 100vw" className="sm:aspect-[4/3] lg:aspect-[5/6]" />
                <div className={`absolute -bottom-10 hidden w-[38%] border-[10px] border-ink shadow-2xl shadow-black/50 sm:block ${idx % 2 ? '-left-6 border-graphite' : '-right-6'}`}>
                  <Picture src={c.detail} alt={c.detailAlt} aspect="1/1" sizes="25vw" />
                </div>
              </Reveal>
              <Reveal delay={0.12} className="lg:col-span-5">
                <span aria-hidden className="font-display text-[7rem] italic leading-none text-flame/25 sm:text-[9rem]">
                  {c.numeral}
                </span>
                <Eyebrow className="-mt-4">{c.eyebrow}</Eyebrow>
                <h2 id={`cap-${idx}`} className="mt-5 font-display text-[2.3rem] font-normal leading-[1.05] text-cream sm:text-5xl">
                  {c.title}
                </h2>
                <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-cream/70">
                  {c.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </Container>
        </section>
      ))}

      <CinematicBreak image="queijo-derretendo" alt="Fatia de pizza sendo puxada com queijo derretido" quote="Feita para ser dividida — ou não." />

      <section className="bg-cream py-24 text-center text-ink sm:py-32">
        <Container>
          <Reveal>
            <Eyebrow className="justify-center text-brand">Hora de pedir</Eyebrow>
            <h2 className="mx-auto mt-6 max-w-3xl text-balance font-display text-[2.2rem] font-normal leading-[1.06] sm:text-5xl">
              Agora que você conhece o processo, <em className="text-brand">prove o resultado.</em>
            </h2>
            <div className="mt-12 flex justify-center">
              <ButtonLink to="/cardapio" variant="green" size="lg" className="focus-visible:ring-offset-cream">
                Explorar cardápio
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
