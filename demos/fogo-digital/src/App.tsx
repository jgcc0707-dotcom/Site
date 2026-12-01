import { Cursor } from './components/Cursor';
import { About } from './sections/About';
import { FinalCta, Footer, WhatsAppFloat } from './sections/Closing';
import { Gallery } from './sections/Gallery';
import { Header } from './sections/Header';
import { Hero } from './sections/Hero';
import { Location } from './sections/Location';
import { Marquee } from './sections/Marquee';
import { MenuSection } from './sections/MenuSection';
import { Testimonials } from './sections/Testimonials';

export default function App() {
  return (
    <>
      <a href="#sobre" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded bg-volt px-4 py-2 font-bold text-void focus:translate-y-0">
        Pular para o conteúdo
      </a>
      <Cursor />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <MenuSection />
        <Gallery />
        <Testimonials />
        <Location />
        <FinalCta />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
