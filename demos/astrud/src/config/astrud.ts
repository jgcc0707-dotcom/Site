/**
 * DADOS DO ASTRUD — fontes: cardápio oficial (PDF) e perfil do Instagram @astrudpp.
 * Campos vazios ('') ainda não foram informados: ficam ocultos no site até serem preenchidos.
 */
export const astrud = {
  name: 'Astrud',
  /** Bio do Instagram */
  kind: 'Restaurante & Wine Bar',
  tagline: 'Pronto(a) para comer bem!',
  logoTagline: 'Pronto para comer bem',
  offer: ['Happy Hour de vinho', 'Jantar', 'Finger Food'],
  /** Assinatura do cardápio */
  signature: 'Vinho • Gastronomia • Boas companhias',
  motto: ['Bons vinhos', 'Boas companhias', 'Sempre uma boa ideia'],

  phone: {
    display: '(18) 99616-9070',
    href: 'tel:+5518996169070',
  },

  /**
   * WhatsApp que recebe pedidos e reservas (somente dígitos, com 55).
   * CONFIRMAR com o restaurante se o (18) 99616-9070 atende pelo WhatsApp.
   */
  whatsapp: '5518996169070',

  address: 'Av. Washington Luiz, 1038',
  city: 'Presidente Prudente',
  state: 'SP',
  cep: '19015-150',
  maps: {
    embed: 'https://www.google.com/maps?q=Av.+Washington+Luiz,+1038,+Presidente+Prudente+-+SP,+19015-150&output=embed',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Av.+Washington+Luiz%2C+1038%2C+Presidente+Prudente+-+SP%2C+19015-150',
  },
  instagram: { handle: '@astrudpp', url: 'https://www.instagram.com/astrudpp/' },
  linktree: 'https://linktr.ee/astrudpp',

  /** A preencher — horários não informados. Enquanto vazio, o site mostra hoursNote. */
  hours: [] as { days: string; time: string }[],
  hoursNote: 'Horários a confirmar — consulte pelo telefone.',
  /** Texto institucional provisório (substituir pela história oficial). */
  aboutIsPlaceholder: true,
} as const;

export const telLink = astrud.phone.href;
export const whatsappLink = (text = 'Olá! Gostaria de falar com o Astrud.') =>
  astrud.whatsapp ? `https://wa.me/${astrud.whatsapp}?text=${encodeURIComponent(text)}` : '';
