import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Instagram, ShoppingBag } from 'lucide-react';
import { useRef } from 'react';
import { adicionais, bebidas, borda, brand, brl, img, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Flag, Frame, Logo } from '../ui/Brand';
import { nav } from './Opening';

/** Meio a meio: as duas metades se encontram com a rolagem. */
export function TwoFlavours() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const left = useTransform(p, [0, 0.45], [reduce ? '0%' : '-55%', '0%']);
  const right = useTransform(p, [0, 0.45], [reduce ? '0%' : '55%', '0%']);
  const seam = useTransform(p, [0.4, 0.5], [0, 1]);
  const textO = useTransform(p, [0.42, 0.6], [0, 1]);
  const textY = useTransform(p, [0.42, 0.6], [30, 0]);
  const min = Math.min(...pizzas.map((x) => x.price));
  const max = Math.max(...pizzas.map((x) => x.price));

  return (
    <section id="dois-sabores" ref={ref} className="relative h-[220svh] bg-paper text-vinho" aria-labelledby="dois-sabores-t">
      <div className="sticky top-0 grid h-svh grid-rows-[1fr_auto] items-center overflow-hidden px-6 pb-10 pt-24 md:grid-cols-[1.05fr_1fr] md:grid-rows-1 md:gap-12 md:px-[6vw] md:pb-0">
        <div className="relative mx-auto aspect-square h-full max-h-[min(38svh,32rem)] md:max-h-[min(78svh,40rem)]">
          <motion.img src={img('cut-calabresa.webp')} alt="" style={{ x: left }} className="absolute inset-0 h-full w-full [clip-path:inset(0_50%_0_0)]" />
          <motion.img src={img('cut-margherita.webp')} alt="" style={{ x: right }} className="absolute inset-0 h-full w-full [clip-path:inset(0_0_0_50%)]" />
          <motion.span aria-hidden style={{ scaleY: seam }} className="absolute inset-y-[-4%] left-1/2 w-px bg-vinho" />
          <span className="absolute -bottom-6 left-0 font-sans text-[0.6rem] uppercase tracking-[0.14em] text-vinho/45">Imagens ilustrativas</span>
        </div>

        <motion.div style={{ opacity: textO, y: textY }} className="md:max-w-xl">
          <div className="flex items-center gap-4">
            <Flag />
            <p className="label text-vinho/70">Meio a meio</p>
          </div>
          <h2 id="dois-sabores-t" className="menu-title mt-5 text-[clamp(2.4rem,6vw,5.4rem)]">Até 2 sabores.</h2>
          <p className="mt-4 font-serif text-lg italic leading-snug text-ink-soft md:text-xl">{brand.rules[1]}</p>

          <dl className="mt-8 hidden border-t border-vinho/20 sm:block">
            {[
              ['Especialidades', `${pizzas.length} sabores · ${brl(min)} a ${brl(max)}`],
              [borda.name, `+ ${brl(borda.price)}`],
              ['Adicionais', `${adicionais.map((a) => a.name).join(', ')}`],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-b border-vinho/20 py-3">
                <dt className="menu-title text-lg">{k}</dt>
                <dd className="text-right font-sans text-sm tabular-nums text-ink-soft">{v}</dd>
              </div>
            ))}
          </dl>
          <a href="#cardapio" className="btn-vinho mt-8">Montar minha pizza</a>
        </motion.div>
      </div>
    </section>
  );
}

