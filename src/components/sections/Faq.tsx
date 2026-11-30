import { Plus } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { Container, SectionHeading } from '@/components/ui/Section';

/** Perguntas frequentes com <details> nativo: acessível e funciona sem JavaScript. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <section className="bg-ink py-24 sm:py-32" aria-labelledby="faq-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
        <SectionHeading
          numeral="V"
          eyebrow="Dúvidas"
          title={
            <span id="faq-title">
              Perguntas <em className="text-flame-soft">frequentes</em>
            </span>
          }
          lead="O essencial sobre pedidos, pagamento e retirada."
        />
        <Reveal delay={0.1}>
          <div className="divide-y divide-cream/10 border-y border-cream/10">
            {items.map((item) => (
              <details key={item.q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left transition hover:text-flame focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-flame [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-xl leading-snug text-cream group-hover:text-flame sm:text-[1.4rem]">{item.q}</span>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-cream/20 text-flame transition duration-500 ease-lux group-open:rotate-45 group-open:border-flame">
                    <Plus className="h-4 w-4" />
                  </span>
                </summary>
                <p className="-mt-1 max-w-2xl pb-7 pr-12 leading-relaxed text-cream/70">{item.a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
