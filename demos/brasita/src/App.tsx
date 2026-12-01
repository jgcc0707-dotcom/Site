import { Anatomy } from './sections/Anatomy';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Menu } from './sections/Menu';
import { About, Footer, InstagramStrip, Location, Marquee, Reviews, WhatsFloat } from './sections/Rest';
import { Showcase } from './sections/Showcase';
import { OrderProvider } from './order/Order';

export default function App() {
  return (
    <OrderProvider>
      <a href="#cardapio" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded bg-mustard px-4 py-2 font-bold text-ink focus:translate-y-0">
        Pular para o cardápio
      </a>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Anatomy />
        <Showcase />
        <Menu />
        <Reviews />
        <About />
        <Location />
        <InstagramStrip />
      </main>
      <Footer />
      <WhatsFloat />
    </OrderProvider>
  );
}
