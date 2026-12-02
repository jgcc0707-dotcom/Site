import { AnimatePresence, motion } from 'framer-motion';
import { Bike, Clock, Instagram, MapPin, ShoppingCart } from 'lucide-react';
import { adicionais, bebidas, brand, brl, pizzas } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { LogoBadge } from '../ui/Brand';
import { nav } from './Top';

export function Footer() {
  const { openCart } = useOrder();
  const head = 'font-display text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-ouro';
  const list = 'mt-3 space-y-1.5 text-[0.8rem] text-creme/75';
  return (
    <footer className="bg-noite px-4 pb-24 pt-10 sm:pb-8">
      <div className="mx-auto grid max-w-[1200px] gap-8 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1.2fr] lg:gap-0">
        <div className="flex flex-col items-start lg:pr-6">
          <LogoBadge />
          <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" aria-label="Instagram da La Fratelli" className="mt-5 grid h-9 w-9 place-items-center rounded-full border border-creme/40 transition hover:border-ouro hover:text-ouro">
            <Instagram className="h-4 w-4" />
          </a>
          <p className="mt-5 text-[0.72rem] text-creme/45">© {new Date().getFullYear()} {brand.name}. Todos os direitos reservados.</p>
        </div>
        <nav aria-label="Links rápidos" className="lg:border-l lg:border-noite-line lg:px-6">
          <p className={head}>Links rápidos</p>
          <ul className={list}>
            {nav.map(([h, l]) => (
              <li key={h}><a href={h} className="hover:text-ouro">{l}</a></li>
            ))}
          </ul>
        </nav>
        <div className="lg:border-l lg:border-noite-line lg:px-6">
          <p className={head}>Nosso cardápio</p>
          <ul className={list}>
            <li><a href="#cardapio" className="hover:text-ouro">Especialidades ({pizzas.length})</a></li>
            <li><a href="#cardapio" className="hover:text-ouro">Borda de catupiry</a></li>
            <li><a href="#cardapio" className="hover:text-ouro">Adicionais ({adicionais.length})</a></li>
            <li><a href="#cardapio" className="hover:text-ouro">Bebidas ({bebidas.length})</a></li>
          </ul>
        </div>
        <div className="lg:border-l lg:border-noite-line lg:px-6">
          <p className={head}>Seu pedido</p>
          <ul className={list}>
            <li><a href="#cardapio" className="hover:text-ouro">Montar pizza</a></li>
            <li><a href="#monte" className="hover:text-ouro">Pizza 2 sabores</a></li>
            <li><button type="button" onClick={openCart} className="hover:text-ouro">Ver meu pedido</button></li>
          </ul>
        </div>
        <div className="lg:border-l lg:border-noite-line lg:pl-6">
          <p className={head}>Contato</p>
          <ul className={list}>
            <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ouro" /> {brand.address ? `${brand.address}, ` : ''}{brand.city}</li>
            <li className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0 text-ouro" /> {brand.schedule.label} · {brand.schedule.closedLabel.toLowerCase()}</li>
            <li className="flex gap-2"><Bike className="mt-0.5 h-4 w-4 shrink-0 text-ouro" /> Apenas delivery</li>
            {brand.phone.display && <li><a href={brand.phone.href} className="hover:text-ouro">{brand.phone.display}</a></li>}
            <li className="flex gap-2"><Instagram className="mt-0.5 h-4 w-4 shrink-0 text-ouro" /><a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="break-all hover:text-ouro">{brand.instagram.handle}</a></li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-8 max-w-[1200px] border-t border-noite-line pt-4 text-[0.68rem] text-creme/40">Fotos e vídeo ilustrativos.</p>
    </footer>
  );
}

/** Atalho do pedido no celular, só quando há itens. */
export function OrderFloat() {
  const { count, total, openCart } = useOrder();
  return (
    <AnimatePresence>
      {count > 0 && (
        <motion.button type="button" onClick={openCart} initial={{ y: 80 }} animate={{ y: 0 }} exit={{ y: 80 }} className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 flex items-center justify-between rounded-md bg-vinho px-5 py-3.5 font-display font-semibold uppercase shadow-[0_16px_40px_-10px_rgba(0,0,0,0.8)] sm:hidden">
          <span className="flex items-center gap-2"><ShoppingCart className="h-4 w-4" /> Ver pedido ({count})</span>
          <span className="tabular-nums">{brl(total)}</span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
