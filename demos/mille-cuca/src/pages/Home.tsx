import { ArrowRight, ChevronLeft, ChevronRight, Clock, Cookie, Croissant, IceCreamCone, Instagram, MapPin, Navigation, Plus, ShoppingBag, Smile, Store, Wallet } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { brand, mapsEmbed, mapsUrl, openNow } from '../lib/brand';
import { asset, brl } from '../lib/format';
import { useStore } from '../state/store';
import { Tilt } from '../components/fx3d';

/* Página inicial no modelo escuro de cafeteria: hero com texto + imagem, "sobre", carrossel de favoritos,
   faixa de vantagens e visita. Preços e produtos vêm do cardápio (painel). */

const hours = brand.hours.map(([d, h]) => `${d}, ${h}`).join(' · ');
const caramel = 'text-[#E0A46E]';

const Script = ({ children }: { children: React.ReactNode }) => <p className={`font-script text-[1.35rem] leading-none sm:text-2xl ${caramel}`}>{children}</p>;

/** Surge suavemente ao entrar na tela. */
function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { rootMargin: '0px 0px -8% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-[#120B08] text-creme">
      <Hero />
      <Sobre />
      <Favoritos />
      <Vantagens />
      <Visite />
    </div>
  );
}

/* ================================================================ HERO */
function Hero() {
  const open = openNow();
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-t">
      <div aria-hidden className="grain pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto grid min-h-[calc(100svh-72px)] max-w-[1180px] items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
        <div className="relative z-10 order-2 text-center lg:order-1 lg:text-left">
          <div className="animate-rise"><Script>Cookie. Café. Croissant.</Script></div>
          <h1 id="hero-t" className="mt-4 animate-rise font-serif text-[clamp(2.4rem,5.6vw,4.4rem)] font-medium leading-[1.04] [animation-delay:100ms]">
            Seu momento favorito tem sabor de <span className={caramel}>Mille&nbsp;Cuca.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-md animate-rise text-creme/65 [animation-delay:180ms] lg:mx-0">Cookies clássicos e recheados, croissants, gelatos e bebidas geladas em {brand.city}. Peça pelo site e retire na loja.</p>
          <div className="mt-8 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:250ms] lg:justify-start">
            <Link to="/cardapio" className="btn-laranja h-12 px-7">Fazer meu pedido <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/cardapio" className="btn h-12 border border-creme/30 px-7 text-creme transition hover:border-creme hover:bg-creme hover:text-choco">Conhecer o cardápio</Link>
          </div>
          <ul className="mt-10 flex animate-rise flex-wrap justify-center gap-x-7 gap-y-4 text-left text-[0.78rem] text-creme/70 [animation-delay:320ms] lg:justify-start">
            {[[Clock, 'Aberto', 'todos os dias'], [ShoppingBag, 'Peça pelo', 'site'], [Store, 'Retire', 'na loja']].map(([I, a, b]) => {
              const Icon = I as typeof Clock;
              return (
                <li key={a as string} className="flex items-center gap-2.5">
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-[#E0A46E]/40 text-[#E0A46E]"><Icon className="h-4 w-4" /></span>
                  <span className="leading-tight">{a as string}<br />{b as string}</span>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 inline-flex items-center gap-2 text-xs text-creme/55">
            <span className={`h-2 w-2 rounded-full ${open ? 'bg-[#5BD08A]' : 'bg-creme/30'}`} /> {open ? 'Aberto agora' : 'Fechado agora'} · {hours}
          </p>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-[560px] lg:order-2">
          <div className="relative aspect-square overflow-hidden rounded-full [mask-image:radial-gradient(closest-side,#000_70%,transparent)]">
            <IntroVideo />
          </div>
          <span className="absolute bottom-6 right-6 rounded-full bg-black/50 px-2 py-0.5 text-[0.6rem] text-white/80">Vídeo ilustrativo</span>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ SOBRE */
function Sobre() {
  const feats: [typeof Cookie, string][] = [
    [Cookie, 'Cookies clássicos, recheados e vegano'],
    [Croissant, 'Croissants franceses'],
    [IceCreamCone, 'Gelato com cookie'],
    [Smile, 'Espaço kids'],
  ];
  return (
    <section id="sobre" className="scroll-mt-20 border-t border-white/5" aria-labelledby="sobre-t">
      <div className="mx-auto grid max-w-[1180px] items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <figure className="relative m-0 overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_rgba(0,0,0,.8)]">
            <img src={asset('img/hero-cookies.webp')} alt="Cookies (imagem ilustrativa)" loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <span className="tag-ilus">Imagem ilustrativa</span>
          </figure>
        </Reveal>
        <Reveal delay={120}>
          <Script>Sobre nós</Script>
          <h2 id="sobre-t" className="mt-3 font-serif text-[clamp(2rem,4.2vw,3.2rem)] font-medium leading-tight">Muito mais que <span className={caramel}>cookie.</span></h2>
          <p className="mt-5 max-w-md text-creme/65">Na Mille Cuca {brand.city} tem cookie, café, croissant e sanduíche — para aproveitar na loja, levar para casa ou pedir pelo site.</p>
          <ul className="mt-6 space-y-3 text-sm text-creme/80">
            {feats.map(([Icon, t]) => (
              <li key={t} className="flex items-center gap-3"><span className="grid h-8 w-8 place-items-center rounded-full border border-[#E0A46E]/35 text-[#E0A46E]"><Icon className="h-4 w-4" /></span>{t}</li>
            ))}
          </ul>
          <Link to="/cardapio" className="btn mt-8 h-11 bg-[#9C6B45] px-6 text-white transition hover:bg-[#B27D53]">Ver cardápio <ArrowRight className="h-4 w-4" /></Link>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================ FAVORITOS (carrossel) */
const favIds = ['duolate', 'nutella', 'doce-de-leite', 'pistache', 'gelato-recheado', 'croissant-chocolat', 'iced-matcha-latte', 'caramelado'];

function Favoritos() {
  const { menu, add, notify } = useStore();
  const items = favIds.map((id) => menu?.products.find((p) => p.id === id && p.active)).filter((x): x is NonNullable<typeof x> => !!x);
  const track = useRef<HTMLUListElement>(null);
  const slide = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 600), behavior: 'smooth' });
  };
  return (
    <section id="destaques" className="scroll-mt-20 border-t border-white/5 py-20" aria-labelledby="fav-t">
      <div className="mx-auto max-w-[1180px] px-4 text-center sm:px-6">
        <Script>Os favoritos</Script>
        <h2 id="fav-t" className="mt-2 font-serif text-[clamp(2rem,4.2vw,3rem)] font-medium">Mais pedidos</h2>
        <span aria-hidden className="mx-auto mt-4 flex w-40 items-center gap-2 text-[#E0A46E]/60"><span className="h-px flex-1 bg-current" /><Cookie className="h-3.5 w-3.5" /><span className="h-px flex-1 bg-current" /></span>
      </div>
      <div className="relative mx-auto mt-10 max-w-[1240px] px-4 sm:px-12">
        <button type="button" onClick={() => slide(-1)} aria-label="Anteriores" className="absolute left-1 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#120B08]/80 text-creme hover:border-[#E0A46E] sm:grid"><ChevronLeft className="h-5 w-5" /></button>
        <button type="button" onClick={() => slide(1)} aria-label="Próximos" className="absolute right-1 top-1/2 z-10 hidden h-10 w-10 -translate-y-1/2 place-items-center rounded-full border border-white/15 bg-[#120B08]/80 text-creme hover:border-[#E0A46E] sm:grid"><ChevronRight className="h-5 w-5" /></button>
        <ul ref={track} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {items.map((p) => {
            const ok = p.available && p.price != null;
            return (
              <li key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[calc((100%-2rem)/3)] lg:w-[calc((100%-3rem)/4)]">
                <Tilt className="h-full rounded-2xl" max={6}>
                  <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1C130F] p-3 text-left">
                    <div className="relative aspect-square overflow-hidden rounded-xl bg-white">
                      {p.image_url && <img src={asset(p.image_url)} alt={p.name} loading="lazy" className="h-full w-full object-cover" />}
                      {p.badge && <span className="absolute left-2 top-2 rounded-full bg-laranja px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-[0.06em] text-white">{p.badge}</span>}
                    </div>
                    <h3 className="mt-3 font-serif text-lg font-semibold leading-snug">{p.name}</h3>
                    <p className="mt-1 line-clamp-2 text-[0.8rem] leading-snug text-creme/55">{p.description}</p>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <span className="font-bold">{p.price == null ? 'Preço a confirmar' : brl(p.price)}</span>
                      <button type="button" disabled={!ok} onClick={() => (add(p.id), notify(`${p.name} no carrinho`))} aria-label={`Adicionar ${p.name} ao pedido`} className="grid h-9 w-9 place-items-center rounded-lg border border-[#E0A46E]/50 text-[#E0A46E] transition hover:bg-[#E0A46E] hover:text-[#120B08] disabled:opacity-40">
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                </Tilt>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-8 text-center">
        <Link to="/cardapio" className="btn h-11 border border-creme/25 px-6 text-creme transition hover:border-creme">Ver cardápio completo <ArrowRight className="h-4 w-4" /></Link>
      </p>
    </section>
  );
}

/* ================================================================ VANTAGENS */
function Vantagens() {
  const v: [typeof Clock, string, string][] = [
    [ShoppingBag, 'Pedido pelo site', 'Sem precisar de aplicativo'],
    [Store, 'Retire na loja', brand.address],
    [Clock, 'Todos os dias', '9h às 18h30'],
    [Wallet, 'Pague na retirada', 'Confira as formas no pedido'],
  ];
  return (
    <section className="px-4 sm:px-6" aria-label="Vantagens">
      <ul className="mx-auto grid max-w-[1180px] gap-6 rounded-2xl border border-white/10 bg-[#1C130F] px-6 py-7 sm:grid-cols-2 lg:grid-cols-4">
        {v.map(([Icon, t, d]) => (
          <li key={t} className="flex items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#E0A46E]/40 text-[#E0A46E]"><Icon className="h-5 w-5" /></span>
            <span><b className="block text-sm">{t}</b><span className="text-xs text-creme/55">{d}</span></span>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ================================================================ VISITE */
function Visite() {
  return (
    <section id="contato" className="scroll-mt-20" aria-labelledby="vis-t">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <Reveal>
          <Script>Venha nos visitar</Script>
          <h2 id="vis-t" className="mt-3 font-serif text-[clamp(2rem,4.2vw,3rem)] font-medium leading-tight">Te esperamos em <span className={caramel}>{brand.city}.</span></h2>
          <ul className="mt-7 space-y-4 text-sm text-creme/80">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E0A46E]" /><span><b className="block text-base text-creme">{brand.address}</b>{brand.district}</span></li>
            <li className="flex gap-3"><Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#E0A46E]" /><span>{hours}</span></li>
            <li className="flex gap-3"><Instagram className="mt-0.5 h-5 w-5 shrink-0 text-[#E0A46E]" /><a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-[#E0A46E]">{brand.instagram}</a></li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="btn-laranja h-12 px-6"><Navigation className="h-4 w-4" /> Abrir no Google Maps</a>
            <Link to="/cardapio" className="btn h-12 border border-creme/25 px-6 text-creme hover:border-creme">Fazer pedido</Link>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative h-80 overflow-hidden rounded-2xl border border-white/10 lg:h-[420px]">
            <iframe title={`Mapa: ${brand.name}`} src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0 [filter:grayscale(.3)_contrast(1.05)]" />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Vídeo de fundo da introdução: sem som, em loop; versão menor no celular; respeita "reduzir movimento". */
function IntroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | null>(null);
  const [still, setStill] = useState(false);
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setStill(true);
    setSrc(asset(innerWidth < 768 ? 'video/intro-720.mp4' : 'video/intro.mp4'));
  }, []);
  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    v.muted = true;
    v.play().catch(() => setStill(true)); // economia de dados/bateria: fica a imagem parada
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()));
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  return (
    <>
      <video
        ref={ref}
        src={src ?? undefined}
        poster={asset('img/intro-poster.jpg')}
        muted
        loop
        playsInline
        autoPlay={!still}
        preload="auto"
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_45%]"
      />
          </>
  );
}
