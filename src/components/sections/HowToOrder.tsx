import { ClipboardList, Pizza, Send } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { Container, SectionHeading } from '@/components/ui/Section';

const steps = [
  { icon: Pizza, title: 'Escolha', text: 'Navegue pelo cardápio, selecione o tamanho e deixe observações em cada pizza.' },
  { icon: ClipboardList, title: 'Revise', text: 'Ajuste quantidades, confira o subtotal e informe entrega ou retirada.' },
  { icon: Send, title: 'Envie', text: 'O pedido chega formatado ao nosso WhatsApp. A confirmação de valores e prazo é feita por lá.' },
];

export function HowToOrder() {
  return (
    <section className="relative bg-cream py-24 text-ink sm:py-32" aria-labelledby="how-title">
      <Container>
        <SectionHeading
          tone="light"
          align="center"
          numeral="III"
          eyebrow="Como pedir"
          title={<span id="how-title">Seu pedido em três passos</span>}
        />
        <ol className="mx-auto mt-16 grid max-w-5xl gap-12 md:grid-cols-3 md:gap-8 lg:mt-20">
          {steps.map((s, i) => (
            <li key={s.title} className="relative text-center">
              <Reveal delay={i * 0.1}>
                {i < steps.length - 1 && (
                  <span aria-hidden className="absolute left-[calc(50%+3.5rem)] top-9 hidden h-px w-[calc(100%-7rem)] bg-ink/15 md:block" />
                )}
                <span className="relative mx-auto grid h-[4.5rem] w-[4.5rem] place-items-center rounded-full border border-brand/30 text-brand">
                  <s.icon className="h-7 w-7" strokeWidth={1.3} />
                  <span className="absolute -right-1 -top-1 grid h-7 w-7 place-items-center rounded-full bg-brand font-display text-sm text-cream">{i + 1}</span>
                </span>
                <h3 className="mt-7 font-display text-[1.75rem] font-normal">{s.title}</h3>
                <p className="mx-auto mt-3 max-w-xs leading-relaxed text-ink/70">{s.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
        <Reveal className="mt-16 flex justify-center">
          <ButtonLink to="/cardapio" variant="green" size="lg" className="focus-visible:ring-offset-cream">
            Começar meu pedido
          </ButtonLink>
        </Reveal>
      </Container>
    </section>
  );
}
