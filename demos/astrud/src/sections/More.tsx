import { animate, motion, useInView, useReducedMotion } from 'framer-motion';
import { Check, Clock, Copy, Instagram, MapPin, Phone, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { astrud, telLink, whatsappLink } from '../config/astrud';
import { GoldRule, HarlequinBand, Logo, Plaque, Reveal, harlequinBg } from '../components/Brand';
import { aLaCarte, celebration, space, tpm } from '../data/menu';

function Price({ n }: { n: number }) {
  return <span className="shrink-0 font-serif text-xl font-bold tabular-nums text-crimson">R$ {n}</span>;
}

function Row({ name, price }: { name: string; price: number }) {
  return (
    <li className="group flex items-baseline gap-3 py-3">
      <span className="font-serif text-xl text-navy transition group-hover:text-crimson sm:text-[1.35rem]">{name}</span>
      <span aria-hidden className="mb-1.5 flex-1 border-b-2 border-dotted border-navy/25" />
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
          <h2 id="alc-title" className="mt-6 font-serif text-sm font-bold uppercase tracking-[0.3em] text-navy">
            Nossos pratos individuais
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-8 divide-y divide-gold/20">
            {aLaCarte.dishes.map((d) => (
              <Row key={d.name} {...d} />
            ))}
          </ul>
        </Reveal>
        <GoldRule className="my-10" />
        <Reveal delay={0.15}>
          <h3 className="text-center font-serif text-sm font-bold uppercase tracking-[0.3em] text-navy">Para acompanhar</h3>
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
    <section id="celebration" className="relative isolate scroll-mt-20 overflow-hidden py-24 sm:py-32" aria-labelledby="cel-title">
      <div aria-hidden className="absolute inset-0 -z-10 opacity-[0.12]" style={{ backgroundImage: harlequinBg, backgroundSize: '180px auto' }} />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-b from-cream via-cream/80 to-cream" />
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <Reveal>
          <Plaque className="text-xl">Astrud Celebration</Plaque>
          <h2 id="cel-title" className="mx-auto mt-8 max-w-3xl font-serif text-4xl font-semibold leading-tight text-navy sm:text-5xl">
            Fingers, comidinhas e menus <em className="text-crimson">personalizados</em> para o seu evento.
          </h2>
        </Reveal>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {celebration.occasions.map((o, i) => (
            <motion.li
              key={o}
              initial={reduce ? false : { opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, type: 'spring', stiffness: 260, damping: 18 }}
              whileHover={reduce ? undefined : { y: -4, rotate: i % 2 ? 2 : -2 }}
              className={`rounded-full border-2 px-5 py-2.5 text-sm font-bold uppercase tracking-[0.12em] ${
                ['border-navy text-navy', 'border-crimson text-crimson', 'border-sky text-sky', 'border-gold-dark text-gold-dark'][i % 4]
              } bg-cream`}
            >
              {o}
            </motion.li>
          ))}
        </ul>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-10 max-w-2xl font-serif text-xl leading-relaxed text-navy/85">{celebration.text}</p>
          <a href={telLink} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-navy px-9 font-semibold uppercase tracking-[0.12em] text-cream transition hover:-translate-y-0.5 hover:bg-navy-deep">
            <Phone className="h-4 w-4" /> Monte o cardápio do seu evento
          </a>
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
    <section id="espaco" className="scroll-mt-20 bg-crimson py-24 text-cream sm:py-28" aria-labelledby="esp-title">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr]">
        <Reveal className="text-center lg:text-left">
          <p className="font-serif text-sm font-bold uppercase tracking-[0.3em] text-sun">Nosso espaço</p>
          <p className="mt-4 font-slab text-[clamp(6rem,22vw,11rem)] leading-none [text-shadow:5px_5px_0_#0F2457]">
            <Count to={space.capacity} />
          </p>
          <p className="font-serif text-2xl font-semibold uppercase tracking-[0.15em]">pessoas</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 id="esp-title" className="font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            {space.headline}
          </h2>
          <p className="mt-5 font-serif text-xl text-cream/90">{space.text}</p>
          <p className="mt-3 flex items-center gap-2 font-serif text-xl text-cream/90">
            <Check className="h-5 w-5 text-sun" /> {space.extra}
          </p>
          <a href={telLink} className="mt-8 inline-flex h-14 items-center gap-2 rounded-full bg-cream px-9 font-semibold uppercase tracking-[0.12em] text-crimson transition hover:-translate-y-0.5 hover:bg-white">
            <Phone className="h-4 w-4" /> Reserve nosso espaço
          </a>
        </Reveal>
      </div>
    </section>
  );
}

