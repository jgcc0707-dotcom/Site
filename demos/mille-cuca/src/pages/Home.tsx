import { ArrowRight, Clock, Coffee, Cookie, Instagram, Laptop, MapPin, Navigation, Phone, Wifi } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { brand, mapsEmbed, mapsUrl, openNow, telHref } from '../lib/brand';
import { asset, brl } from '../lib/format';
import { useStore } from '../state/store';

/* Página inicial no estilo "detalhes": fundo claro, título em serifa com destaque laranja,
   foto em card arredondado de um lado e texto/lista numerada do outro. */

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));

/** Cookie em alta definição: recorte da foto original (≈1600–1900 px) e versão leve de 800 px; o navegador escolhe pela tela. */
const ck = (name: string, sizes: string) => ({ src: asset(`img/${name}.webp`), srcSet: `${asset(`img/${name}-800.webp`)} 800w, ${asset(`img/${name}.webp`)} 1800w`, sizes, decoding: 'async' as const });

/** Progresso 0→1 enquanto a parte fixa (sticky) percorre a seção. */
function useSticky<T extends HTMLElement>() {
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
        setP(clamp(-r.top / Math.max(1, r.height - innerHeight)));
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
  }, []);
  return [ref, p] as const;
}

/** Leva o leitor até o passo k de uma seção fixa. */
function goStep(el: HTMLElement | null, k: number, n: number) {
  if (!el) return;
  const top = el.getBoundingClientRect().top + scrollY;
  scrollTo({ top: top + ((k + 0.5) / n) * (el.offsetHeight - innerHeight), behavior: 'smooth' });
}

