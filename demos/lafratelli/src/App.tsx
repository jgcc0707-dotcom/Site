import { useState } from 'react';
import { OrderProvider } from './order/Order';
import { OrderFloat } from './sections/Footer';
import { Menu, type Tab } from './sections/Menu';
import { AboutWhy, BuildYourOwn, ExploreMenu, FeatureStrip, InstaStrip, ModelFooter, ModelHeader, ModelHero, Popular } from './sections/Model';

export default function App() {
  const [tab, setTab] = useState<Tab>('pizzas');
  return (
    <OrderProvider>
      <a href="#cardapio" className="fixed left-3 top-3 z-[100] -translate-y-24 bg-mel px-4 py-2 font-bold text-noir focus:translate-y-0">Pular para o cardápio</a>
      <ModelHeader />
      <main>
        <ModelHero />
        <FeatureStrip />
        <Popular />
        <BuildYourOwn />
        <ExploreMenu onPick={setTab} />
        <Menu tab={tab} setTab={setTab} />
        <AboutWhy />
        <InstaStrip />
      </main>
      <ModelFooter />
      <OrderFloat />
    </OrderProvider>
  );
}
