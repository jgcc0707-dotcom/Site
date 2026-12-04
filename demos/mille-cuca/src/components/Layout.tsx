import { Clock, Instagram, MapPin, Menu as MenuIcon, Phone, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { brand, contactHref, contactLabel, mapsUrl, openNow } from '../lib/brand';
import { asset, brl } from '../lib/format';
import { useStore } from '../state/store';

/** Logotipo: símbolo oficial (perfil do Instagram da loja) + nome. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <img src={asset('img/logo.png')} alt="" width={42} height={42} className="h-[42px] w-[42px] rounded-full" />
      <span className="flex flex-col">
        <span className={`font-script text-[1.65rem] leading-none ${light ? 'text-creme' : 'text-choco'}`}>Mille Cuca</span>
        <span className={`mt-0.5 text-[0.58rem] font-bold uppercase tracking-[0.3em] ${light ? 'text-laranja-soft' : 'text-laranja'}`}>{brand.city}</span>
      </span>
    </span>
  );
}

const links = [
  ['/', 'Início'],
  ['/cardapio', 'Cardápio'],
  ['/#experiencia', 'A casa'],
  ['/#companhia', 'A loja'],
  ['/#contato', 'Contato'],
] as const;

export function TopBar() {
  const open = openNow();
  const { pathname } = useLocation();
  if (pathname === '/') return null; // na home o topo escuro ocupa a tela (como no modelo)
  return (
    <div className="hidden border-b border-linha bg-creme-2 text-[0.75rem] text-choco-2 sm:block">
      <div className="mx-auto flex h-9 max-w-[1180px] items-center justify-between px-6">
        <p>{brand.slogan}</p>
        <div className="flex items-center gap-5">
          <span className="inline-flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {brand.hours.map(([d, h]) => `${d}, ${h}`).join(' · ')} · <b className={open ? 'text-verde' : 'text-choco-3'}>{open ? 'Aberto agora' : 'Fechado agora'}</b></span>
          <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hover:text-laranja"><Instagram className="h-4 w-4" /></a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const { count, subtotal, setOpen } = useStore();
  const [menu, setMenu] = useState(false);
  const [solid, setSolid] = useState(false);
  const loc = useLocation();
  useEffect(() => setMenu(false), [loc]);
  useEffect(() => {
    const on = () => setSolid(scrollY > 10);
    on();
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, []);
  const over = loc.pathname === '/' && !solid && !menu; // transparente sobre a foto do topo
  return (
    <header className={`sticky top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ${over ? 'bg-transparent text-white' : 'bg-creme/95 text-choco backdrop-blur'} ${solid ? 'shadow-[0_1px_0_#E2D3BF]' : ''}`}>
      <div className="mx-auto flex h-[72px] max-w-[1180px] items-center justify-between gap-6 px-4 sm:px-6">
        <Link to="/" aria-label={`${brand.name} — início`}><Logo light={over} /></Link>
        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex gap-8 text-[0.78rem] font-bold uppercase tracking-[0.1em]">
            {links.map(([to, l]) => (
              <li key={to}>
                <NavLink to={to} end className={({ isActive }) => `py-2 transition hover:text-laranja ${isActive && !to.includes('#') ? 'text-laranja' : ''}`}>{l}</NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setOpen(true)} aria-label={`Abrir carrinho, ${count} itens`} className={`relative inline-flex h-11 items-center gap-2 rounded-full border px-4 text-sm font-bold transition ${over ? 'border-white/35 bg-white/10 text-white hover:bg-white/20' : 'border-linha bg-white hover:border-choco/40'}`}>
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="hidden sm:inline">{count ? brl(subtotal) : 'Carrinho'}</span>
            {count > 0 && <span key={count} className="absolute -right-1 -top-1 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-laranja px-1 text-[0.68rem] font-bold text-white">{count}</span>}
          </button>
          <Link to="/cardapio" className={`${over ? 'btn-laranja' : 'btn-choco'} hidden md:inline-flex`}>Fazer pedido</Link>
          <button type="button" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="menu-mobile" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} className="grid h-11 w-11 place-items-center lg:hidden">
            {menu ? <X /> : <MenuIcon />}
          </button>
        </div>
      </div>
      {menu && (
        <nav id="menu-mobile" aria-label="Menu" className="border-t border-linha px-4 pb-5 lg:hidden">
          <ul>
            {links.map(([to, l]) => (
              <li key={to} className="border-b border-linha"><Link to={to} className="block py-4 font-serif text-2xl">{l}</Link></li>
            ))}
          </ul>
          <Link to="/cardapio" className="btn-laranja mt-4 w-full">Fazer meu pedido</Link>
        </nav>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-20 bg-verde text-creme/80">
      <div className="mx-auto grid max-w-[1180px] gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-xs font-serif text-xl text-creme">Seu momento favorito tem sabor de Mille Cuca.</p>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-laranja-soft">Visite</p>
          <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-white"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /><span>{brand.address}<br />{brand.district}</span></a>
          <p className="flex gap-2"><Clock className="mt-0.5 h-4 w-4 shrink-0" /> {brand.hours.map(([d, h]) => `${d}, ${h}`).join(' · ')}</p>
        </div>
        <div className="space-y-2.5 text-sm">
          <p className="mb-3 text-[0.7rem] font-bold uppercase tracking-[0.2em] text-laranja-soft">Fale com a gente</p>
          {brand.phone && <a href={contactHref} className="flex gap-2 hover:text-white"><Phone className="h-4 w-4" /> {contactLabel}</a>}
          <a href={brand.instagramUrl} target="_blank" rel="noopener noreferrer" className="flex gap-2 hover:text-white"><Instagram className="h-4 w-4" /> {brand.instagram}</a>
          <Link to="/cardapio" className="mt-2 inline-block font-bold text-laranja-soft hover:text-white">Ver cardápio e pedir →</Link>
        </div>
      </div>
      <p className="border-t border-white/10 px-6 py-5 text-center text-[0.72rem] text-creme/50">© {new Date().getFullYear()} {brand.name} · Imagens ilustrativas · Preços sujeitos a alteração</p>
    </footer>
  );
}

export function FloatingCart() {
  const { count, subtotal, setOpen, toast } = useStore();
  return (
    <>
      {count > 0 && (
        <div className="fixed inset-x-0 bottom-0 z-40 bg-creme/95 px-4 pb-[max(.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-1px_0_#E2D3BF] backdrop-blur md:hidden">
          <button type="button" onClick={() => setOpen(true)} className="btn-laranja h-12 w-full justify-between px-5 normal-case tracking-normal">
            <span className="flex items-center gap-2 text-[0.95rem]"><ShoppingBag className="h-5 w-5" /> Ver carrinho ({count})</span>
            <span className="text-[0.95rem]">{brl(subtotal)}</span>
          </button>
        </div>
      )}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[80] flex justify-center px-4">
        {toast && <p className="animate-rise rounded-full bg-choco px-5 py-2.5 text-sm font-semibold text-creme shadow-lift">{toast}</p>}
      </div>
    </>
  );
}
