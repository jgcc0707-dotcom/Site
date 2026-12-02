import { Instagram, MapPin, Menu as MenuIcon, Phone, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { brl, telHref } from '../lib/format';
import { asset } from '../lib/image';
import { useCart } from '../state/cart';
import { useCatalog } from '../state/catalog';

const links = [
  ['/', 'Início'],
  ['/cardapio', 'Cardápio'],
  ['/#avaliacoes', 'Avaliações'],
  ['/#contato', 'Contato'],
] as const;

export function Logo({ size = 44 }: { size?: number }) {
  const { catalog } = useCatalog();
  const s = catalog?.settings;
  return s?.logoUrl ? (
    <img src={asset(s.logoUrl)} alt={s.storeName} width={size} height={size} style={{ width: size, height: size }} className="rounded-full" />
  ) : (
    <span style={{ width: size, height: size }} className="grid place-items-center rounded-full bg-brand font-serif text-xl text-white">{s?.storeName?.[0] ?? ''}</span>
  );
}

export function Header() {
  const { catalog } = useCatalog();
  const { count, subtotal, setCartOpen } = useCart();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const loc = useLocation();
  const home = loc.pathname === '/';

  useEffect(() => setOpen(false), [loc]);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const light = home && !solid && !open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${light ? 'text-white' : 'border-b border-line bg-paper/90 text-ink backdrop-blur-md'}`}>
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 px-4 sm:h-[72px] sm:px-6">
        <Link to="/" className="flex items-center gap-3" aria-label={`${catalog?.settings.storeName ?? ''} — início`}>
          <Logo size={42} />
          <span className="hidden font-serif text-[1.35rem] leading-none sm:block">{catalog?.settings.storeName}</span>
        </Link>
        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-7 text-[0.9rem] font-medium">
            {links.map(([to, label]) => (
              <li key={to}>
                <NavLink to={to} end className={({ isActive }) => `transition hover:opacity-100 ${isActive && !to.includes('#') ? 'opacity-100 underline decoration-2 underline-offset-[6px]' : 'opacity-80'}`}>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setCartOpen(true)} aria-label={`Abrir pedido, ${count} ${count === 1 ? 'item' : 'itens'}`} className={`relative inline-flex h-10 items-center gap-2 rounded-full px-3.5 text-[0.88rem] font-semibold transition ${light ? 'bg-white/15 hover:bg-white/25' : 'bg-white shadow-card hover:shadow-lift'}`}>
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">{count ? brl(subtotal) : 'Pedido'}</span>
            {count > 0 && <span key={count} className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-accent px-1 text-[0.68rem] font-bold text-ink">{count}</span>}
          </button>
          <Link to="/cardapio" className={`${light ? 'btn-accent' : 'btn-primary'} hidden h-10 lg:inline-flex`}>Fazer meu pedido</Link>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid h-10 w-10 place-items-center md:hidden">
            {open ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="border-t border-line bg-paper px-4 pb-5 md:hidden">
          <ul>
            {links.map(([to, label]) => (
              <li key={to} className="border-b border-line">
                <Link to={to} className="block py-4 font-serif text-[1.6rem]">{label}</Link>
              </li>
            ))}
          </ul>
          <Link to="/cardapio" className="btn-primary mt-4 w-full">Fazer meu pedido</Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  const { catalog } = useCatalog();
  if (!catalog) return null;
  const s = catalog.settings;
  return (
    <footer className="mt-20 bg-ink text-white/80">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Logo size={48} />
            <p className="font-serif text-[1.6rem] leading-none text-white">{s.storeName}</p>
          </div>
          <p className="mt-4 max-w-sm text-[0.9rem] leading-relaxed">{s.heroTitle}</p>
        </div>
        <div className="space-y-2.5 text-[0.9rem]">
          <p className="eyebrow text-white/50">Contato</p>
          {s.phone && <a href={telHref(s.phone)} className="flex items-center gap-2 hover:text-white"><Phone className="h-4 w-4" /> {s.phone}</a>}
          {s.instagram && <a href={`https://www.instagram.com/${s.instagram.replace('@', '')}/`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-white"><Instagram className="h-4 w-4" /> {s.instagram}</a>}
          {s.address && <a href={s.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-white"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /> <span>{s.address}<br />{s.city}</span></a>}
        </div>
        <div className="space-y-2.5 text-[0.9rem]">
          <p className="eyebrow text-white/50">Navegue</p>
          <Link to="/cardapio" className="block hover:text-white">Cardápio completo</Link>
          <Link to="/#avaliacoes" className="block hover:text-white">Avaliações</Link>
          <Link to="/#contato" className="block hover:text-white">Horários e localização</Link>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1180px] px-4 py-5 text-[0.75rem] text-white/50 sm:px-6">© {new Date().getFullYear()} {s.storeName}. Preços sujeitos a alteração sem aviso.</p>
      </div>
    </footer>
  );
}

/** Barra fixa do pedido no celular. */
export function MobileCartBar() {
  const { count, subtotal, setCartOpen } = useCart();
  if (!count) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 bg-white px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-bar md:hidden">
      <button type="button" onClick={() => setCartOpen(true)} className="btn-primary h-12 w-full justify-between px-4">
        <span className="relative">
          <ShoppingBag className="h-5 w-5" />
          <span key={count} className="absolute -right-2 -top-1.5 grid h-4 min-w-4 animate-pop place-items-center rounded-full bg-accent px-1 text-[0.62rem] font-bold text-ink">{count}</span>
        </span>
        <span>Ver pedido</span>
        <span className="">{brl(subtotal)}</span>
      </button>
    </div>
  );
}
