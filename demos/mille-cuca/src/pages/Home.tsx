import { ArrowRight, ChevronLeft, ChevronRight, Clock, Coffee, Cookie, Instagram, Laptop, MapPin, Navigation, Phone, Wifi } from 'lucide-react';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { brand, mapsEmbed, mapsUrl, openNow, telHref } from '../lib/brand';
import { asset, brl } from '../lib/format';
import { useStore } from '../state/store';

/** Raminho de grãos, como o ornamento do modelo. */
const Ornament = () => (
  <svg aria-hidden viewBox="0 0 40 22" className="mx-auto h-5 w-9 text-laranja" fill="currentColor">
    <path d="M19 21c-1-6-6-10-12-11 2 6 6 10 12 11Zm2 0c1-6 6-10 12-11-2 6-6 10-12 11Z" opacity=".9" />
    <ellipse cx="20" cy="7" rx="3.2" ry="5.6" />
  </svg>
);

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`relative m-0 overflow-hidden ${className}`}>
      <img src={asset(src)} alt={`${alt} (imagem ilustrativa)`} loading="lazy" className="h-full w-full object-cover" />
      <span className="tag-ilus">Imagem ilustrativa</span>
    </figure>
  );
}

export default function Home() {
  const { menu } = useStore();
  const pick = ['mille-kat', 'tradicional', 'nutella', 'zero-a-cem'];
  const highlights = pick.map((id) => menu?.products.find((p) => p.id === id)).filter(Boolean);

  return (
    <>
      <Hero />

      {/* ------------------------------------------------ POR QUE A MILLE CUCA */}
      <section id="experiencia" className="mx-auto max-w-[1180px] scroll-mt-24 px-4 pt-20 sm:px-6" aria-labelledby="why-t">
        <div className="text-center">
          <Ornament />
          <h2 id="why-t" className="h-sec mt-2">Por que a Mille Cuca?</h2>
          <p className="mx-auto mt-2 max-w-lg text-sm text-choco-2">Cookies, croissants, café e alegria — num lugar feito para ficar.</p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { img: 'img/cookie-1.webp', t: 'Cookies que viram assunto', d: 'Clássicos, recheados e lançamentos como o Mille Kat — tem até versão vegana.', icon: Cookie, to: '/cardapio#classicos' },
            { img: 'img/croissant.webp', t: 'Do forno para a mesa', d: 'Croissants, cinnamon roll e sanduíches para o lanche ou o almoço.', icon: Coffee, to: '/cardapio#forno' },
            { img: 'img/ambiente-1.webp', t: 'Um espaço para ficar', d: 'Ambiente climatizado, Wi-Fi e uma sala reservada para estudar, trabalhar ou reunir.', icon: Laptop, to: '/#coworking' },
          ].map((c) => (
            <li key={c.t} className="card overflow-hidden text-center">
              <Photo src={c.img} alt={c.t} className="aspect-[16/11]" />
              <div className="p-6">
                <c.icon className="mx-auto h-6 w-6 text-laranja" strokeWidth={1.6} />
                <h3 className="mt-2 font-serif text-xl font-semibold">{c.t}</h3>
                <p className="mx-auto mt-2 max-w-[28ch] text-sm leading-relaxed text-choco-2">{c.d}</p>
                <Link to={c.to} className="mx-auto mt-5 inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-choco transition hover:text-laranja-deep">Saiba mais <ArrowRight className="h-4 w-4" /></Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------ DESTAQUES */}
      <section className="mx-auto max-w-[1180px] px-4 pt-20 sm:px-6" aria-labelledby="dest-t">
        <div className="text-center">
          <Ornament />
          <h2 id="dest-t" className="h-sec mt-2">Destaques do cardápio</h2>
          <p className="mt-2 text-sm text-choco-2">Feitos com carinho, do jeito que você gosta.</p>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {highlights.length
            ? highlights.map((p) => <li key={p!.id}><ProductCard p={p!} compact /></li>)
            : Array.from({ length: 4 }, (_, i) => <li key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-creme-2" />)}
        </ul>
        <div className="mt-8 text-center"><Link to="/cardapio" className="btn-choco">Ver cardápio completo</Link></div>
      </section>

      {/* ------------------------------------------------ COWORKING */}
      <section id="coworking" className="mt-20 scroll-mt-24 bg-verde text-creme" aria-labelledby="cw-t">
        <div className="mx-auto grid max-w-[1180px] items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="font-script text-3xl text-laranja-soft">Seu novo espaço favorito</p>
            <h2 id="cw-t" className="h-sec mt-1">Coworking no 2º andar</h2>
            <p className="mt-4 max-w-md text-creme/85">Uma sala reservada para fazer seu estudo, trabalho ou reunião — com café fresquinho e um cookie quentinho por perto.</p>
            <ul className="mt-6 grid max-w-md gap-3 sm:grid-cols-2">
              {[[Wifi, 'Wi-Fi'], [Clock, 'Seg a sáb, 9h às 18h30'], [Laptop, 'Estudo, trabalho e reuniões'], [Coffee, 'Café fresquinho']].map(([I, t]) => {
                const Icon = I as typeof Wifi;
                return <li key={t as string} className="flex items-center gap-2.5 text-sm"><Icon className="h-4 w-4 text-laranja-soft" /> {t as string}</li>;
              })}
            </ul>
            <a href={`${telHref}`} className="btn-laranja mt-8">Reservar pelo telefone</a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Photo src="img/ambiente-4.webp" alt="Espaço para trabalhar" className="col-span-2 aspect-[16/9] rounded-2xl" />
            <Photo src="img/ambiente-2.webp" alt="Mesa com café" className="aspect-square rounded-2xl" />
            <Photo src="img/hero-cafe.webp" alt="Cafés" className="aspect-square rounded-2xl" />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ VISITE (modelo: texto + 3 fotos) */}
      <section id="contato" className="scroll-mt-24 bg-creme-2" aria-labelledby="vis-t">
        <div className="mx-auto grid max-w-[1180px] gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <h2 id="vis-t" className="h-sec">Venha nos visitar</h2>
            <span className="mt-3 block h-px w-24 bg-laranja" />
            <ul className="mt-6 space-y-4 text-sm">
              <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-laranja" /><span><b className="block text-base">{brand.address}</b>{brand.district}</span></li>
              <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-laranja" /><span>{brand.hours.map(([d, h]) => <span key={d} className="block"><b>{d}:</b> {h}</span>)}</span></li>
              <li className="flex gap-3"><Phone className="mt-0.5 h-5 w-5 shrink-0 text-laranja" /><a href={telHref} className="font-semibold hover:text-laranja">{brand.phone}</a></li>
              <li className="flex gap-3"><Instagram className="mt-0.5 h-5 w-5 shrink-0 text-laranja" /><a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-laranja">{brand.instagram}</a></li>
            </ul>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-choco mt-7"><Navigation className="h-4 w-4" /> Abrir no Google Maps</a>
          </div>
          <div className="grid gap-3">
            <div className="grid grid-cols-3 gap-3">
              <Photo src="img/ambiente-3.webp" alt="Ambiente da cafeteria" className="aspect-[3/4] rounded-2xl" />
              <Photo src="img/cappuccino.webp" alt="Cappuccino" className="aspect-[3/4] rounded-2xl" />
              <Photo src="img/balcao.webp" alt="Balcão" className="aspect-[3/4] rounded-2xl" />
            </div>
            <div className="relative h-72 overflow-hidden rounded-2xl border border-linha bg-creme">
              <iframe title="Mapa: Mille Cuca Bauru" src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ INSTAGRAM (no lugar da newsletter do modelo) */}
      <section className="mx-auto max-w-[1180px] px-4 pt-14 sm:px-6" aria-label="Instagram">
        <div className="flex flex-col items-center justify-between gap-5 rounded-3xl border border-linha bg-white px-6 py-7 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-4">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-laranja text-white"><Instagram className="h-6 w-6" /></span>
            <div>
              <p className="font-serif text-xl font-semibold">Acompanhe as novidades</p>
              <p className="text-sm text-choco-2">Lançamentos, sorteios e receitas novas no {brand.instagram}.</p>
            </div>
          </div>
          <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-laranja">Seguir <ArrowRight className="h-4 w-4" /></a>
        </div>
      </section>
    </>
  );
}

