import { ArrowUpRight } from 'lucide-react';
import { LogoMark } from '@/components/brand/Emblem';
import { InstagramIcon } from '@/components/ui/icons';
import { Picture } from '@/components/ui/Picture';
import { Reveal } from '@/components/ui/Reveal';
import { Container } from '@/components/ui/Section';
import { site } from '@/config/site';

/** Faixa de chamada para o Instagram, com o perfil apresentado como cartão. */
export function InstagramBand() {
  return (
    <section className="relative isolate overflow-hidden bg-brand py-20 sm:py-28" aria-labelledby="ig-title">
      <Picture src="pizza-fatiada-tabua" alt="" fill sizes="100vw" className="-z-20 opacity-25 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-br from-brand via-brand/90 to-brand-deep" />
      <Container className="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="flex items-center gap-3 text-eyebrow font-semibold uppercase text-flame">
            <InstagramIcon className="h-4 w-4" /> Instagram
          </p>
          <h2 id="ig-title" className="mt-6 text-balance font-display text-[2.3rem] leading-[1.05] text-cream sm:text-5xl lg:text-[3.6rem]">
            Promoções, novidades e o forno aceso, <em className="text-flame-soft">todo dia.</em>
          </h2>
          <p className="mt-6 max-w-lg text-lg text-cream/80">
            Siga a Tramonti para acompanhar os sabores da casa e as promoções antes de todo mundo.
          </p>
        </Reveal>
        <Reveal delay={0.12}>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block rotate-1 bg-ink p-6 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)] ring-1 ring-cream/10 transition duration-700 ease-lux hover:rotate-0 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame sm:p-8"
          >
            <div className="flex items-center gap-4">
              <span className="rounded-full bg-gradient-to-tr from-flame via-brand-bright to-basil-bright p-[3px]">
                <span className="block rounded-full bg-ink p-1">
                  <LogoMark className="h-16 w-16 rounded-full" />
                </span>
              </span>
              <div className="min-w-0">
                <p className="truncate text-lg font-bold text-cream">{site.instagram.handle.replace('@', '')}</p>
                <p className="text-sm text-cream/60">{site.name}</p>
              </div>
            </div>
            <ul className="mt-6 space-y-1 text-sm text-cream/75">
              {site.highlights.map((h) => (
                <li key={h}>+ {h}</li>
              ))}
              <li>{site.city} – {site.state}</li>
            </ul>
            <span className="mt-7 flex h-12 items-center justify-center gap-2 bg-brand text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-cream transition group-hover:bg-brand-bright">
              Seguir no Instagram <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </Reveal>
      </Container>
    </section>
  );
}
