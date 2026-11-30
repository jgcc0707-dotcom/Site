import { Navigation } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { HoursList } from '@/components/layout/Hours';
import { PageHeader } from '@/components/sections/PageHeader';
import { ContactCards } from '@/components/sections/VisitUs';
import { ButtonAnchor } from '@/components/ui/Button';
import { WhatsAppIcon } from '@/components/ui/icons';
import { MapEmbed } from '@/components/ui/MapEmbed';
import { Reveal } from '@/components/ui/Reveal';
import { Container, Eyebrow } from '@/components/ui/Section';
import { site } from '@/config/site';
import { breadcrumbSchema, restaurantSchema } from '@/lib/schema';
import { whatsappContactUrl } from '@/modules/cart/whatsapp';

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Localização e contato"
        path="/contato"
        description={`Tramonti Pizza Delivery: ${site.address.full}. Telefone ${site.phone.display}. Peça pelo WhatsApp ou siga ${site.instagram.handle} no Instagram.`}
        image="pizza-tomates-rusticos"
        jsonLd={[
          restaurantSchema(),
          breadcrumbSchema([
            { name: 'Início', path: '/' },
            { name: 'Contato', path: '/contato' },
          ]),
        ]}
      />
      <PageHeader
        compact
        crumb="Contato"
        eyebrow="Localização e contato"
        title={
          <>
            Venha nos <em className="text-flame-soft">encontrar</em>
          </>
        }
        lead={site.address.full}
        image="pizza-tomates-rusticos"
        imageAlt="Pizza rústica com tomates-cereja e alecrim sobre mesa escura"
      />

      <section className="bg-ink py-20 sm:py-28" aria-label="Contato">
        <Container>
          <div className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
            <div className="space-y-14">
              <Reveal>
                <ContactCards />
              </Reveal>
              <Reveal delay={0.08}>
                <Eyebrow>Horários</Eyebrow>
                <h2 className="mt-5 font-display text-[2rem] text-cream">Funcionamento</h2>
                <HoursList className="mt-8" />
              </Reveal>
              <Reveal delay={0.12} className="flex flex-col gap-3 min-[460px]:flex-row">
                <ButtonAnchor href={whatsappContactUrl()} target="_blank" rel="noopener noreferrer" variant="green">
                  <WhatsAppIcon className="h-4 w-4" /> Pedir pelo WhatsApp
                </ButtonAnchor>
                <ButtonAnchor href={site.maps.directions} target="_blank" rel="noopener noreferrer" variant="outline">
                  <Navigation className="h-4 w-4" /> Traçar rota
                </ButtonAnchor>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <MapEmbed className="aspect-square sm:aspect-[4/3] lg:sticky lg:top-28 lg:aspect-[4/5]" />
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
