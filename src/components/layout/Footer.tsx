import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Emblem, Wordmark } from '@/components/brand/Emblem';
import { HoursList } from '@/components/layout/Hours';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/icons';
import { Container, Ornament } from '@/components/ui/Section';
import { navigation } from '@/config/navigation';
import { site } from '@/config/site';
import { whatsappContactUrl } from '@/modules/cart/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-gold/15 bg-ink pb-28 pt-20 sm:pb-12 lg:pt-28">
      <Emblem className="pointer-events-none absolute -right-24 -top-10 h-[28rem] w-[28rem] text-gold/[0.04]" />
      <Container>
        <div className="grid gap-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              <Emblem className="h-12 w-12 text-gold" />
              <Wordmark />
            </Link>
            <p className="mt-7 max-w-xs font-display text-2xl italic leading-snug text-cream/85">
              Forno a lenha e massa de longa fermentação, em Presidente Prudente.
            </p>
            <div className="mt-8 flex gap-3">
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram (abre em nova aba)"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={whatsappContactUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp (abre em nova aba)"
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={site.phone.href}
                aria-label={`Ligar para ${site.phone.display}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-cream/15 text-cream/80 transition hover:border-gold hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <Phone className="h-4 w-4" strokeWidth={1.6} />
              </a>
            </div>
          </div>

          <nav aria-label="Rodapé">
            <p className="text-eyebrow font-semibold uppercase text-gold">Navegue</p>
            <ul className="mt-6 space-y-3.5">
              {[{ to: '/', label: 'Início' }, ...navigation].map((n) => (
                <li key={n.to}>
                  <Link to={n.to} className="text-cream/75 transition hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="text-eyebrow font-semibold uppercase text-gold">Visite</p>
            <address className="mt-6 space-y-4 not-italic text-cream/75">
              <a
                href={site.maps.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex gap-3 transition hover:text-gold"
              >
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.neighborhood}
                  <br />
                  {site.address.city} – {site.address.state}
                  <ArrowUpRight className="ml-1 inline h-3.5 w-3.5 opacity-0 transition group-hover:opacity-100" />
                </span>
              </a>
              <a href={site.phone.href} className="flex gap-3 transition hover:text-gold">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-gold" strokeWidth={1.6} />
                {site.phone.display}
              </a>
            </address>
          </div>

          <div>
            <p className="text-eyebrow font-semibold uppercase text-gold">Horários</p>
            <HoursList compact className="mt-6" />
          </div>
        </div>

        <Ornament className="mt-20" />
        <div className="mt-8 flex flex-col items-center justify-between gap-3 text-center text-xs text-cream/60 sm:flex-row sm:text-left">
          <p>© {year} {site.name}. Todos os direitos reservados.</p>
          <p>Pedidos confirmados pelo estabelecimento via WhatsApp.</p>
        </div>
      </Container>
    </footer>
  );
}