/** Contato: somente canais confirmados. Campos vazios em `brand` não aparecem. */
export function Contact() {
  return (
    <section id="contato" className="scroll-mt-16 bg-vinho px-3 py-16 text-paper sm:px-6 sm:py-24" aria-labelledby="contato-t">
      <Frame className="mx-auto max-w-6xl px-6 py-16 text-center sm:px-14 sm:py-24">
        <p className="label text-paper/70">Siga a {brand.name}</p>
        <h2 id="contato-t" className="mt-5">
          <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-block break-words font-serif text-[clamp(1.35rem,4.6vw,3.6rem)] italic underline decoration-paper/30 decoration-1 underline-offset-[0.2em] transition hover:decoration-paper">
            {brand.instagram.handle}
          </a>
        </h2>
        <p className="mx-auto mt-5 max-w-xl font-serif text-xl italic text-paper/85">{brand.instagramCall}</p>
        <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="btn-paper mt-9">
          <Instagram className="h-4 w-4" /> Abrir o Instagram
        </a>

        <dl className="mx-auto mt-16 grid max-w-3xl gap-8 border-t border-paper/20 pt-10 text-left sm:grid-cols-2">
          <div>
            <dt className="label text-paper/60">Cidade</dt>
            <dd className="mt-2 font-serif text-xl">{brand.city}</dd>
          </div>
          {brand.address && (
            <div>
              <dt className="label text-paper/60">Endereço</dt>
              <dd className="mt-2 font-serif text-xl">{brand.address}</dd>
            </div>
          )}
          {brand.phone.display && (
            <div>
              <dt className="label text-paper/60">Telefone</dt>
              <dd className="mt-2 font-serif text-xl"><a href={brand.phone.href}>{brand.phone.display}</a></dd>
            </div>
          )}
          {brand.hours.length > 0 && (
            <div>
              <dt className="label text-paper/60">Horários</dt>
              {brand.hours.map((h) => (
                <dd key={h.days} className="mt-2 font-serif text-xl">{h.days}: {h.time}</dd>
              ))}
            </div>
          )}
          <div>
            <dt className="label text-paper/60">Pedidos</dt>
            <dd className="mt-2 font-serif text-xl">Monte pelo cardápio deste site</dd>
          </div>
        </dl>
      </Frame>
    </section>
  );
}

export function Footer() {
  const col = 'label text-paper/55';
  return (
    <footer className="bg-vinho-ink px-6 pb-28 pt-16 text-paper sm:px-10 sm:pb-12">
      <div className="mx-auto grid max-w-6xl gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-6 max-w-xs font-serif italic leading-snug text-paper/70">{brand.intro}</p>
        </div>
        <nav aria-label="Rodapé">
          <p className={col}>Navegue</p>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
            {nav.map(([h, l]) => (
              <li key={h}><a href={h} className="transition hover:text-paper">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div>
          <p className={col}>Cardápio</p>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
            <li>{pizzas.length} especialidades</li>
            <li>Borda de catupiry</li>
            <li>{adicionais.length} adicionais</li>
            <li>{bebidas.length} bebidas</li>
          </ul>
        </div>
        <div>
          <p className={col}>Contato</p>
          <ul className="mt-4 space-y-2.5 text-sm text-paper/80">
            <li>{brand.city}</li>
            <li>
              <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="transition hover:text-paper">{brand.instagram.handle}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col gap-3 border-t border-paper/10 pt-6 text-xs text-paper/45 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {brand.name} {brand.tagline}. Todos os direitos reservados.</p>
        <p>Fotos e vídeo ilustrativos.</p>
      </div>
    </footer>
  );
}

/** Atalho flutuante para o pedido — aparece só quando há itens. */
export function OrderFloat() {
  const { count, total, openCart } = useOrder();
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.button
          type="button"
          onClick={openCart}
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 260, damping: 26 }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-40 flex h-14 items-center gap-4 border border-paper/20 bg-vinho pl-5 pr-4 text-paper shadow-[0_20px_40px_-14px_rgba(20,11,12,0.8)] transition-colors hover:bg-vinho-deep"
        >
          <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
          <span className="label">Ver pedido</span>
          <span className="font-sans text-sm font-semibold tabular-nums">{brl(total)}</span>
          <span className="grid h-7 min-w-7 place-items-center bg-paper px-1.5 font-sans text-xs font-semibold tabular-nums text-vinho">{count}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
