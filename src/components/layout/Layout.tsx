import { Suspense, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { FloatingCartBar } from '@/components/cart/FloatingCartBar';
import { Footer } from './Footer';
import { Header } from './Header';

function ScrollManager() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    // Na carga inicial o navegador já posiciona a página; o foco fica no topo
    // para que o primeiro Tab alcance o link "Pular para o conteúdo".
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    // move o foco para o conteúdo principal — leitores de tela anunciam a nova página
    document.getElementById('conteudo')?.focus({ preventScroll: true });
  }, [pathname, hash]);
  return null;
}

function PageFallback() {
  return (
    <div className="flex min-h-[100svh] items-center justify-center bg-ink" aria-busy="true" aria-label="Carregando página">
      <span className="h-10 w-10 animate-spin rounded-full border border-flame/20 border-t-flame" />
    </div>
  );
}

/** Transição suave entre páginas (não roda na primeira carga, para não atrasar o LCP). */
function PageTransition() {
  const { pathname } = useLocation();
  const first = useRef(true);
  const initial = first.current ? false : { opacity: 0, y: 14 };
  useEffect(() => {
    first.current = false;
  }, []);
  return (
    <motion.div key={pathname} initial={initial} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <Outlet />
    </motion.div>
  );
}

export function Layout() {
  return (
    <>
      <a
        href="#conteudo"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-flame px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-ink transition focus:translate-y-0 focus:outline-none"
      >
        Pular para o conteúdo
      </a>
      <ScrollManager />
      <Header />
      <main id="conteudo" tabIndex={-1} className="outline-none">
        <Suspense fallback={<PageFallback />}>
          <PageTransition />
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <FloatingCartBar />
    </>
  );
}
