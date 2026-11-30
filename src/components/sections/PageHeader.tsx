import type { ReactNode } from 'react';
import { Helmet } from 'react-helmet-async';
import manifest from '@/data/images.generated.json';

/** Fotos de fundo escurecidas: em telas pequenas, a versão de 960px já é nítida o bastante. */
const BG_SIZES = '(max-width: 767px) 320px, 100vw';
import { Link } from 'react-router-dom';
import { Picture } from '@/components/ui/Picture';
import { Container } from '@/components/ui/Section';
import { asset } from '@/lib/asset';

/** Cabeçalho editorial das páginas internas, com foto e breadcrumb. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  image,
  imageAlt,
  crumb,
  compact,
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  image: string;
  imageAlt: string;
  crumb: string;
  compact?: boolean;
}) {
  const enter = (d: number) => ({ style: { animationDelay: `${d}s` } });
  const widths = (manifest as Record<string, { widths: number[] }>)[image]?.widths ?? [];
  const srcset = widths.map((w) => `${asset(`images/${image}-${w}.avif`)} ${w}w`).join(', ');
  return (
    <header className={`relative isolate flex items-end overflow-hidden bg-ink ${compact ? 'min-h-[52svh] lg:min-h-[58vh]' : 'min-h-[68svh] lg:min-h-[76vh]'}`}>
      {srcset && (
        <Helmet>
          <link rel="preload" as="image" type="image/avif" {...({ imagesrcset: srcset, imagesizes: BG_SIZES, fetchpriority: 'high' } as Record<string, string>)} />
        </Helmet>
      )}
      <Picture src={image} alt={imageAlt} priority fill sizes={BG_SIZES} className="-z-10" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/35" />
      <div aria-hidden className="pointer-events-none absolute inset-3 border border-flame/15 sm:inset-5 lg:inset-7" />
      <Container className="pb-14 pt-36 sm:pb-20 lg:pb-24">
        <nav
          aria-label="Você está em"
          className="animate-fade-in motion-reduce:animate-none text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-cream/65"
        >
          <ol className="flex items-center gap-3">
            <li>
              <Link to="/" className="transition hover:text-flame">
                Início
              </Link>
            </li>
            <li aria-hidden className="text-flame">/</li>
            <li aria-current="page" className="text-flame">
              {crumb}
            </li>
          </ol>
        </nav>
        <p
          {...enter(0.1)}
          className="animate-fade-up motion-reduce:animate-none mt-8 flex items-center gap-4 text-eyebrow font-semibold uppercase text-flame"
        >
          <span aria-hidden className="h-px w-10 bg-flame/70" /> {eyebrow}
        </p>
        <h1
          {...enter(0.2)}
          className="animate-fade-up motion-reduce:animate-none mt-6 max-w-4xl text-balance font-display text-[2.55rem] font-normal leading-[1] text-cream sm:text-6xl lg:text-[4.6rem]"
        >
          {title}
        </h1>
        {lead && (
          <p
            {...enter(0.4)}
            className="animate-fade-up motion-reduce:animate-none mt-6 max-w-xl text-lg leading-relaxed text-cream/75"
          >
            {lead}
          </p>
        )}
      </Container>
    </header>
  );
}
