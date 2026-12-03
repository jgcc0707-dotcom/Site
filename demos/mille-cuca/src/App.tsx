import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { CartSheet } from './components/CartSheet';
import { FloatingCart, Footer, Header, TopBar } from './components/Layout';
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import OrderPage from './pages/OrderPage';
import { StoreProvider } from './state/store';

const Admin = lazy(() => import('./admin/AdminApp'));

function Scroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash && pathname === '/') {
      const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 60);
      return () => clearTimeout(t);
    }
    if (!hash) scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function Site() {
  return (
    <StoreProvider>
      <a href="#conteudo" className="fixed left-3 top-3 z-[90] -translate-y-24 rounded-full bg-choco px-4 py-2 text-creme focus:translate-y-0">Pular para o conteúdo</a>
      <TopBar />
      <Header />
      <main id="conteudo">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cardapio" element={<MenuPage />} />
          <Route path="/pedido/:id" element={<OrderPage />} />
          <Route path="*" element={<div className="py-24 text-center"><h1 className="font-serif text-3xl">Página não encontrada</h1></div>} />
        </Routes>
      </main>
      <Footer />
      <FloatingCart />
      <CartSheet />
    </StoreProvider>
  );
}

export default function App() {
  return (
    <>
      <Scroll />
      <Routes>
        <Route path="/admin/*" element={<Suspense fallback={<p className="p-10 text-center">Carregando painel…</p>}><Admin /></Suspense>} />
        <Route path="/*" element={<Site />} />
      </Routes>
    </>
  );
}
