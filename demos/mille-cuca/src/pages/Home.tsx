import { ArrowRight, Clock, Coffee, Cookie, Instagram, Laptop, MapPin, Navigation, Phone, Wifi } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { brand, mapsEmbed, mapsUrl, openNow, telHref } from '../lib/brand';
import { asset } from '../lib/format';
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
  const open = openNow();

  return (
    <>
      {/* ------------------------------------------------ HERO (composição sobre "mesa" creme) */}
      <section className="paper relative overflow-hidden" aria-labelledby="hero-t">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <img src={asset('img/hero-cafe.webp')} alt="" className="absolute -left-12 -top-12 h-36 w-36 rounded-full object-cover shadow-lift sm:-left-10 sm:h-72 sm:w-72 lg:left-[2%] lg:top-[-30px] lg:h-80 lg:w-80" />
          <img src={asset('img/hero-croissant.webp')} alt="" className="absolute -bottom-14 -left-14 h-40 w-40 rounded-full object-cover shadow-lift sm:h-72 sm:w-72 lg:bottom-[-60px] lg:left-[4%] lg:h-[22rem] lg:w-[22rem]" />
          <img src={asset('img/hero-cinnamon.webp')} alt="" className="absolute -right-12 -top-12 h-36 w-36 rounded-full object-cover shadow-lift sm:-right-20 sm:-top-14 sm:h-64 sm:w-64 lg:right-[6%] lg:h-72 lg:w-72" />
          <img src={asset('img/hero-cookies.webp')} alt="" className="absolute -bottom-14 -right-14 h-40 w-40 rounded-full object-cover shadow-lift sm:h-80 sm:w-80 lg:bottom-[-40px] lg:right-[3%] lg:h-[24rem] lg:w-[24rem]" />
          <span className="absolute bottom-3 right-3 rounded-full bg-black/45 px-2 py-0.5 text-[0.6rem] text-white">Imagens ilustrativas</span>
        </div>
        <div className="relative mx-auto flex min-h-[640px] max-w-[640px] flex-col items-center justify-center px-6 py-32 sm:py-28 text-center lg:min-h-[640px]">
          <div className="absolute inset-x-6 inset-y-24 -z-0 rounded-[48px] bg-creme/80 blur-2xl sm:inset-x-0" aria-hidden />
          <div className="relative animate-rise">
            <p className="font-script text-[2rem] text-laranja sm:text-[2.4rem]">Bem-vindo à Mille Cuca</p>
            <h1 id="hero-t" className="mt-2 font-serif text-[clamp(2.4rem,6.5vw,4.2rem)] font-semibold leading-[1.05]">
              Seu momento favorito tem sabor de Mille Cuca.
            </h1>
            <p className="mx-auto mt-5 max-w-md text-[1.02rem] leading-relaxed text-choco-2">Cookies recheados, croissants e cafés em Bauru. Escolha, peça pelo site e retire quentinho no balcão.</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/cardapio" className="btn-laranja h-12 px-7">Fazer meu pedido</Link>
              <Link to="/cardapio" className="btn-line h-12 bg-white/70 px-7">Conhecer nosso cardápio</Link>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-1.5 text-xs font-semibold">
              <span className={`h-2 w-2 rounded-full ${open ? 'bg-verde' : 'bg-choco-3'}`} /> {open ? 'Aberto agora' : 'Fechado agora'} · Seg a sáb, 9h às 18h30
            </p>
          </div>
        </div>
      </section>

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
                <Link to={c.to} className="btn-choco mt-5 h-9 px-5 text-[0.68rem]">Saiba mais</Link>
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
