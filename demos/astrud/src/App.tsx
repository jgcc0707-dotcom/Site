import { HappyWine } from './sections/HappyWine';
import { ALaCarte, CallFloat, Celebration, Contact, Footer, InstagramBand, Space, Tpm } from './sections/More';
import { Header, Hero } from './sections/Top';

export default function App() {
  return (
    <>
      <a href="#happy-wine" className="fixed left-3 top-3 z-[100] -translate-y-24 rounded bg-tangerine px-4 py-2 font-semibold text-forest-deep focus:translate-y-0">
        Pular para o conteúdo
      </a>
      <Header />
      <main>
        <Hero />
        <HappyWine />
        <ALaCarte />
        <Celebration />
        <Space />
        <Tpm />
        <InstagramBand />
        <Contact />
      </main>
      <Footer />
      <CallFloat />
    </>
  );
}
