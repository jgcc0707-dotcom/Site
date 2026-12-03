import { ArrowRight, Clock, Coffee, Cookie, Instagram, Laptop, MapPin, Navigation, Phone, Wifi } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { brand, mapsEmbed, mapsUrl, openNow, telHref } from '../lib/brand';
import { asset, brl } from '../lib/format';
import { useStore } from '../state/store';
import { Tilt, usePointer } from '../components/fx3d';

/* Página inicial em "capítulos" que reagem à rolagem: abertura, vitrine de sabores, cinema, companhia, detalhes, visita e fechamento. */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Cookie em alta definição: recorte da foto original (≈1600–1900 px) e versão leve de 800 px; o navegador escolhe pela tela. */
const ck = (name: string, sizes: string) => ({ src: asset(`img/${name}.webp`), srcSet: `${asset(`img/${name}-800.webp`)} 800w, ${asset(`img/${name}.webp`)} 1800w`, sizes, decoding: 'async' as const });

/** Progresso 0→1 de uma seção. 'sticky': enquanto a parte fixa percorre a seção; 'view': da entrada à saída da tela. */
function useProgress<T extends HTMLElement>(mode: 'sticky' | 'view') {
  const ref = useRef<T>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const h = innerHeight;
        setP(mode === 'sticky' ? clamp(-r.top / Math.max(1, r.height - h)) : clamp((h - r.top) / (h + r.height)));
      });
    };
    on();
    addEventListener('scroll', on, { passive: true });
    addEventListener('resize', on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('scroll', on);
      removeEventListener('resize', on);
    };
  }, [mode]);
  return [ref, p] as const;
}

function Photo({ src, alt, className = '', style }: { src: string; alt: string; className?: string; style?: React.CSSProperties }) {
  return (
    <figure className={`relative m-0 overflow-hidden ${className}`} style={style}>
      <img src={asset(src)} alt={`${alt} (imagem ilustrativa)`} loading="lazy" className="h-full w-full object-cover" />
      <span className="tag-ilus">Imagem ilustrativa</span>
    </figure>
  );
}

