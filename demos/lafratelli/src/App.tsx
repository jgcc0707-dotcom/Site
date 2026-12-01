import { OrderProvider } from './order/Order';
import { Footer, OrderFloat } from './sections/Footer';
import { Gallery } from './sections/Gallery';
import { Menu } from './sections/Menu';
import { Contact, Featured, GiantPhoto, Manifesto } from './sections/Story';
import { Header, Hero } from './sections/Top';

export default function App() {
  return (
    <OrderProvider>
      <a href="#cardapio" className="fixed left-3 top-3 z-[100] -translate-y-24 bg-cream px-4 py-2 font-semibold text-noir focus:translate-y-0">Pular para o cardápio</a>
      <Header />
      <main>
        <Hero />
        <Manifesto />
        <GiantPhoto />
        <Featured />
        <Menu />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <OrderFloat />
    </OrderProvider>
  );
}
