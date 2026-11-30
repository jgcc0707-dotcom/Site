import { site } from '@/config/site';

/** Perguntas frequentes — só respostas que refletem o funcionamento real do site. */
export function faqItems(opts: { halfEnabled: boolean; halfPricing: 'maior' | 'media' }) {
  const payments = site.payments.map((p) => p.label).join(', ').replace(/, ([^,]*)$/, ' ou $1');
  const items = [
    {
      q: 'Como faço meu pedido pelo site?',
      a: 'Escolha as pizzas no cardápio, defina tamanho e observações e revise tudo no carrinho. Ao finalizar, o pedido abre no WhatsApp da Tramonti já formatado: é só tocar em enviar.',
    },
    ...(opts.halfEnabled
      ? [
          {
            q: 'Posso pedir pizza meio a meio?',
            a: `Pode. No sabor escolhido, ative "Pizza meio a meio" e selecione o segundo sabor. ${
              opts.halfPricing === 'media' ? 'O valor é a média dos dois sabores.' : 'Vale o preço do sabor mais caro.'
            }`,
          },
        ]
      : []),
    {
      q: 'Preciso pagar pelo site?',
      a: `Não. O site não processa pagamentos. Você paga na entrega ou na retirada: ${payments}.`,
    },
    {
      q: 'Qual é a taxa de entrega e o tempo de preparo?',
      a: 'A Tramonti confirma a taxa de entrega e o tempo de preparo pelo WhatsApp, logo depois de receber o seu pedido.',
    },
    {
      q: 'Posso retirar no local?',
      a: `Sim. Na finalização, escolha "Retirar no local". O endereço é ${site.address.full}.`,
    },
    {
      q: 'Onde vejo promoções e novidades?',
      a: `No Instagram ${site.instagram.handle}, nos destaques de Promoções e Novidades.`,
    },
  ];
  return items;
}

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  };
}
