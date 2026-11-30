import { MapPin, Navigation, Phone } from 'lucide-react';
import { HoursList } from '@/components/layout/Hours';
import { ButtonAnchor } from '@/components/ui/Button';
import { InstagramIcon, WhatsAppIcon } from '@/components/ui/icons';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { Reveal } from '@/components/ui/Reveal';
import { Container, SectionHeading } from '@/components/ui/Section';
import { site } from '@/config/site';
import { whatsappContactUrl } from '@/modules/cart/whatsapp';

export function ContactCards() {
  const cards = [
    { icon: MapPin, label: 'Endereço', value: site.address.full, href: site.maps.directions, external: true, cta: 'Como chegar' },
    { icon: Phone, label: 'Telefones', value: `${site.phone.display} · ${site.mobile.display}`, href: site.phone.href, cta: 'Ligar agora' },
    { icon: WhatsAppIcon, label: 'WhatsApp', value: site.phone.display, href: whatsappContactUrl(), external: true, cta: 'Enviar mensagem' },
    { icon: InstagramIcon, label: 'Instagram', value: site.instagram.handle, href: site.instagram.url, external: true, cta: 'Seguir' },
  ];
  return (
    <ul className="grid gap-px bg-cream/10 sm:grid-cols-2">
      {cards.map((c) => (
        <li key={c.label} className="bg-ink">
          <a
            href={c.href}
            {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="group flex h-full flex-col gap-4 p-6 transition duration-500 ease-lux hover:bg-graphite focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-flame sm:p-7"
          >
            <c.icon className="h-5 w-5 text-flame" strokeWidth={1.5} />
            <div>
              <p className="text-[0.66rem] font-semibold uppercase tracking-[0.22em] text-cream/60">{c.label}</p>
              <p className="mt-2 text-cream">{c.value}</p>
            </div>
            <span className="mt-auto text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-flame/80 transition group-hover:text-flame">
              {c.cta} →
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

export function VisitUs() {
  return (
    <section className="relative bg-graphite py-24 sm:py-32 lg:py-40" aria-labelledby="visit-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHeading
              numeral="VI"
              eyebrow="Onde estamos"
              title={
                <span id="visit-title">
                  Vila Tabajara, <em className="text-flame-soft">Presidente Prudente</em>
                </span>
              }
              lead={site.address.full}
            />
            <Reveal delay={0.1} className="mt-10">
              <HoursList />
            </Reveal>
            <Reveal delay={0.15} className="mt-10 flex flex-col gap-3 min-[460px]:flex-row">
              <ButtonAnchor href={whatsappContactUrl()} target="_blank" rel="noopener noreferrer" variant="green">
                <WhatsAppIcon className="h-4 w-4" /> Pedir pelo WhatsApp
              </ButtonAnchor>
              <ButtonAnchor href={site.maps.directions} target="_blank" rel="noopener noreferrer" variant="outline">
                <Navigation className="h-4 w-4" /> Como chegar
              </ButtonAnchor>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <MapEmbed className="aspect-[4/5] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[32rem]" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
