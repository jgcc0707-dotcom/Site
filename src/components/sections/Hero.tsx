import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import manifest from '@/data/images.generated.json';

/** Fotos de fundo escurecidas: em telas pequenas, a versão de 960px já é nítida o bastante. */
const BG_SIZES = '(max-width: 767px) 320px, 100vw';
import { ButtonAnchor, ButtonLink } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/icons';
import { Picture } from '@/components/ui/Picture';
import { Emblem, Tricolor } from '@/components/brand/Emblem';
import { Embers } from '@/components/brand/Embers';
import { site } from '@/config/site';
import { whatsappContactUrl } from '@/modules/cart/whatsapp';
import { asset } from '@/lib/asset';

const HERO = 'hero-forno-a-lenha';
const heroSrcSet = (manifest as Record<string, { widths: number[] }>)[HERO].widths
  .map((w) => `${asset(`images/${HERO}-${w}.avif`)} ${w}w`)
  .join(', ');

/** Selo circular giratório — elemento gráfico autoral. */
function RotatingSeal() {
  const text = 'FORNO A LENHA · LONGA FERMENTAÇÃO · MOLHO ARTESANAL · ';
  return (
    <div aria-hidden className="relative h-36 w-36 lg:h-44 lg:w-44">
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full animate-[spin_40s_linear_infinite] text-flame motion-reduce:animate-none">
        <defs>
          <path id="seal-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
        </defs>
        <text className="fill-current text-[10.5px] font-semibold">
          <textPath href="#seal-circle" textLength="486" lengthAdjust="spacing">
            {text}
          </textPath>
        </text>
      </svg>
      <div className="absolute inset-[28%] grid place-items-center rounded-full border border-flame/50 bg-brand/85 backdrop-blur-sm">
        <Emblem className="w-[62%] text-flame" />
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0]);

  // Entrada em CSS puro: anima já no HTML pré-renderizado, antes do JavaScript,
  // e não se repete na hidratação (preserva o LCP).
  const enter = (delay: number) => ({ style: { animationDelay: `${delay}s` } });

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink lg:items-center" aria-labelledby="hero-title">
      <Helmet>
        {/* Pré-carrega a imagem LCP antes mesmo do JavaScript */}
        <link rel="preload" as="image" type="image/avif" {...({ imagesrcset: heroSrcSet, imagesizes: BG_SIZES, fetchpriority: 'high' } as Record<string, string>)} />
      </Helmet>
      {/* Fotografia — carregamento prioritário (LCP) */}
      <motion.div style={{ y }} className="absolute inset-0 -z-10 will-change-transform">
        <Picture
          src={HERO}
          alt="Pizza artesanal de borda alta e tostada, recém-saída do forno a lenha, com o fogo ao fundo"
          priority
          fill
          sizes={BG_SIZES}
          imgClassName="object-[62%_center] lg:object-center"
        />
      </motion.div>
      {/* Vinhetas para legibilidade e clima cinematográfico */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/55 to-ink/30 lg:bg-gradient-to-r lg:from-ink lg:via-ink/70 lg:to-ink/5" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-ink to-transparent" />
      <Embers className="pointer-events-none absolute inset-0 -z-10 h-full w-full opacity-90 mix-blend-screen" />

      {/* Moldura fina */}
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-flame/15 sm:inset-5 lg:inset-7" />

      <motion.div style={{ opacity: fade }} className="mx-auto w-full max-w-content px-5 pb-16 pt-32 sm:px-8 sm:pb-24 lg:px-12 lg:pb-0 lg:pt-20">
        <div className="max-w-[44rem]">
          <p
            {...enter(0.15)}
            className="animate-fade-up motion-reduce:animate-none flex items-center gap-4 text-eyebrow font-semibold uppercase !tracking-[0.24em] text-flame sm:!tracking-[0.32em]"
          >
            <Tricolor className="h-[3px] w-8 overflow-hidden rounded-full sm:w-10" />
            Pizzaria · {site.city}
          </p>

          <h1 id="hero-title" className="mt-7 font-display font-normal leading-[1.02] tracking-[-0.02em] text-cream">
            <span className="block overflow-hidden pb-[0.08em] text-[2.55rem] min-[400px]:text-[2.85rem] sm:text-[4.1rem] lg:text-[4.9rem] xl:text-[5.4rem]">
              <span className="block animate-rise motion-reduce:animate-none" {...enter(0.25)}>
                Uma experiência
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] text-[2.55rem] min-[400px]:text-[2.85rem] sm:text-[4.1rem] lg:text-[4.9rem] xl:text-[5.4rem]">
              <span className="block animate-rise italic text-flame-soft motion-reduce:animate-none" {...enter(0.38)}>
                italiana
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em] text-[2.55rem] min-[400px]:text-[2.85rem] sm:text-[4.1rem] lg:text-[4.9rem] xl:text-[5.4rem]">
              <span className="block animate-rise motion-reduce:animate-none" {...enter(0.51)}>
                em cada fatia.
              </span>
            </span>
          </h1>

          <p
            {...enter(0.8)}
            className="animate-fade-up motion-reduce:animate-none mt-7 max-w-md text-[1.05rem] leading-relaxed text-cream/80 sm:text-lg"
          >
            Tradição, sabor e qualidade em uma experiência feita para você.
          </p>

          <div
            {...enter(0.95)}
            className="animate-fade-up motion-reduce:animate-none mt-10 flex flex-col gap-3 min-[460px]:flex-row sm:gap-4"
          >
            <ButtonLink to="/cardapio" size="lg">
              Explorar cardápio
            </ButtonLink>
            <ButtonAnchor href={whatsappContactUrl()} target="_blank" rel="noopener noreferrer" variant="outline" size="lg">
              <WhatsAppIcon className="h-4 w-4" />
              Pedir agora
            </ButtonAnchor>
          </div>
        </div>
      </motion.div>

      <div
        {...enter(1.1)}
        className="animate-fade-in motion-reduce:animate-none absolute bottom-14 right-10 hidden md:block lg:bottom-20 lg:right-16"
      >
        <RotatingSeal />
      </div>

      <a
        href="#a-casa"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-cream/65 transition hover:text-flame lg:flex"
      >
        Role
        <ArrowDown className="h-4 w-4 animate-bounce" strokeWidth={1.4} />
      </a>
    </section>
  );
}
