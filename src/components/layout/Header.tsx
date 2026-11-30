import { AnimatePresence, motion } from 'framer-motion';
import { Menu as MenuIcon, X, Phone } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { LogoMark, Tricolor, Wordmark } from '@/components/brand/Emblem';
import { CartButton } from '@/components/cart/CartButton';
import { ButtonLink } from '@/components/ui/Button';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/icons';
import { navigation } from '@/config/navigation';
import { site } from '@/config/site';
import { useScrollLock } from '@/hooks/useScrollLock';
import { cn } from '@/lib/format';
import { whatsappContactUrl } from '@/modules/cart/whatsapp';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  useScrollLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <>
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ease-lux',
        solid ? 'border-b border-flame/10 bg-ink/85 backdrop-blur-xl' : 'border-b border-transparent bg-transparent',
      )}
    >
      <Tricolor className="h-[3px]" />
      <div className="mx-auto flex h-[4.5rem] max-w-content items-center justify-between gap-6 px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link
          to="/"
          className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame focus-visible:ring-offset-4 focus-visible:ring-offset-ink"
        >
          <span className="sr-only min-[380px]:hidden">Tramonti Pizza Delivery — página inicial</span>
          <LogoMark className="h-11 w-11 shadow-lg shadow-black/40 transition-transform duration-700 ease-lux group-hover:-rotate-3 group-hover:scale-105 lg:h-12 lg:w-12" />
          <Wordmark className="hidden min-[380px]:block" />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-10">
            {navigation.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'relative py-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame',
                      'after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-full after:origin-left after:bg-flame after:transition-transform after:duration-500 after:ease-lux',
                      isActive ? 'text-flame after:scale-x-100' : 'text-cream/80 after:scale-x-0 hover:text-cream hover:after:scale-x-100',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-11 w-11 place-items-center rounded-full text-cream/75 transition hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame md:grid"
            aria-label="Instagram da Tramonti (abre em nova aba)"
          >
            <InstagramIcon className="h-[1.15rem] w-[1.15rem]" />
          </a>
          <ButtonLink to="/cardapio" size="sm" className="hidden md:inline-flex">
            Fazer pedido
          </ButtonLink>
          <CartButton />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-full border border-cream/20 text-cream transition hover:border-flame hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame lg:hidden"
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <MenuIcon className="h-5 w-5" strokeWidth={1.6} />}
          </button>
        </div>
      </div>
    </header>

      {/* Fora do <header>: o backdrop-filter dele criaria um contêiner para position: fixed. */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="menu-mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="grain fixed inset-x-0 bottom-0 top-[4.5rem] z-[45] flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-8 lg:hidden"
          >
            <nav aria-label="Menu mobile" className="flex-1">
              <ul className="space-y-1">
                {[{ to: '/', label: 'Início' }, ...navigation].map((item, i) => (
                  <motion.li
                    key={item.to}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i + 0.05, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        cn(
                          'flex items-baseline gap-4 border-b border-cream/10 py-4 font-display text-[2.4rem] leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame',
                          isActive ? 'text-flame' : 'text-cream',
                        )
                      }
                    >
                      <span className="font-sans text-xs tracking-[0.2em] text-flame/70">0{i + 1}</span>
                      {item.label}
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <div className="mt-10 space-y-3 text-sm text-cream/70">
              <a href={site.phone.href} className="flex items-center gap-3 py-2 hover:text-flame">
                <Phone className="h-4 w-4 text-flame" /> {site.phone.display}
              </a>
              <a href={site.mobile.href} className="flex items-center gap-3 py-2 hover:text-flame">
                <Phone className="h-4 w-4 text-flame" /> {site.mobile.display}
              </a>
              <a href={whatsappContactUrl()} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2 hover:text-flame">
                <WhatsAppIcon className="h-4 w-4 text-flame" /> Pedir pelo WhatsApp
              </a>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 py-2 hover:text-flame">
                <InstagramIcon className="h-4 w-4 text-flame" /> {site.instagram.handle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
