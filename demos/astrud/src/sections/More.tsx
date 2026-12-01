import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Check, Clock, Copy, Instagram, MapPin, Navigation, Phone, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { astrud, telLink, whatsappLink } from '../config/astrud';
import { AstrudLogo, GoldRule, Plaque, Reveal } from '../components/Brand';
import { aLaCarte, celebration, space, tpm } from '../data/menu';

const img = (f: string) => `${import.meta.env.BASE_URL}ig/${f}`;

function Price({ n }: { n: number }) {
  return <span className="shrink-0 font-serif text-xl font-bold tabular-nums text-tangerine-deep">R$ {n}</span>;
}

function Row({ name, price }: { name: string; price: number }) {
  return (
    <li className="group flex items-baseline gap-3 py-3">
      <span className="font-serif text-xl text-forest transition group-hover:text-tangerine-deep sm:text-[1.35rem]">{name}</span>
      <span aria-hidden className="mb-1.5 flex-1 border-b-2 border-dotted border-forest/25" />
      <Price n={price} />
    </li>
  );
}

export function ALaCarte() {
  return (
    <section id="a-la-carte" className="relative scroll-mt-20 bg-cream py-24 sm:py-32" aria-labelledby="alc-title">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Reveal className="text-center">
          <Plaque className="text-xl">Prefere à la carte?</Plaque>
          <h2 id="alc-title" className="mt-6 font-serif text-sm font-bold uppercase tracking-[0.3em] text-forest">
            Nossos pratos individuais
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-8 divide-y divide-forest/10">
            {aLaCarte.dishes.map((d) => (
              <Row key={d.name} {...d} />
            ))}
          </ul>
        </Reveal>
        <GoldRule className="my-10" />
        <Reveal delay={0.15}>
          <h3 className="text-center font-serif text-sm font-bold uppercase tracking-[0.3em] text-forest">Para acompanhar</h3>
          <ul className="mt-4">
            {aLaCarte.sides.map((d) => (
              <Row key={d.name} {...d} />
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Celebration() {
  const reduce = useReducedMotion();
  return (
    <section id="eventos" className="relative isolate scroll-mt-16 overflow-hidden bg-forest py-24 text-cream sm:py-32" aria-labelledby="cel-title">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(247,141,31,0.18),transparent_60%)]" />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-tangerine">Astrud Celebration</p>
            <h2 id="cel-title" className="mt-5 font-logo text-4xl leading-tight sm:text-5xl">
              Fingers, comidinhas e menus <span className="text-tangerine">personalizados</span> para o seu evento.
            </h2>
          </Reveal>
          <ul className="mt-8 flex flex-wrap gap-2.5">
            {celebration.occasions.map((o, i) => (
              <motion.li
                key={o}
                initial={reduce ? false : { opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
                whileHover={reduce ? undefined : { y: -4 }}
                className="rounded-full border border-tangerine/45 px-4 py-2 text-sm font-semibold uppercase tracking-[0.1em] text-cream"
              >
                {o}
              </motion.li>
            ))}
          </ul>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl font-serif text-xl leading-relaxed text-cream/85">{celebration.text}</p>
            <a href={telLink} className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-tangerine px-7 text-sm font-semibold text-forest-deep transition hover:-translate-y-0.5 hover:bg-tangerine-soft">
              <Phone className="h-4 w-4" /> Monte o cardápio do seu evento
            </a>
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <motion.figure
            whileHover={reduce ? undefined : { rotate: 0, scale: 1.02 }}
            className="mx-auto w-full max-w-[20rem] rotate-2 overflow-hidden rounded-lg shadow-[0_40px_70px_-25px_rgba(0,0,0,0.8)] ring-1 ring-gold/40 transition"
          >
            <img src={img('agenda-eventos.webp')} alt="Post do Astrud: Agenda aberta para eventos de final de ano" width={358} height={452} loading="lazy" className="h-auto w-full" />
            <figcaption className="bg-forest-deep px-4 py-3 text-center text-xs uppercase tracking-[0.2em] text-cream/70">Do Instagram {astrud.instagram.handle}</figcaption>
          </motion.figure>
        </Reveal>
      </div>
    </section>
  );
}

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduce = useReducedMotion();
  const [v, setV] = useState(reduce ? to : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, to, { duration: 1.6, ease: [0.2, 0.8, 0.2, 1], onUpdate: (n) => setV(Math.round(n)) });
    return () => c.stop();
  }, [inView, to, reduce]);
  return <span ref={ref}>{v}</span>;
}

export function Space() {
  return (
    <section className="scroll-mt-16 bg-cream py-24 sm:py-28" aria-labelledby="esp-title">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="relative mx-auto w-full max-w-sm">
          <img src={img('seu-niver-aqui.webp')} alt="Mesa posta para aniversário no salão do Astrud" width={220} height={220} loading="lazy" className="aspect-square w-full rounded-full border-8 border-tangerine object-cover shadow-[0_30px_60px_-25px_rgba(11,42,30,0.7)]" />
          <div className="absolute -bottom-4 -right-2 grid h-32 w-32 place-items-center rounded-full bg-forest text-center text-cream shadow-xl ring-4 ring-cream sm:h-36 sm:w-36">
            <div>
              <p className="font-logo text-5xl leading-none text-tangerine">
                <Count to={space.capacity} />
              </p>
              <p className="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em]">pessoas</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-tangerine-deep">Seu niver aqui · Nosso espaço</p>
          <h2 id="esp-title" className="mt-4 font-logo text-4xl leading-tight text-forest sm:text-5xl">
            {space.headline}
          </h2>
          <p className="mt-5 font-serif text-xl text-forest/85">{space.text}</p>
          <p className="mt-3 flex items-center gap-2 font-serif text-xl text-forest/85">
            <Check className="h-5 w-5 text-tangerine-deep" /> {space.extra}
          </p>
          <a href="#reservas" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-forest px-7 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-forest-light">
            Reserve nosso espaço
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Tpm() {
  return (
    <section className="scroll-mt-16 bg-cream-2 py-24 sm:py-32" aria-labelledby="tpm-title">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-gold-soft via-gold to-gold-soft p-[3px]">
            <div className="relative bg-cream px-6 py-14 text-center sm:px-14">
              <Sparkles className="mx-auto h-7 w-7 text-gold" />
              <h2 id="tpm-title" className="mt-4 font-logo text-7xl text-tangerine-deep sm:text-8xl">
                {tpm.title}
              </h2>
              <p className="mt-3 font-serif text-xl font-bold uppercase tracking-[0.28em] text-forest">{tpm.subtitle}</p>
              <GoldRule className="mt-6" />
              <p className="mx-auto mt-6 max-w-2xl font-serif text-xl leading-relaxed text-forest/85">{tpm.text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [map, setMap] = useState(false);
  const wa = whatsappLink();
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(astrud.phone.display);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* sem permissão de cópia */
    }
  };
  return (
    <section id="local" className="relative scroll-mt-16 overflow-hidden bg-forest-deep py-24 text-cream sm:py-32" aria-labelledby="ct-title">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-tangerine">Onde estamos</p>
          <h2 id="ct-title" className="mt-5 font-logo text-4xl leading-tight sm:text-5xl">
            {astrud.address}
            <span className="block text-tangerine">{astrud.city} – {astrud.state}</span>
          </h2>
          <p className="mt-3 text-cream/70">CEP {astrud.cep}</p>

          <div className="mt-10 border-t border-cream/10 pt-8">
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-tangerine">Fale com a gente</p>
            <a href={telLink} className="mt-3 block font-logo text-[clamp(2.4rem,8vw,3.6rem)] leading-none text-cream transition hover:text-tangerine">
              {astrud.phone.display}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={telLink} className="inline-flex h-12 items-center gap-2 rounded-full bg-tangerine px-6 font-semibold text-forest-deep transition hover:bg-tangerine-soft">
                <Phone className="h-4 w-4" /> Ligar agora
              </a>
              {wa && (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-[#25D366] px-6 font-semibold text-white">
                  WhatsApp
                </a>
              )}
              <button type="button" onClick={copy} className="inline-flex h-12 items-center gap-2 rounded-full border border-cream/30 px-6 font-semibold text-cream transition hover:border-tangerine hover:text-tangerine">
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? 'Número copiado' : 'Copiar número'}
              </button>
              <a href={astrud.maps.directions} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-cream/30 px-6 font-semibold text-cream transition hover:border-tangerine hover:text-tangerine">
                <Navigation className="h-4 w-4" /> Como chegar
              </a>
            </div>
          </div>

          <div className="mt-8 flex gap-3 text-cream/85">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-tangerine" />
            {astrud.hours.length > 0 ? (
              <ul>
                {astrud.hours.map((h) => (
                  <li key={h.days}>
                    {h.days}: {h.time}
                  </li>
                ))}
              </ul>
            ) : (
              <p>{astrud.hoursNote}</p>
            )}
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-full min-h-[24rem] overflow-hidden rounded-2xl ring-1 ring-gold/30">
            {map ? (
              <iframe title={`Mapa: ${astrud.address}, ${astrud.city}`} src={astrud.maps.embed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full" />
            ) : (
              <button type="button" onClick={() => setMap(true)} className="group absolute inset-0 flex flex-col items-center justify-center gap-4 bg-forest text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-tangerine">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-tangerine text-forest-deep shadow-[0_0_0_10px_rgba(247,141,31,0.2)] transition group-hover:shadow-[0_0_0_16px_rgba(247,141,31,0.15)]">
                  <MapPin className="h-7 w-7" />
                </span>
                <span className="font-logo text-2xl">{astrud.address}</span>
                <span className="text-sm text-cream/70">{astrud.city} – {astrud.state} · {astrud.cep}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.25em] text-tangerine">Ver no mapa</span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InstagramBand() {
  return (
    <section className="bg-tangerine py-20 text-forest-deep sm:py-24" aria-labelledby="ig-title">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 sm:px-8 md:grid-cols-[auto_1fr_auto]">
        <img src={img('logo-instagram.webp')} alt="" width={251} height={252} loading="lazy" className="mx-auto h-28 w-28 rounded-full ring-4 ring-forest-deep/15" />
        <div className="text-center md:text-left">
          <p className="flex items-center justify-center gap-2 text-xs font-bold uppercase tracking-[0.3em] md:justify-start">
            <Instagram className="h-4 w-4" /> {astrud.instagram.handle}
          </p>
          <h2 id="ig-title" className="mt-3 font-logo text-4xl leading-tight sm:text-5xl">
            Siga o Astrud e acompanhe a agenda, o Super Happy e os eventos.
          </h2>
        </div>
        <div className="flex flex-col gap-3">
          <a href={astrud.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-forest-deep px-7 text-sm font-semibold text-cream transition hover:bg-forest">
            Seguir no Instagram <ArrowUpRight className="h-4 w-4" />
          </a>
          <a href={astrud.linktree} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center justify-center gap-2 rounded-full border-2 border-forest-deep/40 px-8 text-sm font-semibold transition hover:border-forest-deep">
            Todos os links <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-forest-night pb-28 pt-16 text-center text-cream sm:pb-14">
      <AstrudLogo className="mx-auto h-28 w-28" />
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.35em] text-tangerine">{astrud.kind}</p>
      <GoldRule className="mt-5" />
      <p className="mt-5 text-sm text-cream/75">
        {astrud.address} · {astrud.city} – {astrud.state} · CEP {astrud.cep}
      </p>
      <p className="mt-2 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
        <a href={telLink} className="font-semibold text-tangerine hover:underline">
          {astrud.phone.display}
        </a>
        <a href={astrud.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-cream/80 hover:text-tangerine">
          <Instagram className="h-4 w-4" /> {astrud.instagram.handle}
        </a>
      </p>
      <p className="mt-8 text-xs text-cream/50">© {new Date().getFullYear()} Astrud. Todos os direitos reservados.</p>
    </footer>
  );
}

export function CallFloat() {
  const wa = whatsappLink();
  return (
    <a
      href={wa || telLink}
      {...(wa ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={wa ? 'Falar com o Astrud pelo WhatsApp' : `Ligar para o Astrud: ${astrud.phone.display}`}
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 grid h-16 w-16 place-items-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-tangerine/40 [animation-duration:2.2s] motion-reduce:hidden" />
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-tangerine text-forest-deep shadow-[0_10px_30px_-6px_rgba(247,141,31,0.9)] ring-4 ring-forest-deep transition hover:scale-110">
        <Phone className="h-7 w-7" />
      </span>
    </a>
  );
}