/** Surge suavemente ao entrar na tela. */
function Reveal({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setOn(true), io.disconnect()), { rootMargin: '0px 0px -10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${on ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => <p className="text-[0.7rem] font-bold uppercase tracking-[0.3em] text-laranja-deep">{children}</p>;

/** Título de seção: serifa, centralizado, com a última parte em itálico laranja. */
const Title = ({ id, children, as: Tag = 'h2' }: { id: string; children: React.ReactNode; as?: 'h1' | 'h2' }) => (
  <Tag id={id} className="text-center font-serif text-[clamp(1.9rem,4.4vw,3rem)] font-medium leading-tight [&_em]:text-laranja-deep">{children}</Tag>
);

/** Card de foto com cantos arredondados e sombra suave no chão. */
function Card({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative mx-auto w-[min(72vw,380px)] ${className}`}>
      <span aria-hidden className="absolute -bottom-8 left-1/2 h-8 w-[90%] -translate-x-1/2 rounded-[50%] bg-choco/20 blur-xl" />
      <div className="relative aspect-[4/5] overflow-hidden rounded-[22px] bg-creme-2 shadow-card">{children}</div>
    </div>
  );
}

function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <figure className={`relative m-0 overflow-hidden ${className}`}>
      <img src={asset(src)} alt={`${alt} (imagem ilustrativa)`} loading="lazy" className="h-full w-full object-cover" />
      <span className="tag-ilus">Imagem ilustrativa</span>
    </figure>
  );
}

const Ilus = ({ children = 'Imagem ilustrativa' }: { children?: string }) => <span className="tag-ilus">{children}</span>;

/** Lista numerada 01, 02… com o passo atual em destaque (igual à seção "detalhes"). */
function Steps({ items, idx, onPick }: { items: { t: string; body: React.ReactNode }[]; idx: number; onPick?: (k: number) => void }) {
  return (
    <div className="text-center md:text-left">
      <ol className="space-y-1">
        {items.map((s, k) => (
          <li key={s.t} className={`transition-all duration-500 ${k === idx ? 'opacity-100' : 'opacity-35 hover:opacity-70 max-md:hidden'}`}>
            <button type="button" tabIndex={onPick ? 0 : -1} onClick={() => onPick?.(k)} className={`flex w-full items-center justify-center gap-3 py-2 text-left md:justify-start ${k === idx ? '' : 'md:py-1'} ${onPick ? 'cursor-pointer' : 'cursor-default'}`}>
              <span className="font-display text-xl text-laranja">{String(k + 1).padStart(2, '0')}</span>
              <h3 className={`font-serif font-semibold transition-all ${k === idx ? 'text-2xl md:text-3xl' : 'text-lg'}`}>{s.t}</h3>
            </button>
            {k === idx && <div className="animate-swap pb-2 text-choco-2 md:pl-9">{s.body}</div>}
          </li>
        ))}
      </ol>
      <div className="mt-6 flex justify-center gap-1.5 md:justify-start md:pl-9" aria-hidden>
        {items.map((_, k) => <span key={k} className={`h-1.5 rounded-full transition-all ${k === idx ? 'w-6 bg-laranja' : 'w-1.5 bg-choco/20'}`} />)}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Abertura />
      <Vitrine />
      <Forno />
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

      <Fechamento />
    </>
  );
}

/* ================================================================ 1. ABERTURA */
function Abertura() {
  const open = openNow();
  return (
    <section className="bg-white px-4 pb-20 pt-12 sm:px-6 md:pt-16" aria-labelledby="hero-t">
      <div className="mx-auto w-full max-w-[1080px]">
        <Reveal>
          <Title id="hero-t" as="h1">Seu momento favorito tem sabor de <em>Mille&nbsp;Cuca.</em></Title>
        </Reveal>
        <div className="mt-10 grid items-center gap-12 md:mt-14 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <Reveal delay={100}>
            <Card>
              <IntroVideo />
              <Ilus>Vídeo ilustrativo</Ilus>
            </Card>
          </Reveal>
          <Reveal delay={200} className="text-center md:text-left">
            <Label>Cafeteria · Bauru</Label>
            <p className="mx-auto mt-4 max-w-md text-lg text-choco-2 md:mx-0">Cookies recheados, croissants e cafés para começar bem o dia. Peça pelo site e retire na loja.</p>
            <ul className="mx-auto mt-6 max-w-md space-y-2 text-left md:mx-0">
              {[[Cookie, 'Cookies clássicos, recheados e vegano'], [Coffee, 'Cafés quentes e bebidas geladas'], [Laptop, 'Sala reservada no 2º andar']].map(([I, t]) => {
                const Icon = I as typeof Cookie;
                return <li key={t as string} className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-laranja-soft text-laranja-deep"><Icon className="h-4 w-4" /></span> {t as string}</li>;
              })}
            </ul>
            <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
              <Link to="/cardapio" className="btn-laranja h-12 px-7">Fazer meu pedido</Link>
              <Link to="/cardapio" className="btn-line h-12 px-7">Ver cardápio</Link>
            </div>
            <p className="mt-6 inline-flex items-center gap-2 text-xs text-choco-3">
              <span className={`h-2 w-2 rounded-full ${open ? 'bg-[#3DAA6A]' : 'bg-choco/30'}`} /> {open ? 'Aberto agora' : 'Fechado agora'} · Seg a sáb, 9h às 18h30
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 2. VITRINE — sabores mudam com a rolagem */
const flavorIds = ['mille-kat', 'nutella', 'tri-choqui', 'doce-de-leite', 'marsh', 'tradicional'];
const cookieImg = ['ck-1', 'ck-2', 'ck-3'];

function Vitrine() {
  const { menu, add, notify } = useStore();
  const items = flavorIds.map((id) => menu?.products.find((p) => p.id === id)).filter((x): x is NonNullable<typeof x> => !!x);
  const n = Math.max(1, items.length);
  const [ref, p] = useSticky<HTMLElement>();
  const idx = Math.min(n - 1, Math.floor(p * n));
  const cur = items[idx];
  return (
    <section id="sabores" ref={ref} className="paper relative scroll-mt-0" style={{ height: `${100 + (n - 1) * 45}vh` }} aria-labelledby="vit-t">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-4 pt-16 sm:px-6">
        <div className="mx-auto w-full max-w-[1080px]">
          <Title id="vit-t">Eu me rendo ao {cur ? <em key={cur.id} className="inline-block animate-swap">{cur.name}.</em> : <em>cookie.</em>}</Title>
          <div className="mt-8 grid items-center gap-6 md:mt-12 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
            <Card className="w-[min(56vw,380px)]">
              <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_45%,#FFF8EE,#EFE2D0)]" />
              {items.map((it, k) => (
                <img
                  key={it.id}
                  {...ck(cookieImg[k % cookieImg.length], '(max-width: 640px) 50vw, 330px')}
                  alt={k === idx ? `${it.name} (imagem ilustrativa)` : ''}
                  aria-hidden={k !== idx}
                  className="absolute left-1/2 top-1/2 w-[80%] drop-shadow-[0_22px_24px_rgba(75,46,33,.32)] transition-[opacity,transform] duration-700 ease-out"
                  style={{ opacity: k === idx ? 1 : 0, transform: `translate(-50%,-50%) scale(${k === idx ? 1 : 0.9})` }}
                />
              ))}
              <Ilus />
            </Card>
            <Steps
              idx={idx}
              onPick={(k) => goStep(ref.current, k, n)}
              items={items.map((it) => ({
                t: it.name,
                body: (
                  <>
                    <p>{it.description}</p>
                    <div className="mt-3 flex items-center justify-center gap-3 md:justify-start">
                      <span className="font-serif text-xl font-semibold text-choco">{it.price == null ? 'Preço a confirmar' : brl(it.price)}</span>
                      {it.price != null && it.available ? (
                        <button type="button" className="btn-laranja h-10 px-5" onClick={() => (add(it.id), notify(`${it.name} no carrinho`))} aria-label={`Adicionar ${it.name} ao pedido`}>Adicionar</button>
                      ) : (
                        <Link to="/cardapio" className="btn-line h-10 px-5">Ver no cardápio</Link>
                      )}
                    </div>
                  </>
                ),
              }))}
            />
          </div>
          <p className="mt-6 text-center md:mt-8">
            <Link to="/cardapio" className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.18em] text-choco-2 hover:text-laranja-deep">Ver todos os sabores <ArrowRight className="h-3.5 w-3.5" /></Link>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 3. FORNO */
function Forno() {
  return (
    <section className="bg-white px-4 py-24 sm:px-6" aria-labelledby="forno-t">
      <div className="mx-auto w-full max-w-[1080px]">
        <Reveal><Title id="forno-t">Croissant, café e um tempo <em>pra você.</em></Title></Reveal>
        <div className="mt-10 grid items-center gap-12 md:mt-14 md:grid-cols-[1.1fr_0.9fr] md:gap-14">
          <Reveal className="order-2 text-center md:order-1 md:text-left">
            <Label>Do forno</Label>
            <p className="mx-auto mt-4 max-w-md text-lg text-choco-2 md:mx-0">Croissant tradicional, croissant de chocolate e cinnamon roll para acompanhar o cafezinho.</p>
            <Link to="/cardapio#forno" className="btn-choco mt-8 h-12 px-7">Ver os do forno <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
          <Reveal delay={120} className="order-1 md:order-2">
            <Card>
              <img src={asset('img/hero-croissant.webp')} alt="Croissants (imagem ilustrativa)" loading="lazy" className="h-full w-full object-cover" />
              <Ilus />
            </Card>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 4. COMPANHIA — coworking */
function Companhia() {
  const feats: [typeof Wifi, string][] = [[Wifi, 'Wi-Fi'], [Clock, 'Seg a sáb, 9h às 18h30'], [Laptop, 'Estudo, trabalho e reuniões'], [Coffee, 'Café fresquinho por perto']];
  return (
    <section id="coworking" className="scroll-mt-16 bg-creme px-4 py-24 sm:px-6" aria-labelledby="cw-t">
      <div className="mx-auto w-full max-w-[1080px]">
        <Reveal><Title id="cw-t">Sabor em <em>boa companhia.</em></Title></Reveal>
        <div className="mt-10 grid items-center gap-12 md:mt-14 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <Reveal>
            <Card>
              <img src={asset('img/ambiente-4.webp')} alt="Espaço para trabalhar (imagem ilustrativa)" loading="lazy" className="h-full w-full object-cover" />
              <Ilus />
            </Card>
          </Reveal>
          <Reveal delay={120} className="text-center md:text-left">
            <Label>2º andar · Coworking</Label>
            <p className="mx-auto mt-4 max-w-md text-lg text-choco-2 md:mx-0">Uma sala reservada para seu estudo, trabalho ou reunião — com café fresquinho e um cookie quentinho por perto.</p>
            <ol className="mx-auto mt-6 max-w-md space-y-3 text-left md:mx-0">
              {feats.map(([Icon, t], k) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="w-7 font-display text-xl text-laranja">{String(k + 1).padStart(2, '0')}</span>
                  <Icon className="h-4 w-4 text-choco-3" />
                  <span className="font-serif text-lg font-semibold">{t}</span>
                </li>
              ))}
            </ol>
            <a href={telHref} className="btn-laranja mt-8 h-12 px-7"><Phone className="h-4 w-4" /> Reservar pelo telefone</a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 5. DETALHES — imagem fixa que troca a cada passo */
const passos = [
  { img: 'img/hero-cookies.webp', t: 'Cookies clássicos e recheados', d: 'Do Mille Tradicional ao Mille Nutella — e tem versão vegana, o Zero a Cem.' },
  { img: 'img/croissant-choc.webp', t: 'Do forno para a mesa', d: 'Croissant tradicional, croissant de chocolate e cinnamon roll.' },
  { img: 'img/cappuccino.webp', t: 'Cafés e bebidas geladas', d: 'Espresso, café coado, cappuccino de doce de leite, iced coffee e matcha.' },
  { img: 'img/ambiente-2.webp', t: 'Um lugar para ficar', d: 'Ambiente climatizado, Wi-Fi e uma sala reservada no 2º andar.' },
];

function Detalhes() {
  const [ref, p] = useSticky<HTMLElement>();
  const n = passos.length;
  const idx = Math.min(n - 1, Math.floor(p * n));
  return (
    <section id="experiencia" ref={ref} className="relative bg-white" style={{ height: `${100 + (n - 1) * 60}vh` }} aria-labelledby="det-t">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden px-4 pt-16 sm:px-6">
        <div className="mx-auto w-full max-w-[1080px]">
          <Title id="det-t">O segredo está nos <em>detalhes.</em></Title>
          <div className="mt-8 grid items-center gap-6 md:mt-12 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
            <Card className="w-[min(56vw,380px)]">
              {passos.map((s, k) => (
                <img key={s.img} src={asset(s.img)} alt={k === idx ? `${s.t} (imagem ilustrativa)` : ''} aria-hidden={k !== idx} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700" style={{ opacity: k === idx ? 1 : 0, transform: k === idx ? 'scale(1)' : 'scale(1.06)' }} />
              ))}
              <Ilus />
            </Card>
            <Steps idx={idx} onPick={(k) => goStep(ref.current, k, n)} items={passos.map((s) => ({ t: s.t, body: <p>{s.d}</p> }))} />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================ 7. FECHAMENTO */
function Fechamento() {
  return (
    <section className="bg-white px-4 py-24 text-center sm:px-6" aria-labelledby="fim-t">
      <Reveal className="mx-auto max-w-2xl">
        <img aria-hidden {...ck('ck-1', '160px')} alt="" loading="lazy" className="mx-auto w-32 drop-shadow-[0_18px_20px_rgba(75,46,33,.3)] sm:w-40" />
        <Title id="fim-t">Cookie sempre é <em>uma boa ideia.</em></Title>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/cardapio" className="btn-laranja h-12 px-8">Fazer meu pedido</Link>
          <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn-line h-12 px-6"><Instagram className="h-4 w-4" /> {brand.instagram}</a>
        </div>
        <p className="mt-6 text-[0.65rem] text-choco-3">Imagem ilustrativa</p>
      </Reveal>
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
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />
          </>
  );
}
