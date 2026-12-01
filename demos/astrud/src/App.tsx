import { About } from './sections/About';
import { Floating } from './sections/FloatingGroup';
import { Gallery } from './sections/Gallery';
import { HappyWine } from './sections/HappyWine';
import { MenuSection } from './sections/MenuSection';
import { Celebration, Contact, Footer, InstagramBand, Space, Tpm } from './sections/More';
import { Reservation } from './sections/Reservation';
import { Header, Hero } from './sections/Top';
import { DishModalProvider } from './order/DishModal';
import { OrderProvider } from './order/OrderContext';
import { OrderDrawer } from './order/OrderDrawer';

export default function App() {
  return (
    <OrderProvider>
      <DishModalProvider>
        <a href="#cardapio" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded bg-tangerine px-4 py-2 font-semibold text-forest-deep focus:translate-y-0">
          Pular para o cardápio
        </a>
        <Header />
        <main>
          <Hero />
          <About />
          <MenuSection />
          <HappyWine />
          <Celebration />
          <Space />
          <Tpm />
          <Gallery />
          <Reservation />
          <Contact />
          <InstagramBand />
        </main>
        <Footer />
        <OrderDrawer />
        <Floating />
      </DishModalProvider>
    </OrderProvider>
  );
}