/* ---------------------------------------------------------------- HERO (modelo: foto escura + texto à esquerda + cards à direita) */
const heroPicks = ['mille-kat', 'nutella', 'tri-choqui', 'tradicional', 'zero-a-cem', 'croissant'];

function Hero() {
  const { menu, add, notify } = useStore();
  const open = openNow();
  const rail = useRef<HTMLUListElement>(null);
  const items = heroPicks.map((id) => menu?.products.find((p) => p.id === id)).filter((p): p is NonNullable<typeof p> => !!p);
  const slide = (dir: number) => {
    const r = rail.current;
    if (!r) return;
    const card = r.querySelector('li');
    r.scrollBy({ left: dir * ((card?.clientWidth ?? 220) + 16), behavior: 'smooth' });
  };
  return (
    <section className="relative -mt-[72px] overflow-hidden bg-[#140d09] text-white" aria-labelledby="hero-t">
      <img src={asset('img/hero-coado.webp')} alt="" aria-hidden fetchPriority="high" className="absolute inset-0 h-full w-full object-cover object-[30%_50%] opacity-55" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-[#140d09] via-[#140d09]/75 to-[#140d09]/30" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#140d09] to-transparent" />
      <span className="absolute bottom-3 left-3 z-10 rounded-full bg-black/45 px-2 py-0.5 text-[0.6rem] text-white/80">Imagens ilustrativas</span>

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1180px] items-center gap-12 px-4 pb-16 pt-[120px] sm:px-6 lg:min-h-[720px] lg:grid-cols-[1fr_1.15fr] lg:pb-20">
        <div className="animate-rise">
          <p className="text-[0.72rem] font-bold uppercase tracking-[0.32em] text-laranja">Bem-vindo à Mille Cuca</p>
          <h1 id="hero-t" className="mt-4 font-serif text-[clamp(2.5rem,6vw,4.4rem)] font-semibold leading-[1.03]">
            Seu momento favorito tem sabor de Mille&nbsp;Cuca.
          </h1>
          <p className="mt-4 text-[0.72rem] font-bold uppercase tracking-[0.32em] text-laranja">Cookies, croissants, café e alegria</p>
          <p className="mt-5 max-w-md leading-relaxed text-white/75">Cookies recheados, croissants e cafés em Bauru. Escolha pelo site, confirme o pedido e retire quentinho no balcão.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link to="/cardapio" className="btn h-12 border border-white px-7 text-white transition hover:bg-white hover:text-choco">Fazer meu pedido</Link>
            <Link to="/cardapio" className="btn h-12 px-4 text-white/85 underline-offset-4 hover:text-white hover:underline">Conhecer nosso cardápio <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
            {[
              [brand.instagramUrl, Instagram, 'Instagram @millecuca.bauru', true],
              [telHref, Phone, `Telefone ${brand.phone}`, false],
              [mapsUrl, MapPin, 'Abrir localização no Google Maps', true],
            ].map(([href, I, label, ext]) => {
              const Icon = I as typeof Phone;
              return (
                <a key={label as string} href={href as string} aria-label={label as string} {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="grid h-10 w-10 place-items-center rounded-full border border-white/30 text-white/85 transition hover:border-laranja hover:bg-laranja hover:text-white">
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
            <span className="ml-1 inline-flex items-center gap-2 text-xs text-white/70">
              <span className={`h-2 w-2 rounded-full ${open ? 'bg-[#5BD08A]' : 'bg-white/40'}`} /> {open ? 'Aberto agora' : 'Fechado agora'} · Seg a sáb, 9h às 18h30
            </span>
          </div>
        </div>

        <div className="relative min-w-0 animate-rise [animation-delay:120ms]">
          <ul ref={rail} className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:mx-0 lg:scroll-px-0 lg:px-0" aria-label="Destaques do cardápio">
            {(items.length ? items : Array.from({ length: 3 }, () => null)).map((p, i) => (
              <li key={p?.id ?? i} className="w-[68%] shrink-0 snap-start sm:w-[42%] lg:w-[calc((100%-2rem)/3)]">
                {p ? (
                  <article className="flex h-full flex-col overflow-hidden bg-white text-choco shadow-[0_18px_40px_-18px_rgba(0,0,0,.6)]">
                    <div className="relative aspect-[4/3.6] overflow-hidden bg-creme-2">
                      {p.image_url && <img src={asset(p.image_url)} alt={`${p.name} (imagem ilustrativa)`} loading={i < 3 ? 'eager' : 'lazy'} className="h-full w-full object-cover transition duration-500 hover:scale-105" />}
                      {p.badge && <span className="absolute left-2 top-2 bg-laranja px-2 py-0.5 text-[0.6rem] font-bold uppercase tracking-wider text-white">{p.badge}</span>}
                    </div>
                    <div className="flex flex-1 flex-col p-4">
                      <h3 className="font-serif text-lg font-semibold leading-tight text-laranja-deep">{p.name}</h3>
                      <p className="mt-1.5 line-clamp-3 flex-1 text-[0.8rem] leading-snug text-choco-2">{p.description || 'Consulte no cardápio.'}</p>
                      <p className={`mt-3 text-sm font-bold ${p.price == null ? 'text-choco-3' : ''}`}>{p.price == null ? 'Preço a confirmar' : brl(p.price)}</p>
                      {p.price != null && p.available ? (
                        <button type="button" onClick={() => (add(p.id), notify(`${p.name} no carrinho`))} className="mt-3 inline-flex items-center justify-between border-t border-linha pt-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-choco transition hover:text-laranja-deep" aria-label={`Adicionar ${p.name} ao pedido`}>
                          Adicionar <ArrowRight className="h-4 w-4" />
                        </button>
                      ) : (
                        <Link to="/cardapio" className="mt-3 inline-flex items-center justify-between border-t border-linha pt-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-choco transition hover:text-laranja-deep">
                          Ver no cardápio <ArrowRight className="h-4 w-4" />
                        </Link>
                      )}
                    </div>
                  </article>
                ) : (
                  <div className="aspect-[3/4.4] animate-pulse bg-white/10" />
                )}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex items-center justify-end gap-2 lg:mt-0">
            <button type="button" onClick={() => slide(-1)} aria-label="Destaques anteriores" className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-choco transition hover:bg-laranja hover:text-white lg:absolute lg:-left-5 lg:top-[38%]"><ChevronLeft className="h-5 w-5" /></button>
            <button type="button" onClick={() => slide(1)} aria-label="Próximos destaques" className="grid h-10 w-10 place-items-center rounded-full bg-white/90 text-choco transition hover:bg-laranja hover:text-white lg:absolute lg:-right-5 lg:top-[38%]"><ChevronRight className="h-5 w-5" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