const Label = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-[0.7rem] font-bold uppercase tracking-[0.34em] ${light ? 'text-laranja' : 'text-laranja-deep'}`}>{children}</p>
);

export default function Home() {
  return (
    <>
      <Abertura />
      <Vitrine />
      <Cinema />
      <Companhia />
      <Detalhes />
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
              <Tilt className="rounded-2xl"><Photo src="img/ambiente-3.webp" alt="Ambiente da cafeteria" className="aspect-[3/4] rounded-2xl" /></Tilt>
              <Tilt className="rounded-2xl"><Photo src="img/cappuccino.webp" alt="Cappuccino" className="aspect-[3/4] rounded-2xl" /></Tilt>
              <Tilt className="rounded-2xl"><Photo src="img/balcao.webp" alt="Balcão" className="aspect-[3/4] rounded-2xl" /></Tilt>
            </div>
            <div className="relative h-72 overflow-hidden rounded-2xl border border-linha bg-creme">
              <iframe title="Mapa: Mille Cuca Bauru" src={mapsEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="absolute inset-0 h-full w-full border-0" />
            </div>
          </div>
        </div>
      </section>

      <Fechamento />
    </>
  );
}

/* ================================================================ 1. ABERTURA — vídeo + tipografia gigante */
function Abertura() {
  const [ref, p] = useProgress<HTMLElement>('view');
  const open = openNow();
  const k = clamp((p - 0.5) * 2); // 0 no topo da página, 1 quando a abertura sai da tela
  const m = usePointer();
  return (
    <section ref={ref} className="relative -mt-[72px] flex min-h-[100svh] items-center overflow-hidden bg-[#120B08] text-white" aria-labelledby="hero-t">
      <IntroVideo />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_45%,rgba(18,11,8,.35),rgba(18,11,8,.88))]" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-[#120B08]" />

      <div className="relative mx-auto w-full max-w-[1280px] px-4 pb-16 pt-28 text-center sm:px-6">
        <div className="relative z-10 animate-rise"><Label light>Cafeteria · Bauru</Label></div>
        <div className="relative mx-auto mt-2 select-none [perspective:1200px]" aria-hidden>
          <div className="preserve-3d relative transition-transform duration-500 ease-out" style={{ transform: `rotateX(${-m.y * 7 + k * 28}deg) rotateY(${m.x * 11}deg) translateZ(${-k * 120}px)` }}>
          <img
            {...ck('ck-1', '(max-width: 640px) 70vw, 560px')}
            alt=""
            className="absolute left-1/2 top-1/2 w-[clamp(120px,33vw,420px)] drop-shadow-[0_30px_40px_rgba(0,0,0,.65)]"
            style={{ transform: `translate(-50%, -50%) translate(8%, ${6 - k * 40}%) translateZ(-90px) scale(${1.12 + k * 0.15})` }}
          />
          <p className="text-3d relative z-10 font-display text-[clamp(7.5rem,31vw,27rem)] leading-[0.82] tracking-[0.01em] text-creme" style={{ transform: `translateY(${k * 60}px) translateZ(40px)` }}>
            MILLE
          </p>
          <p className="absolute bottom-[4%] right-[2%] z-10 font-script text-[clamp(1.3rem,3.4vw,2.6rem)] leading-tight text-laranja [text-shadow:0_2px_12px_rgba(0,0,0,.6)] sm:right-[6%]" style={{ transform: 'translateZ(120px)' }}>Muito mais<br />que cookie.</p>
          </div>
        </div>
        <h1 id="hero-t" className="mx-auto mt-6 max-w-2xl animate-rise font-serif text-[clamp(1.6rem,3.6vw,2.6rem)] font-medium leading-tight [animation-delay:150ms]">
          Seu momento favorito tem sabor de Mille&nbsp;Cuca.
        </h1>
        <div className="mt-7 flex animate-rise flex-wrap justify-center gap-3 [animation-delay:250ms]">
          <Link to="/cardapio" className="btn-laranja h-12 px-7">Fazer meu pedido</Link>
          <Link to="/cardapio" className="btn h-12 border border-white/60 px-7 text-white transition hover:bg-white hover:text-choco">Conhecer nosso cardápio</Link>
        </div>
        <p className="mt-6 inline-flex items-center gap-2 text-xs text-white/70">
          <span className={`h-2 w-2 rounded-full ${open ? 'bg-[#5BD08A]' : 'bg-white/40'}`} /> {open ? 'Aberto agora' : 'Fechado agora'} · Seg a sáb, 9h às 18h30
        </p>
        <a href="#sabores" className="mx-auto mt-10 flex w-fit flex-col items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.3em] text-white/55 hover:text-white">
          Role para descobrir <span className="block h-7 w-4 rounded-full border border-current p-1"><span className="block h-1.5 w-full animate-cue rounded-full bg-current" /></span>
        </a>
      </div>
      <span className="absolute bottom-3 right-3 z-10 rounded-full bg-black/45 px-2 py-0.5 text-[0.6rem] text-white/80">Vídeo e imagem ilustrativos</span>
    </section>
  );
}

/* ================================================================ 2. VITRINE — "Eu me rendo ao…" (troca de sabor com a rolagem) */
const flavorIds = ['mille-kat', 'nutella', 'tri-choqui', 'doce-de-leite', 'marsh', 'tradicional'];
const cookieImg = ['ck-1', 'ck-2', 'ck-3'];

function Vitrine() {
  const { menu, add, notify } = useStore();
  const items = flavorIds.map((id) => menu?.products.find((p) => p.id === id)).filter((x): x is NonNullable<typeof x> => !!x);
  const n = Math.max(1, items.length);
  const [ref, p] = useProgress<HTMLElement>('sticky');
  const f = p * (n - 1);
  const idx = Math.round(f);
  const cur = items[idx];
  const lim = typeof window !== 'undefined' && innerWidth < 640 ? 0.6 : 1.5; // no celular, só o cookie do meio
  const m = usePointer();
  const go = (k: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + (k / (n - 1)) * (el.offsetHeight - innerHeight) + 2, behavior: 'smooth' });
  };
  return (
    <section id="sabores" ref={ref} className="paper relative scroll-mt-0 bg-creme" style={{ height: `${100 + (n - 1) * 55}vh` }} aria-labelledby="vit-t">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden px-4 pb-6 pt-20">
        <Label>Nossos cookies</Label>
        <h2 id="vit-t" className="text-3d-choco mt-2 text-center font-display text-[clamp(2.6rem,7.4vw,6rem)] leading-[0.95] text-choco">
          Eu me rendo ao{' '}
          {cur && <span key={cur.id} className="text-3d-laranja inline-block animate-swap text-laranja">{cur.name}</span>}
        </h2>

        <div className="preserve-3d relative mt-2 h-[min(56vw,360px)] w-full max-w-[1100px] [perspective:1100px]" style={{ transform: `rotateX(${-m.y * 6}deg) rotateY(${m.x * 8}deg)`, transition: 'transform .5s ease-out' }}>
          <span aria-hidden className="absolute left-1/2 top-[86%] h-8 w-[min(44vw,300px)] -translate-x-1/2 rounded-[50%] bg-choco/25 blur-xl" />
          {items.map((it, k) => {
            const o = k - f;
            const a = Math.abs(o);
            return (
              <img
                key={it.id}
                {...ck(cookieImg[k % cookieImg.length], '(max-width: 640px) 50vw, 330px')}
                alt={a < 0.5 ? `${it.name} (imagem ilustrativa)` : ''}
                aria-hidden={a >= 0.5}
                onClick={() => go(k)}
                className="absolute left-1/2 top-1/2 w-[min(50vw,330px)] cursor-pointer drop-shadow-[0_26px_30px_rgba(75,46,33,.35)] will-change-transform"
                style={{
                  transform: `translate(-50%,-50%) translateX(${o * 150}%) translateZ(${-a * 220 + (a < 0.5 ? 50 : 0)}px) rotateY(${-Math.max(-1, Math.min(1, o)) * 24}deg)`,
                  opacity: a > lim ? 0 : 1,
                  pointerEvents: a > lim ? 'none' : 'auto',
                  transition: 'opacity .3s',
                  zIndex: 10 - Math.round(a),
                }}
              />
            );
          })}
        </div>

        {cur && (
          <div key={cur.id} className="relative z-20 mt-1 max-w-md animate-swap text-center">
            <p className="text-sm text-choco-2">{cur.description}</p>
            <div className="mt-3 flex items-center justify-center gap-3">
              <span className="font-serif text-2xl font-semibold">{cur.price == null ? 'Preço a confirmar' : brl(cur.price)}</span>
              {cur.price != null && cur.available ? (
                <button type="button" className="btn-laranja h-11 px-5" onClick={() => (add(cur.id), notify(`${cur.name} no carrinho`))} aria-label={`Adicionar ${cur.name} ao pedido`}>
                  Adicionar
                </button>
              ) : (
                <Link to="/cardapio" className="btn-line h-11 px-5">Ver no cardápio</Link>
              )}
            </div>
          </div>
        )}

        <div className="relative z-20 mt-5 flex items-center gap-2" role="tablist" aria-label="Escolher sabor">
          {items.map((it, k) => (
            <button key={it.id} type="button" role="tab" aria-selected={k === idx} aria-label={it.name} onClick={() => go(k)} className={`h-2 rounded-full transition-all ${k === idx ? 'w-7 bg-laranja' : 'w-2 bg-choco/25 hover:bg-choco/50'}`} />
          ))}
        </div>
        <Link to="/cardapio" className="relative z-20 mt-4 inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-choco-2 hover:text-laranja-deep">Ver todos os sabores <ArrowRight className="h-3.5 w-3.5" /></Link>
        <span className="absolute bottom-3 right-3 rounded-full bg-black/40 px-2 py-0.5 text-[0.6rem] text-white">Imagens ilustrativas</span>
      </div>
    </section>
  );
}

/* ================================================================ 3. CINEMA — foto em tela cheia com zoom na rolagem */
function Cinema() {
  const [ref, p] = useProgress<HTMLElement>('view');
  return (
    <section ref={ref} className="relative flex min-h-[100svh] items-center overflow-hidden bg-black text-white [perspective:1200px]" aria-labelledby="cin-t">
      <img src={asset('img/hero-croissant.webp')} alt="Croissants (imagem ilustrativa)" loading="lazy" className="absolute inset-0 h-full w-full origin-bottom object-cover" style={{ transform: `rotateX(${(0.5 - p) * 22}deg) scale(${1.32 - p * 0.22}) translateY(${(p - 0.5) * -40}px)` }} />
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.82),rgba(0,0,0,.35)_60%,rgba(0,0,0,.15))] max-md:bg-[linear-gradient(180deg,rgba(0,0,0,.35),rgba(0,0,0,.8)_55%,rgba(0,0,0,.85))]" />
      <div className="relative mx-auto w-full max-w-[1180px] px-4 sm:px-6" style={{ opacity: clamp(p * 3 - 0.4), transform: `translateY(${(1 - clamp(p * 2)) * 40}px) translateZ(${(1 - clamp(p * 2)) * 160}px) rotateY(${(0.5 - p) * 10}deg)` }}>
        <Label light>Do forno</Label>
        <h2 id="cin-t" className="mt-3 max-w-xl font-serif [text-shadow:0_.04em_0_rgba(0,0,0,.5),0_.12em_.2em_rgba(0,0,0,.55)] text-[clamp(2.6rem,6.5vw,5.2rem)] font-medium leading-[1.02]">
          Croissant, café<br />e um tempo <em className="text-laranja">pra você.</em>
        </h2>
        <p className="mt-5 max-w-sm text-white/75">Croissant tradicional, de chocolate e cinnamon roll para acompanhar o cafezinho.</p>
        <Link to="/cardapio#forno" className="btn mt-8 h-11 border border-white/60 px-6 text-white hover:bg-white hover:text-choco">Ver os do forno <ArrowRight className="h-4 w-4" /></Link>
      </div>
      <span className="tag-ilus">Imagem ilustrativa</span>
    </section>
  );
}

/* ================================================================ 4. COMPANHIA — coworking com galeria que desliza */
function Companhia() {
  const [ref, p] = useProgress<HTMLElement>('view');
  const pics: [string, string][] = [
    ['img/ambiente-4.webp', 'Espaço para trabalhar'],
    ['img/ambiente-1.webp', 'Ambiente da cafeteria'],
    ['img/ambiente-2.webp', 'Mesa com café'],
    ['img/ambiente-3.webp', 'Salão'],
    ['img/hero-cafe.webp', 'Cafés'],
  ];
  return (
    <section id="coworking" ref={ref} className="relative scroll-mt-16 overflow-hidden bg-verde py-24 text-creme" aria-labelledby="cw-t">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
        <div>
          <Label light>2º andar · Coworking</Label>
          <h2 id="cw-t" className="mt-3 font-serif text-[clamp(2.6rem,6vw,4.8rem)] font-medium leading-[1.02]">Sabor em<br /><em className="text-laranja-soft">boa companhia.</em></h2>
        </div>
        <div>
          <p className="max-w-md text-creme/80">Uma sala reservada para fazer seu estudo, trabalho ou reunião — com café fresquinho e um cookie quentinho por perto.</p>
          <ul className="mt-5 grid max-w-md grid-cols-2 gap-3 text-sm">
            {[[Wifi, 'Wi-Fi'], [Clock, 'Seg a sáb, 9h às 18h30'], [Laptop, 'Estudo, trabalho e reuniões'], [Coffee, 'Café fresquinho']].map(([I, t]) => {
              const Icon = I as typeof Wifi;
              return <li key={t as string} className="flex items-center gap-2.5"><Icon className="h-4 w-4 text-laranja-soft" /> {t as string}</li>;
            })}
          </ul>
          <a href={telHref} className="btn-laranja mt-7">Reservar pelo telefone</a>
        </div>
      </div>
      <div className="mt-14 [perspective:1300px]">
        <div className="preserve-3d flex gap-4 pl-4 sm:pl-6" style={{ transform: `translateX(${(0.5 - p) * 40}%)` }}>
          {pics.map(([src, alt], i) => {
            const rel = i - (pics.length - 1) * clamp((p - 0.15) / 0.7); // posição relativa ao centro da tela
            return (
              <div key={src} className="preserve-3d shrink-0" style={{ transform: `rotateY(${clamp(rel, -2, 2) * -16}deg) translateZ(${-Math.abs(clamp(rel, -2, 2)) * 50}px)` }}>
                <Tilt className="rounded-2xl" max={8}>
                  <Photo src={src} alt={alt} className={`rounded-2xl shadow-[0_30px_50px_-20px_rgba(0,0,0,.6)] ${i % 2 ? 'mt-10 h-[min(52vw,300px)] w-[min(70vw,360px)]' : 'h-[min(60vw,360px)] w-[min(80vw,460px)]'}`} />
                </Tilt>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 5. DETALHES — imagem fixa que troca a cada passo */
const passos = [
  { img: 'img/hero-cookies.webp', icon: Cookie, t: 'Cookies clássicos e recheados', d: 'Do Mille Tradicional ao Mille Nutella — e tem versão vegana, o Zero a Cem.' },
  { img: 'img/croissant-choc.webp', icon: Cookie, t: 'Do forno para a mesa', d: 'Croissant tradicional, croissant de chocolate e cinnamon roll.' },
  { img: 'img/cappuccino.webp', icon: Coffee, t: 'Cafés e bebidas geladas', d: 'Espresso, café coado, cappuccino de doce de leite, iced coffee e matcha.' },
  { img: 'img/ambiente-2.webp', icon: Laptop, t: 'Um lugar para ficar', d: 'Ambiente climatizado, Wi-Fi e uma sala reservada no 2º andar.' },
];

function Detalhes() {
  const [ref, p] = useProgress<HTMLElement>('sticky');
  const n = passos.length;
  const idx = Math.min(n - 1, Math.floor(p * n));
  const m = usePointer();
  return (
    <section id="experiencia" ref={ref} className="relative bg-white" style={{ height: `${100 + (n - 1) * 60}vh` }} aria-labelledby="det-t">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-4 pt-16 sm:px-6">
        <div className="mx-auto w-full max-w-[1080px]">
          <h2 id="det-t" className="text-center font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-medium">O segredo está nos <em className="text-laranja-deep">detalhes.</em></h2>
          <div className="mt-8 grid items-center gap-6 md:mt-12 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
            {/* prisma 3D: cada face é uma foto; gira 90° a cada passo da rolagem */}
            <div className="relative mx-auto h-[calc(var(--w)*1.25)] w-[var(--w)] [--w:min(56vw,380px)] [perspective:1400px]">
              <div className="preserve-3d absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(.2,.8,.2,1)]" style={{ transform: `translateZ(calc(var(--w) / -2)) rotateY(${-idx * 90 + (m.x * 10)}deg) rotateX(${-m.y * 6}deg)` }}>
                {passos.map((s, k) => (
                  <figure key={s.img} className="absolute inset-0 m-0 overflow-hidden rounded-[22px] [backface-visibility:hidden]" style={{ transform: `rotateY(${k * 90}deg) translateZ(calc(var(--w) / 2))` }}>
                    <img src={asset(s.img)} alt={k === idx ? `${s.t} (imagem ilustrativa)` : ''} aria-hidden={k !== idx} loading="lazy" className="h-full w-full object-cover" />
                    <span className="tag-ilus">Imagem ilustrativa</span>
                  </figure>
                ))}
              </div>
              <span aria-hidden className="absolute -bottom-8 left-1/2 h-8 w-[90%] -translate-x-1/2 rounded-[50%] bg-choco/25 blur-xl" />
            </div>
            <div className="text-center md:text-left">
              <ol className="space-y-1">
                {passos.map((s, k) => (
                  <li key={s.t} className={`transition-all duration-500 ${k === idx ? 'opacity-100' : 'opacity-35 max-md:hidden'}`}>
                    <div className={`flex items-center justify-center gap-3 py-2 md:justify-start ${k === idx ? '' : 'md:py-1'}`}>
                      <span className="font-display text-xl text-laranja">0{k + 1}</span>
                      <h3 className={`font-serif font-semibold transition-all ${k === idx ? 'text-2xl md:text-3xl' : 'text-lg'}`}>{s.t}</h3>
                    </div>
                    {k === idx && <p className="animate-swap pb-2 text-choco-2 md:pl-9">{s.d}</p>}
                  </li>
                ))}
              </ol>
              <div className="mt-6 flex justify-center gap-1.5 md:justify-start md:pl-9" aria-hidden>
                {passos.map((_, k) => <span key={k} className={`h-1.5 rounded-full transition-all ${k === idx ? 'w-6 bg-laranja' : 'w-1.5 bg-choco/20'}`} />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 7. FECHAMENTO */
function Fechamento() {
  const [ref, p] = useProgress<HTMLElement>('view');
  const m = usePointer();
  return (
    <section ref={ref} className="relative overflow-hidden bg-[#120B08] py-28 text-center text-white [perspective:1000px]" aria-labelledby="fim-t">
      <img aria-hidden {...ck('ck-2', '320px')} alt="" className="pointer-events-none absolute -left-20 top-6 w-64 drop-shadow-[0_30px_30px_rgba(0,0,0,.6)] transition-transform duration-500 ease-out sm:w-80" style={{ transform: `translate3d(${m.x * -30}px, ${(0.5 - p) * 80 + m.y * -20}px, 80px)` }} />
      <img aria-hidden {...ck('ck-1', '384px')} alt="" className="pointer-events-none absolute -bottom-16 -right-16 w-72 drop-shadow-[0_30px_30px_rgba(0,0,0,.6)] transition-transform duration-500 ease-out sm:w-96" style={{ transform: `translate3d(${m.x * -45}px, ${(p - 0.5) * 80 + m.y * -30}px, 140px)` }} />
      <div className="preserve-3d relative mx-auto max-w-3xl px-4 transition-transform duration-500 ease-out" style={{ transform: `rotateX(${-m.y * 8 + (0.5 - p) * 20}deg) rotateY(${m.x * 12}deg)` }}>
        <Label light>Mille Cuca Bauru</Label>
        <h2 id="fim-t" className="text-3d mt-3 font-display text-[clamp(3rem,10vw,7.5rem)] leading-[0.9]" style={{ transform: 'translateZ(60px)' }}>Cookie sempre é<br /><span className="text-3d-laranja text-laranja">uma boa ideia.</span></h2>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/cardapio" className="btn-laranja h-12 px-8">Fazer meu pedido</Link>
          <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn h-12 border border-white/50 px-6 text-white hover:bg-white hover:text-choco"><Instagram className="h-4 w-4" /> {brand.instagram}</a>
        </div>
      </div>
      <span className="absolute bottom-3 left-3 rounded-full bg-black/45 px-2 py-0.5 text-[0.6rem] text-white/80">Imagens ilustrativas</span>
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
