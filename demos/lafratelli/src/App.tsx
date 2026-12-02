import { useState } from 'react';
import { OrderProvider } from './order/Order';
import { Footer, OrderFloat } from './sections/Footer';
import { AboutWhy, Benefits, BuildDeals, ExploreMenu, FullMenu, Popular, StayUpdated } from './sections/Home';
import { Header, Hero, PromoBar } from './sections/Top';

export default function App() {
  const [tab, setTab] = useState<'pizzas' | 'extras' | 'bebidas'>('pizzas');
  return (
    <OrderProvider>
      <a href="#cardapio" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded bg-mel px-4 py-2 font-display font-semibold uppercase text-carvao focus:translate-y-0">
        Pular para o cardápio
      </a>
      <PromoBar />
      <Header />
      <main>
        <Hero />
        <Benefits />
        <Popular />
        <BuildDeals />
        <ExploreMenu onPick={setTab} />
        <FullMenu tab={tab} setTab={setTab} />
        <AboutWhy />
        <StayUpdated />
      </main>
      <Footer />
      <OrderFloat />
    </OrderProvider>
  );
}
