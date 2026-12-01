import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Instagram, MapPin, Navigation, Phone, Star } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';
import { brasita, days, img, openNow, wa } from '../data/brasita';

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-8%' }} transition={{ duration: 0.7, delay }}>
      {children}
    </motion.div>
  );
}

export function Marquee() {
  const words = ['Tradicionais', 'Especialidades', 'Prime da Brasita', 'Pizzas doces', ...brasita.highlights.slice(0, 2), 'Delivery em Presidente Prudente'];
  const row = (h?: boolean) => (
    <ul aria-hidden={h} className="flex shrink-0 items-center">
      {words.map((w) => (
        <li key={w} className="flex items-center gap-6 px-6 font-display text-2xl uppercase text-paper sm:text-4xl">
          {w} <span className="text-mustard">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="overflow-hidden bg-wine py-4">
      <div className="flex w-max animate-[marquee_32s_linear_infinite] motion-reduce:animate-none">
        {row()}
        {row(true)}
      </div>
    </div>
  );
}

export function Reviews() {
  return (
    <section id="avaliacoes" className="scroll-mt-16 bg-ink py-24 text-paper sm:py-32" aria-labelledby="av-t">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
          <Reveal>
            <p className="text-[0.68rem] font-bold uppercase tracking-[0.35em] text-mustard">Avaliações no Google</p>
            <h2 id="av-t" className="mt-3 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]">
              Quem prova, recomenda
            </h2>
            <p className="mt-8 flex items-end gap-3">
              <span className="font-display text-8xl leading-none text-mustard">{brasita.rating.value}</span>
              <span className="pb-2">
                <span className="flex">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-5 w-5 fill-mustard text-mustard" />
                  ))}
                </span>
                <span className="text-sm text-paper/60">{brasita.rating.count} avaliações</span>
              </span>
            </p>
            <a href={brasita.maps} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-mustard hover:underline">
              Ver todas as avaliações no Google <ArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>
          <ul className="columns-1 gap-4 sm:columns-2">
            {brasita.reviews.map((r, i) => (
              <Reveal key={r.name} delay={i * 0.06} className="mb-4 break-inside-avoid">
                <li className="rounded-3xl bg-ink-3 p-6 ring-1 ring-paper/10">
                  <p className="text-lg leading-snug">“{r.text}”</p>
                  <p className="mt-4 flex items-center gap-3 text-sm">
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-wine font-bold">{r.name[0]}</span>
                    <span>
                      <span className="block font-bold">{r.name}</span>
                      <span className="text-paper/50">via Google</span>
                    </span>
                  </p>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function About() {
  const photos = [
    ['equipe.webp', 'Equipe da Brasita com o cardápio'],
    ['preparo.webp', 'Preparo de pizza na Brasita'],
    ['cliente.webp', 'Cliente com pizza da Brasita'],
    ['caixa-brasita.webp', 'Caixa de pizza da Brasita'],
  ];
  return (
    <section id="sobre" className="scroll-mt-16 bg-paper py-24 sm:py-32" aria-labelledby="sobre-t">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {photos.map(([f, alt], i) => (
            <Reveal key={f} delay={i * 0.08} className={i % 2 ? 'mt-10' : ''}>
              <img src={img(f)} alt={alt} loading="lazy" className="aspect-[3/4] w-full rounded-3xl object-cover shadow-xl" />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.35em] text-wine">Sobre a Brasita</p>
          <h2 id="sobre-t" className="mt-3 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]">
            Pizzaria delivery do <span className="text-wine">Jardim Caiçara</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">{brasita.about}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {brasita.highlights.map((h) => (
              <li key={h} className="flex items-center gap-3 rounded-2xl bg-white/70 px-4 py-3 font-semibold ring-1 ring-ink/8">
                <span className="h-2 w-2 rounded-full bg-wine" /> {h}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Location() {
  const [map, setMap] = useState(false);
  const [today, setToday] = useState(-1);
  const [open, setOpen] = useState<boolean | null>(null);
  useEffect(() => {
    setToday(new Date().getDay());
    setOpen(openNow());
  }, []);
  return (
    <section id="localizacao" className="scroll-mt-16 bg-paper-2 py-24 sm:py-32" aria-labelledby="loc-t">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <p className="text-[0.68rem] font-bold uppercase tracking-[0.35em] text-wine">Localização e horários</p>
          <h2 id="loc-t" className="mt-3 font-display text-[clamp(2.6rem,6vw,5rem)] uppercase leading-[0.9]">Onde estamos</h2>
          <p className="mt-6 flex gap-3 text-lg">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-wine" />
            <span>
              {brasita.address}
              <br />
              {brasita.cityLine}
            </span>
          </p>
          <a href={brasita.phone.href} className="mt-3 flex items-center gap-3 text-lg font-semibold hover:text-wine">
            <Phone className="h-5 w-5 text-wine" /> {brasita.phone.display}
          </a>
          <div className="mt-8 rounded-3xl bg-white p-6 ring-1 ring-ink/8">
            {open !== null && (
              <p className={`mb-4 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold ${open ? 'bg-[#1FAF5A]/15 text-[#137a3d]' : 'bg-ink/8 text-ink/60'}`}>
                <span className={`h-1.5 w-1.5 rounded-full ${open ? 'bg-[#1FAF5A]' : 'bg-ink/40'}`} /> {open ? 'Aberto agora' : 'Fechado agora'}
              </p>
            )}
            <table className="w-full text-sm">
              <tbody className="divide-y divide-ink/8">
                {days.map((d, i) => {
                  const h = brasita.hours[i];
                  return (
                    <tr key={d} className={today === i ? 'font-bold text-wine' : ''}>
                      <th scope="row" className="py-2.5 text-left font-medium">{d}{today === i && ' (hoje)'}</th>
                      <td className="py-2.5 text-right tabular-nums">{h ? `${h[0]} – ${h[1]}` : 'Fechado'}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={brasita.phone.href} className="inline-flex h-12 items-center gap-2 rounded-full bg-wine px-6 font-bold text-paper hover:bg-wine-red">
              <Phone className="h-4 w-4" /> Ligar
            </a>
            <a href={brasita.maps} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border-2 border-ink/15 px-6 font-bold hover:border-wine">
              <Navigation className="h-4 w-4" /> Como chegar
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="relative h-full min-h-[26rem] overflow-hidden rounded-3xl bg-ink ring-1 ring-ink/10">
            {map ? (
              <iframe title="Mapa da Brasita Pizzaria" src={brasita.mapsEmbed} loading="lazy" className="absolute inset-0 h-full w-full" referrerPolicy="no-referrer-when-downgrade" />
            ) : (
              <button type="button" onClick={() => setMap(true)} className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-paper">
                <span className="grid h-16 w-16 place-items-center rounded-full bg-mustard text-ink shadow-[0_0_0_12px_rgba(242,182,50,0.2)]">
                  <MapPin className="h-7 w-7" />
                </span>
                <span className="font-display text-2xl uppercase">Jardim Caiçara</span>
                <span className="text-xs font-bold uppercase tracking-[0.25em] text-mustard">Ver no mapa</span>
              </button>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function InstagramStrip() {
  const pics = ['aniversario-prudente.webp', 'morangos.webp', 'lombo-prime.webp', 'pizza-kinder.webp', 'pizza-morango.webp'];
  return (
    <section className="bg-paper py-20" aria-labelledby="ig-t">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <p className="text-[0.68rem] font-bold uppercase tracking-[0.35em] text-wine">{brasita.instagram.handle}</p>
        <h2 id="ig-t" className="mt-3 font-display text-[clamp(2.4rem,5vw,4rem)] uppercase leading-none">Direto do nosso Instagram</h2>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-5">
          {pics.map((p, i) => (
            <li key={p} className={i === 4 ? 'hidden sm:block' : ''}>
              <a href={brasita.instagram.url} target="_blank" rel="noopener noreferrer" className="group block overflow-hidden rounded-2xl" aria-label="Abrir Instagram da Brasita">
                <img src={img(p)} alt="" loading="lazy" className="aspect-square w-full object-cover transition duration-700 group-hover:scale-110" />
              </a>
            </li>
          ))}
        </ul>
        <a href={brasita.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-wine px-7 font-bold text-paper hover:bg-wine-red">
          <Instagram className="h-4 w-4" /> Siga-nos no Instagram
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-ink pb-28 pt-16 text-paper sm:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div className="flex items-center gap-3">
          <img src={img('logo.webp')} alt="Brasita Pizza Delivery" width={64} height={64} className="h-16 w-16 rounded-full" />
          <p className="text-sm text-paper/65">Pizzaria Delivery em {brasita.city} – {brasita.state}.</p>
        </div>
        <div className="text-sm text-paper/75">
          <p className="font-bold text-mustard">Contato</p>
          <p className="mt-2">{brasita.address}<br />{brasita.cityLine}</p>
          <a href={brasita.phone.href} className="mt-2 block hover:text-mustard">{brasita.phone.display}</a>
          <a href={brasita.instagram.url} target="_blank" rel="noopener noreferrer" className="block hover:text-mustard">{brasita.instagram.handle}</a>
        </div>
        <div className="text-sm text-paper/75">
          <p className="font-bold text-mustard">Horários</p>
          <ul className="mt-2 space-y-0.5">
            {days.map((d, i) => (
              <li key={d} className="flex justify-between gap-6">
                <span>{d}</span>
                <span className="tabular-nums">{brasita.hours[i] ? brasita.hours[i]!.join(' – ') : 'Fechado'}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p aria-hidden className="mt-14 select-none overflow-hidden text-center font-display text-[24vw] leading-[0.8] text-wine">BRASITA</p>
      <p className="mt-6 text-center text-xs text-paper/45">© {new Date().getFullYear()} Brasita Pizzaria Delivery. Todos os direitos reservados.</p>
    </footer>
  );
}

export function WhatsFloat() {
  return (
    <a href={wa('Olá, Brasita! Gostaria de fazer um pedido.')} target="_blank" rel="noopener noreferrer" aria-label="Pedir pelo WhatsApp" className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-50 inline-flex h-14 items-center gap-2 rounded-full bg-[#1FAF5A] px-5 font-bold text-white shadow-[0_12px_30px_-8px_rgba(31,175,90,0.8)] transition hover:scale-105">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm4.52 11.99c-.25-.12-1.47-.72-1.7-.81-.22-.08-.39-.12-.55.13-.17.24-.64.8-.78.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-1.99-1.23 7.5 7.5 0 0 1-1.38-1.72c-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.16.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.42h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.6.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
      </svg>
      <span className="hidden sm:inline">Peça pelo WhatsApp</span>
    </a>
  );
}
