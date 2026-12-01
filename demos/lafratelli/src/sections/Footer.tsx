import { brand } from '../data/lafratelli';
import { useOrder } from '../order/Order';
import { Logo } from './Top';

export function Footer() {
  return (
    <footer className="bg-noir px-6 pb-28 pt-20 text-cream sm:pb-12">
      <div className="mx-auto grid max-w-6xl gap-12 border-t border-cream/15 pt-14 md:grid-cols-3">
        <Logo className="items-start" />
        <nav aria-label="Rodapé" className="grid grid-cols-2 gap-2 text-sm text-cream/70">
          {[['#cardapio', 'Cardápio'], ['#destaque', 'La Fratelli'], ['#galeria', 'Galeria'], ['#contato', 'Contato']].map(([h, l]) => (
            <a key={h} href={h} className="hover:text-cream">{l}</a>
          ))}
        </nav>
        <div className="text-sm text-cream/70">
          <p>{brand.city}</p>
          {brand.address && <p>{brand.address}</p>}
          <a href={brand.instagram.url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-cream hover:text-oro-soft">{brand.instagram.handle}</a>
        </div>
      </div>
      <p className="mx-auto mt-16 max-w-6xl text-xs text-cream/40">© {new Date().getFullYear()} La Fratelli Pizzaria Express. Todos os direitos reservados.</p>
    </footer>
  );
}

export function OrderFloat() {
  const { count, total, openCart } = useOrder();
  return (
    <button type="button" onClick={openCart} className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-50 flex h-14 items-center gap-3 bg-rosso px-5 text-sm font-semibold uppercase tracking-[0.12em] text-cream shadow-[0_18px_40px_-12px_rgba(0,0,0,0.7)] transition hover:bg-rosso-bright">
      Meu pedido
      <span className="grid h-7 min-w-7 place-items-center bg-cream px-1.5 text-noir">{count}</span>
      {count > 0 && <span className="hidden tabular-nums sm:inline">{total.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</span>}
    </button>
  );
}
