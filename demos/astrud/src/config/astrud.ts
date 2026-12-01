/**
 * DADOS DO ASTRUD — tudo aqui veio do cardápio enviado pelo restaurante.
 * Campos vazios ('') ainda não foram informados: ficam ocultos no site até serem preenchidos.
 */
export const astrud = {
  name: 'Astrud',
  signature: 'Vinho • Gastronomia • Boas companhias',
  motto: ['Bons vinhos', 'Boas companhias', 'Sempre uma boa ideia'],

  phone: {
    display: '(18) 99616-9070',
    href: 'tel:+5518996169070',
  },

  /** Preencha com o número (somente dígitos, com 55) se este telefone atender pelo WhatsApp. */
  whatsapp: '',

  /** A preencher — não constam no cardápio. */
  address: '',
  city: '',
  hours: [] as { days: string; time: string }[],
  instagram: { handle: '', url: '' },
} as const;

export const telLink = astrud.phone.href;
export const whatsappLink = (text = 'Olá! Gostaria de falar com o Astrud.') =>
  astrud.whatsapp ? `https://wa.me/${astrud.whatsapp}?text=${encodeURIComponent(text)}` : '';
