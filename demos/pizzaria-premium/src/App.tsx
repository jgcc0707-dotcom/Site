import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Footer, Header, MobileCartBar } from './components/Layout';
import { ToastProvider } from './components/ui';
import { CartSheet } from './features/CartSheet';
import { ProductSheet } from './features/ProductSheet';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import { CartProvider } from './state/cart';
import { CatalogProvider, useCatalog } from './state/catalog';
import { useSeo } from './lib/seo';

const Admin = lazy(() => import('./admin/AdminApp'));

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 80);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Seo() {
  const { catalog } = useCatalog();
  useSeo(catalog);
  return null;
}

function PublicSite() {
  return (
    <CartProvider>
      <Seo />
      <a href="#conteudo" className="fixed left-3 top-3 z-[90] -translate-y-24 rounded-lg bg-ink px-4 py-2 text-white focus:translate-y-0">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cardapio" element={<MenuPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <MobileCartBar />
      <CartSheet />
      <ProductSheet />
    </CartProvider>
  );
}

function NotFound() {
  return (
    <div className="mx-auto max-w-md px-6 pb-10 pt-32 text-center">
      <h1 className="font-serif text-[2.4rem] leading-none">Página não encontrada</h1>
      <a href={import.meta.env.BASE_URL} className="btn-primary mt-6">Voltar ao início</a>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider>
      <CatalogProvider>
        <ScrollManager />
        <Routes>
          <Route
            path="/admin/*"
            element={
              <Suspense fallback={<p className="p-10 text-center text-ink-3">Carregando painel…</p>}>
                <Admin />
              </Suspense>
            }
          />
          <Route path="/*" element={<PublicSite />} />
        </Routes>
      </CatalogProvider>
    </ToastProvider>
  );
}
