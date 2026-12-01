import { ArrowUpRight, Flame, Phone } from 'lucide-react';
import { restaurant, whatsappUrl } from '../config/restaurant';
import { Magnetic } from '../components/Magnetic';
import { InstagramIcon, WhatsAppIcon } from '../components/icons';
import { img } from '../components/img';

export function FinalCta() {
  return (
    <section className="relative isolate overflow-hidden py-32 sm:py-44" aria-labelledby="cta-titulo">
      <img src={img('prato-carne.webp')} alt="" loading="lazy" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30 [filter:saturate(1.4)]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_center,rgba(255,90,31,0.35),#07070A_70%)]" />
      <div className="mx-auto max-w-5xl px-5 text-center sm:px-8">
        <h2 id="cta-titulo" className="font-display text-[clamp(3rem,11vw,9rem)] uppercase leading-[0.9] text-bone">
          Ainda está com fome? <span className="text-fire-gradient">A gente resolve.</span>
        </h2>
        <div className="mt-12 flex justify-center">
          <Magnetic strength={0.5}>
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-16 items-center gap-3 rounded-full bg-gradient-to-r from-fire via-ember to-neon px-10 text-lg font-bold uppercase tracking-wider text-void shadow-[0_0_60px_rgba(255,90,31,0.6)] transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt"
            >
              <WhatsAppIcon className="h-6 w-6" /> Fazer meu pedido
              <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-night pb-28 pt-16 sm:pb-12">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 md:grid-cols-3">
        <div>
          <a href="#topo" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-fire to-ember">
              <Flame className="h-5 w-5 text-void" strokeWidth={2.4} />
            </span>
            <span className="font-display text-2xl uppercase text-bone">{restaurant.name}</span>
          </a>
          <p className="mt-4 max-w-xs text-sm text-bone/60">Restaurante em {restaurant.city} – {restaurant.state}. {restaurant.tagline}</p>
        </div>
        <nav aria-label="Rodapé">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-volt">Navegue</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-bone/75">
            {[
              ['#sobre', 'Sobre'],
              ['#cardapio', 'Cardápio'],
              ['#galeria', 'Galeria'],
              ['#depoimentos', 'Depoimentos'],
              ['#local', 'Localização'],
            ].map(([h, l]) => (
              <li key={h}>
                <a href={h} className="hover:text-fire">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-volt">Contato</p>
          <ul className="mt-4 space-y-3 text-sm text-bone/75">
            <li>{restaurant.address}</li>
            <li>
              <a href={restaurant.phone.href} className="inline-flex items-center gap-2 hover:text-fire">
                <Phone className="h-4 w-4" /> {restaurant.phone.display}
              </a>
            </li>
            <li>
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fire">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </li>
            <li>
              <a href={restaurant.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-fire">
                <InstagramIcon className="h-4 w-4" /> {restaurant.instagram.handle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl px-5 text-xs text-bone/45 sm:px-8">
        © {new Date().getFullYear()} {restaurant.name}. Site demonstrativo — dados, preços e depoimentos são ilustrativos.
      </p>
    </footer>
  );
}

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fazer pedido ou reserva pelo WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-[60] grid h-16 w-16 place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volt rounded-full"
    >
      <span aria-hidden className="absolute inset-0 animate-pulsering rounded-full bg-[#25D366]/60 motion-reduce:animate-none" />
      <span className="relative grid h-16 w-16 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_0_30px_rgba(37,211,102,0.6)] transition hover:scale-110">
        <WhatsAppIcon className="h-8 w-8" />
      </span>
    </a>
  );
}
