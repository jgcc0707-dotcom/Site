import { OrderProvider } from './order/Order';
import { Carta } from './sections/Carta';
import { Contact, Footer, OrderFloat, TwoFlavours } from './sections/Closing';
import { Header, VideoHero } from './sections/Opening';
import { Manifesto, Showcase } from './sections/Showcase';

export default function App() {
  return (
    <OrderProvider>
      <a href="#cardapio" className="label fixed left-3 top-3 z-[100] -translate-y-24 bg-paper px-4 py-3 text-vinho focus:translate-y-0">
        Pular para o cardápio
      </a>
      <Header />
      <main>
        <VideoHero />
        <Manifesto />
        <Showcase />
        <Carta />
        <TwoFlavours />
        <Contact />
      </main>
      <Footer />
      <OrderFloat />
    </OrderProvider>
  );
}
