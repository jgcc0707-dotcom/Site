import { AnimatePresence, motion } from 'framer-motion';
import { Instagram, MapPin, ShoppingCart } from 'lucide-react';
import { adicionais, bebidas, brand, brl, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Logo } from '../ui/Brand';
import { nav } from './Top';

export function Footer() {
  const { openCart } = useOrder();
  const head = 'font-display text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-mel';
  const list = 'mt-3 space-y-1.5 text-[0.8rem] text-white/75';
  return (
    <footer className="bg-carvao px-4 pb-24 pt-10 sm:pb-8">
      <div className="mx-auto grid max-w-[1200px] gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr] lg:gap-0">
        <div className="flex flex-col items-start lg:pr-6">
          <Logo />
          <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram da La Fratelli" className="mt-5 grid h-9 w-9 place-items-center rounded-full border border-white/40 transition hover:border-mel hover:text-mel">
            <Instagram className="h-4 w-4" />
          </a>
          <p className="mt-5 text-[0.72rem] text-white/45">© {new Date().getFullYear()} {brand.name} {brand.tagline}. Todos os direitos reservados.</p>
        </div>
        <nav aria-label="Links rápidos" className="lg:border-l lg:border-carvao-line lg:px-6">
          <p className={head}>Links rápidos</p>
          <ul className={list}>
            {nav.map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-mel">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="lg:border-l lg:border-carvao-line lg:px-6">
          <p className={head}>Nosso cardápio</p>
          <ul className={list}>
            <li><a href="#cardapio" className="hover:text-mel">Especialidades ({pizzas.length})</a></li>
            <li><a href="#cardapio" className="hover:text-mel">Borda de catupiry</a></li>
            <li><a href="#cardapio" className="hover:text-mel">Adicionais ({adicionais.length})</a></li>
            <li><a href="#cardapio" className="hover:text-mel">Bebidas ({bebidas.length})</a></li>
          </ul>
        </div>
        <div className="lg:border-l lg:border-carvao-line lg:px-6">
          <p className={head}>Seu pedido</p>
          <ul className={list}>
            <li><a href="#cardapio" className="hover:text-mel">Montar pizza</a></li>
            <li><a href="#monte" className="hover:text-mel">Pizza 2 sabores</a></li>
            <li><button type="button" onClick={openCart} className="hover:text-mel">Ver meu pedido</button></li>
          </ul>
        </div>
        <div className="lg:border-l lg:border-carvao-line lg:pl-6">
          <p className={head}>Contato</p>
          <ul className={list}>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-mel" /> {brand.address ? `${brand.address}, ` : ''}{brand.city}</li>
            {brand.hours.map((h) => <li key={h.days}>{h.days}: {h.time}</li>)}
            {brand.phone.display && <li><a href={brand.phone.href} className="hover:text-mel">{brand.phone.display}</a></li>}
            <li className="flex gap-2"><Instagram className="mt-0.5 h-4 w-4 shrink-0 text-mel" /><a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="break-all hover:text-mel">{brand.instagram.handle}</a></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-[1200px] border-t border-carvao-line pt-4 text-[0.68rem] text-white/40">Fotos e vídeo ilustrativos.</p>
    </footer>
  );
}

/** Atalho do pedido no celular, só quando há itens. */
export function OrderFloat() {
  const { count, total, openCart } = useOrder();
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.button type="button" onClick={openCart} initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center justify-between rounded-md bg-fogo px-5 py-3.5 font-display font-semibold uppercase shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8)] sm:hidden">
          <span className="flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> Ver pedido ({count})</span>
          <span className="tabular-nums">{brl(total)}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
