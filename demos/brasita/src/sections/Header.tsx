import { Menu, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { img } from '../data/brasita';
import { useOrder } from '../order/Order';

const nav = [
  ['#cardapio', 'Cardápio'],
  ['#sobre', 'Sobre'],
  ['#avaliacoes', 'Avaliações'],
  ['#localizacao', 'Localização'],
] as const;

export function Header() {
  const { count, openCart } = useOrder();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid || open ? 'bg-ink/95 shadow-xl backdrop-blur' : 'bg-transparent'}`}>
      <nav aria-label="Principal" className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label="Brasita — início">
          <img src={img('logo.webp')} alt="" width={40} height={40} className="h-10 w-10 rounded-full ring-2 ring-mustard/60" />
          <span className={`font-display text-xl tracking-wide transition ${solid || open ? 'text-paper' : 'text-ink'}`}>BRASITA</span>
        </a>
        <ul className="hidden items-center gap-8 md:flex">
          {nav.map(([h, l]) => (
            <li key={h}>
              <a href={h} className={`text-sm font-semibold transition hover:text-mustard ${solid ? 'text-paper/80' : 'text-ink/75'}`}>
                {l}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button type="button" onClick={openCart} aria-label={count ? `Abrir pedido, ${count} itens` : 'Abrir pedido'} className={`relative grid h-11 w-11 place-items-center rounded-full border transition hover:border-mustard ${solid || open ? 'border-paper/25 text-paper' : 'border-ink/20 text-ink'}`}>
            <ShoppingBag className="h-[1.1rem] w-[1.1rem]" />
            {count > 0 && <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-mustard px-1 text-[0.65rem] font-bold text-ink">{count}</span>}
          </button>
          <a href="#cardapio" className="hidden h-11 items-center rounded-full bg-wine px-5 text-sm font-bold text-paper transition hover:bg-wine-red sm:inline-flex">
            Peça agora
          </a>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Fechar menu' : 'Abrir menu'} className={`grid h-11 w-11 place-items-center rounded-full border md:hidden ${solid || open ? 'border-paper/25 text-paper' : 'border-ink/20 text-ink'}`}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="border-t border-paper/10 bg-ink px-6 pb-6 md:hidden">
          {nav.map(([h, l]) => (
            <li key={h}>
              <a href={h} onClick={() => setOpen(false)} className="block border-b border-paper/10 py-4 font-display text-3xl uppercase text-paper">
                {l}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