export function Tpm() {
  return (
    <section id="tpm" className="scroll-mt-20 bg-cream py-24 sm:py-32" aria-labelledby="tpm-title">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-sm bg-gradient-to-br from-gold-soft via-gold to-gold-soft p-[3px]">
            <div className="relative bg-cream px-6 py-14 text-center sm:px-14">
              <Sparkles className="mx-auto h-7 w-7 text-gold" />
              <h2 id="tpm-title" className="mt-4 font-slab text-6xl text-crimson [text-shadow:3px_3px_0_#16337A] sm:text-7xl">
                {tpm.title}
              </h2>
              <p className="mt-3 font-serif text-xl font-bold uppercase tracking-[0.28em] text-navy">{tpm.subtitle}</p>
              <GoldRule className="mt-6" />
              <p className="mx-auto mt-6 max-w-2xl font-serif text-xl leading-relaxed text-navy/85">{tpm.text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Contact() {
  const [copied, setCopied] = useState(false);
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
    <section id="contato" className="relative scroll-mt-20 overflow-hidden bg-navy py-24 text-cream sm:py-32" aria-labelledby="ct-title">
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <Reveal>
          <Plaque tone="red" className="text-xl">Fale com a gente</Plaque>
          <h2 id="ct-title" className="sr-only">
            Contato
          </h2>
          <a href={telLink} className="mt-8 block font-serif text-[clamp(2.6rem,10vw,5.5rem)] font-semibold tracking-tight text-cream transition hover:text-sun">
            {astrud.phone.display}
          </a>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href={telLink} className="inline-flex h-14 items-center gap-2 rounded-full bg-crimson px-9 font-semibold uppercase tracking-[0.12em] text-cream transition hover:bg-crimson-deep">
              <Phone className="h-4 w-4" /> Ligar agora
            </a>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2 rounded-full bg-[#25D366] px-9 font-semibold uppercase tracking-[0.12em] text-white">
                WhatsApp
              </a>
            )}
            <button type="button" onClick={copy} className="inline-flex h-14 items-center gap-2 rounded-full border-2 border-cream/40 px-8 font-semibold text-cream transition hover:border-sun hover:text-sun">
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} {copied ? 'Número copiado' : 'Copiar número'}
            </button>
          </div>
        </Reveal>

        {(astrud.address || astrud.hours.length > 0 || astrud.instagram.url) && (
          <div className="mt-14 grid gap-6 text-left sm:grid-cols-3">
            {astrud.address && (
              <p className="flex gap-3 text-cream/85">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-sun" /> {astrud.address}
              </p>
            )}
            {astrud.hours.length > 0 && (
              <div className="flex gap-3 text-cream/85">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-sun" />
                <ul>
                  {astrud.hours.map((h) => (
                    <li key={h.days}>
                      {h.days}: {h.time}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {astrud.instagram.url && (
              <a href={astrud.instagram.url} target="_blank" rel="noopener noreferrer" className="flex gap-3 text-cream/85 hover:text-sun">
                <Instagram className="mt-1 h-5 w-5 shrink-0 text-sun" /> {astrud.instagram.handle}
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-cream pb-28 pt-14 text-center sm:pb-14">
      <Logo className="text-5xl" />
      <GoldRule className="mt-5" />
      <p className="mt-5 text-xs font-semibold uppercase tracking-[0.35em] text-navy">{astrud.signature}</p>
      <a href={telLink} className="mt-6 inline-block font-serif text-xl font-semibold text-crimson hover:underline">
        {astrud.phone.display}
      </a>
      <p className="mt-8 text-xs text-navy/60">© {new Date().getFullYear()} Astrud. Todos os direitos reservados.</p>
      <HarlequinBand count={48} className="mt-10 h-5 w-full" animated={false} />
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
      <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-crimson/40 [animation-duration:2.2s] motion-reduce:hidden" />
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-crimson text-cream shadow-[0_10px_30px_-6px_rgba(226,40,62,0.9)] ring-4 ring-cream transition hover:scale-110">
        <Phone className="h-7 w-7" />
      </span>
    </a>
  );
}
