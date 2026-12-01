import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Flame, Instagram, Layers, Menu as MenuIcon, ShoppingBag, Sparkles, Wheat, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { adicionais, bebidas, borda, brand, brl, img, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Logo } from './Top';

const nav = [
  ['#inicio', 'Início'],
  ['#populares', 'Pizzas'],
  ['#monte', 'Monte a sua'],
  ['#cardapio', 'Cardápio'],
  ['#sobre', 'Sobre'],
  ['#contato', 'Contato'],
] as const;

const btnRed = 'inline-flex h-12 items-center gap-2 bg-fogo px-6 text-sm font-bold uppercase tracking-[0.08em] text-white transition hover:bg-fogo-deep active:scale-[0.98]';
const btnLine = 'inline-flex h-12 items-center gap-2 border border-cream/40 px-6 text-sm font-bold uppercase tracking-[0.08em] text-cream transition hover:border-mel hover:text-mel';

export function ModelHeader() {
  const { count, openCart } = useOrder();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#inicio');
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive('#' + e.target.id)), { rootMargin: '-45% 0px -50% 0px' });
    nav.forEach(([h]) => {
      const el = document.querySelector(h);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return (
    <header className="sticky top-0 z-50 border-b border-cream/10 bg-noir/95 backdrop-blur">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6">
        <a href="#inicio" aria-label="La Fratelli — início">
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-7">
            {nav.map(([h, l]) => (
              <li key={h}>
                <a href={h} aria-current={active === h ? 'location' : undefined} className={`relative py-2 text-[0.78rem] font-bold uppercase tracking-[0.08em] transition ${active === h ? 'text-mel' : 'text-cream/80 hover:text-cream'}`}>
                  {l}
                  {active === h && <motion.span layoutId="navline" className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-mel" />}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <button type="button" onClick={openCart} aria-label={`Abrir pedido, ${count} itens`} className="relative grid h-11 w-11 place-items-center rounded-full border border-cream/25 text-cream hover:border-mel hover:text-mel">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-fogo px-1 text-[0.65rem] font-bold">{count}</span>}
          </button>
          <a href="#cardapio" className={`${btnRed} hidden sm:inline-flex`}>
            Peça agora <ArrowRight className="h-4 w-4" />
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid h-11 w-11 place-items-center text-cream lg:hidden">
            {open ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {open && (
        <ul className="border-t border-cream/10 bg-noir px-5 pb-4 lg:hidden">
          {nav.map(([h, l]) => (
            <li key={h}>
              <a href={h} onClick={() => setOpen(false)} className="block border-b border-cream/10 py-4 font-poster text-3xl tracking-wide text-cream">{l}</a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

export function ModelHero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const rot = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const ease = [0.2, 0.8, 0.2, 1] as const;
  return (
    <section id="inicio" ref={ref} className="relative overflow-hidden bg-noir text-cream" aria-label="La Fratelli Pizzaria Express">
      <div aria-hidden className="absolute right-[-10%] top-1/2 h-[46rem] w-[46rem] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(215,38,61,0.35),transparent_65%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-6 px-4 pb-16 pt-10 sm:px-6 lg:min-h-[78vh] lg:grid-cols-[1fr_1.1fr] lg:py-0">
        <div className="order-2 lg:order-1">
          <motion.p initial={reduce ? false : { opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }} className="font-brush text-2xl text-mel sm:text-3xl">
            Artesanal. Longa fermentação.
          </motion.p>
          <h1 className="mt-2 font-poster leading-[0.88]">
            <motion.span className="block text-[clamp(4.5rem,13vw,9rem)] text-cream" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8, ease }}>
              La Fratelli
            </motion.span>
            <motion.span className="block text-[clamp(2.8rem,7vw,5.5rem)] text-fogo" initial={reduce ? false : { opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.8, ease }}>
              Pizzaria Express
            </motion.span>
          </h1>
          <motion.p initial={reduce ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 0.8 }} className="mt-5 max-w-md text-lg text-cream/80">
            {brand.intro}
          </motion.p>
          <motion.div initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.8, ease }} className="mt-8 flex flex-wrap gap-3">
            <a href="#cardapio" className={btnRed}>
              Faça seu pedido <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#cardapio" className={btnLine}>
              Ver cardápio
            </a>
          </motion.div>
          <p className="mt-7 flex items-center gap-3 text-sm text-cream/75">
            <Layers className="h-6 w-6 text-mel" /> <span><strong className="block text-mel">Até 2 sabores por pizza</strong>vale o valor do sabor de maior preço</span>
          </p>
        </div>
        <div className="relative order-1 mx-auto w-full max-w-[34rem] lg:order-2">
          <motion.div style={{ rotate: rot }} initial={reduce ? false : { opacity: 0, scale: 0.85, rotate: -20 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1.2, ease }}>
            <img src={img('cut-calabresa.webp')} alt="Pizza vista de cima (imagem ilustrativa)" width={900} height={900} fetchPriority="high" className="w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)]" />
          </motion.div>
          <motion.div initial={reduce ? false : { scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.8, type: 'spring', stiffness: 200, damping: 14 }} className="absolute -left-2 top-4 grid h-28 w-28 place-items-center rounded-full border-2 border-dashed border-mel bg-noir/85 text-center sm:h-32 sm:w-32">
            <span className="text-[0.65rem] font-bold uppercase leading-tight text-cream/80">
              a partir de
              <span className="block font-poster text-4xl leading-none text-mel">{brl(Math.min(...pizzas.map((p) => p.price))).replace(',90', '')}<span className="text-xl">,90</span></span>
            </span>
          </motion.div>
          <span className="absolute bottom-2 right-2 text-[0.6rem] uppercase tracking-[0.14em] text-cream/45">Imagem ilustrativa</span>
        </div>
      </div>
    </section>
  );
}

/** Faixa de diferenciais — todos tirados do cardápio oficial. */
export function FeatureStrip() {
  const items = [
    { Icon: Wheat, t: 'Massa de longa fermentação', s: 'Produzidas artesanalmente' },
    { Icon: Flame, t: 'Molho artesanal de tomate', s: 'Em todas as especialidades' },
    { Icon: Sparkles, t: 'Muçarela especial', s: 'Orégano e azeitonas roxas' },
    { Icon: Layers, t: 'Até 2 sabores', s: 'Vale o sabor de maior preço' },
  ];
  return (
    <section className="bg-noir px-4 pb-14 sm:px-6" aria-label="Diferenciais">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 border border-cream/12 bg-noir-2 lg:grid-cols-4">
        {items.map(({ Icon, t, s }, i) => (
          <li key={t} className={`flex items-center gap-4 p-5 ${i % 2 ? 'border-l border-cream/12' : ''} ${i > 1 ? 'border-t border-cream/12 lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}>
            <Icon className="h-9 w-9 shrink-0 text-fogo" strokeWidth={1.4} />
            <span>
              <span className="block text-sm font-bold uppercase leading-tight text-cream">{t}</span>
              <span className="text-xs text-cream/60">{s}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function SectionTitle({ a, b, link }: { a: string; b: string; link?: [string, string] }) {
  return (
    <div className="flex items-end justify-between gap-4">
      <h2 className="font-poster text-[clamp(2.4rem,5vw,3.6rem)] leading-none tracking-wide text-cream">
        {a} <span className="text-mel">{b}</span>
      </h2>
      {link && (
        <a href={link[0]} className="hidden items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-cream/80 hover:text-mel sm:inline-flex">
          {link[1]} <ArrowRight className="h-4 w-4 text-mel" />
        </a>
      )}
    </div>
  );
}

/** "Pizzas populares": seleção das especialidades em cards (todas reais). */
export function Popular() {
  const { openPizza } = useOrder();
  const pick = ['PZ113', 'PZ108', 'PZ104', 'PZ112', 'PZ110', 'PZ103'];
  const badge: Record<string, string> = { PZ113: 'Da casa', PZ108: 'Clássica' };
  return (
    <section id="populares" className="scroll-mt-20 bg-noir px-4 py-16 sm:px-6" aria-label="Especialidades em destaque">
      <div className="mx-auto max-w-7xl">
        <SectionTitle a="Especialidades" b="La Fratelli" link={['#cardapio', 'Ver todas as pizzas']} />
        <ul className="no-scrollbar -mx-4 mt-8 flex snap-x scroll-pl-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {pick.map((code, i) => {
            const p = pizzas.find((x) => x.code === code)!;
            return (
              <motion.li key={code} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ delay: i * 0.06 }} className="w-[62vw] shrink-0 snap-start sm:w-auto">
                <article className="group flex h-full flex-col border border-cream/12 bg-noir-2 p-4 text-center transition hover:-translate-y-1 hover:border-mel/60">
                  <div className="relative">
                    {badge[code] && <span className="absolute left-0 top-0 z-10 bg-fogo px-2 py-0.5 text-[0.6rem] font-bold uppercase">{badge[code]}</span>}
                    <img src={img(p.photo)} alt={`${p.name} (imagem ilustrativa)`} loading="lazy" className="mx-auto aspect-square w-full rounded-full object-cover ring-4 ring-noir transition duration-700 group-hover:rotate-12" />
                  </div>
                  <h3 className="mt-4 font-poster text-2xl tracking-wide text-cream">{p.name}</h3>
                  <div className="flex-1"><p className="mt-1 line-clamp-2 text-xs text-cream/60">{p.desc}</p></div>
                  <p className="mt-3 font-poster text-2xl text-mel">{brl(p.price)}</p>
                  <button type="button" onClick={() => openPizza(code)} className="mt-3 h-10 bg-mel text-xs font-bold uppercase tracking-[0.08em] text-noir transition hover:bg-mel-soft">
                    Pedir agora
                  </button>
                </article>
              </motion.li>
            );
          })}
        </ul>
        <p className="mt-3 text-[0.7rem] text-cream/40">Imagens ilustrativas.</p>
      </div>
    </section>
  );
}

/** No lugar de "combos" (não existem no cardápio): as formas reais de montar a pizza. */
export function BuildYourOwn() {
  const { openPizza } = useOrder();
  const cards = [
    { t: 'Dois sabores', s: brand.rules[1], v: 'Até 2' },
    { t: borda.name, s: 'Em qualquer especialidade', v: `+ ${brl(borda.price)}` },
    { t: 'Adicionais', s: adicionais.map((a) => a.name).join(' · '), v: `de ${brl(Math.min(...adicionais.map((a) => a.price)))} a ${brl(Math.max(...adicionais.map((a) => a.price)))}` },
  ];
  return (
    <section id="monte" className="scroll-mt-20 bg-noir px-4 py-10 sm:px-6" aria-labelledby="monte-t">
      <div className="mx-auto grid max-w-7xl overflow-hidden border border-cream/12 bg-[linear-gradient(110deg,#181513,#24201D)] lg:grid-cols-[1fr_2.2fr]">
        <div className="p-7 sm:p-9">
          <h2 id="monte-t" className="font-poster text-5xl leading-none text-cream">
            Monte <span className="text-mel">a sua!</span>
          </h2>
          <p className="mt-3 text-sm text-cream/70">Escolha o sabor e personalize: dois sabores, borda e adicionais.</p>
          <button type="button" onClick={() => openPizza('PZ100')} className={`${btnRed} mt-6`}>
            Começar <ArrowRight className="h-4 w-4" />
          </button>
        </div>
        <ul className="grid border-t border-cream/12 sm:grid-cols-3 lg:border-l lg:border-t-0">
          {cards.map((c, i) => (
            <li key={c.t} className={`p-7 ${i ? 'border-t border-cream/12 sm:border-l sm:border-t-0' : ''}`}>
              <p className="text-sm font-bold uppercase text-cream">{c.t}</p>
              <p className="mt-1 text-xs text-cream/60">{c.s}</p>
              <p className="mt-4 font-poster text-3xl leading-none text-mel">{c.v}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Explore nosso cardápio": as categorias reais em círculos. */
export function ExploreMenu({ onPick }: { onPick: (t: 'pizzas' | 'extras' | 'bebidas') => void }) {
  const cats = [
    { t: 'Especialidades', n: `${pizzas.length} sabores`, photo: 'pizza-pepperoni.webp', go: 'pizzas' as const },
    { t: 'Borda', n: '1 opção', photo: 'pizza-borda-tostada.webp', go: 'extras' as const },
    { t: 'Adicionais', n: `${adicionais.length} opções`, photo: 'queijo-derretendo.webp', go: 'extras' as const },
    { t: 'Bebidas', n: `${bebidas.length} opções`, photo: '', go: 'bebidas' as const },
  ];
  return (
    <section className="bg-noir px-4 py-14 sm:px-6" aria-label="Categorias do cardápio">
      <div className="mx-auto max-w-7xl">
        <SectionTitle a="Explore" b="nosso cardápio" />
        <ul className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {cats.map((c) => (
            <li key={c.t}>
              <a href="#cardapio" onClick={() => onPick(c.go)} className="group block text-center">
                <span className="mx-auto grid aspect-square w-32 place-items-center overflow-hidden rounded-full border-2 border-cream/15 bg-noir-3 transition group-hover:border-mel sm:w-40">
                  {c.photo ? <img src={img(c.photo)} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" /> : <span className="font-poster text-4xl text-mel">2L</span>}
                </span>
                <span className="mt-4 block font-poster text-2xl tracking-wide text-cream">{c.t}</span>
                <span className="text-xs text-cream/55">{c.n}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AboutWhy() {
  const why = [
    ['Artesanal', 'Pizzas produzidas artesanalmente.'],
    ['Longa fermentação', 'Respeitando o tempo necessário para desenvolver sabor e qualidade.'],
    ['Molho artesanal', 'Molho artesanal de tomate e muçarela especial.'],
    ['Do seu jeito', 'Até 2 sabores, borda de catupiry e adicionais.'],
  ];
  return (
    <section id="sobre" className="scroll-mt-20 bg-noir px-4 py-10 sm:px-6" aria-labelledby="sobre-t">
      <div className="mx-auto grid max-w-7xl border border-cream/12 lg:grid-cols-2">
        <div className="relative overflow-hidden p-8 sm:p-10">
          <img src={img('hero-forno-a-lenha.webp')} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-30" />
          <div className="relative">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-fogo">Sobre nós</p>
            <h2 id="sobre-t" className="mt-2 font-poster text-5xl leading-none text-cream">
              Feita com <span className="text-mel">tempo</span>
            </h2>
            <p className="mt-4 max-w-md text-cream/80">{brand.story || brand.intro}</p>
            <p className="mt-6 font-brush text-2xl text-mel">Pizzaria Express</p>
          </div>
        </div>
        <div className="border-t border-cream/12 p-8 sm:p-10 lg:border-l lg:border-t-0">
          <h2 className="font-poster text-4xl text-cream">
            Por que <span className="text-mel">La Fratelli?</span>
          </h2>
          <ul className="mt-6 grid grid-cols-2 gap-6">
            {why.map(([t, s]) => (
              <li key={t}>
                <span className="mb-3 grid h-12 w-12 place-items-center rounded-full border border-fogo text-fogo">
                  <Sparkles className="h-5 w-5" strokeWidth={1.5} />
                </span>
                <p className="text-sm font-bold uppercase text-cream">{t}</p>
                <p className="mt-1 text-xs text-cream/60">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** No lugar de "newsletter" (não existe): a chamada oficial do Instagram. */
export function InstaStrip() {
  return (
    <section id="contato" className="scroll-mt-20 bg-noir px-4 py-10 sm:px-6" aria-labelledby="insta-t">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 border-y border-cream/12 bg-noir-2 px-6 py-8 sm:flex-row sm:items-center sm:px-10">
        <div>
          <h2 id="insta-t" className="font-poster text-4xl text-cream">
            Siga a <span className="text-mel">La Fratelli</span>
          </h2>
          <p className="text-sm text-cream/70">{brand.instagramCall}</p>
        </div>
        <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 bg-mel px-6 text-sm font-bold uppercase tracking-[0.06em] text-noir transition hover:bg-mel-soft">
          <Instagram className="h-4 w-4" /> {brand.instagram.handle}
        </a>
      </div>
    </section>
  );
}

export function ModelFooter() {
  const col = 'text-xs font-bold uppercase tracking-[0.12em] text-mel';
  return (
    <footer className="bg-noir px-4 pb-28 pt-12 text-cream sm:px-6 sm:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo className="items-start" />
          <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="mt-5 grid h-10 w-10 place-items-center rounded-full border border-cream/25 hover:border-mel hover:text-mel">
            <Instagram className="h-4 w-4" />
          </a>
        </div>
        <nav aria-label="Links rápidos">
          <p className={col}>Links rápidos</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            {nav.map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-cream">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={col}>Nosso cardápio</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>Especialidades ({pizzas.length})</li>
            <li>Borda de catupiry</li>
            <li>Adicionais ({adicionais.length})</li>
            <li>Bebidas ({bebidas.length})</li>
          </ul>
        </div>
        <div>
          <p className={col}>Contato</p>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>{brand.city}</li>
            {brand.address && <li>{brand.address}</li>}
            {brand.phone.display && <li><a href={brand.phone.href}>{brand.phone.display}</a></li>}
            {brand.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}
            <li><a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="hover:text-cream">{brand.instagram.handle}</a></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-7xl border-t border-cream/10 pt-6 text-xs text-cream/40">© {new Date().getFullYear()} La Fratelli Pizzaria Express. Todos os direitos reservados.</p>
    </footer>
  );
}
