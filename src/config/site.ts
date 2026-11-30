/**
 * Dados institucionais da Tramonti Pizza Delivery.
 * Tudo o que aparece no site (contatos, endereço, horários) é lido daqui —
 * edite este arquivo para atualizar o site inteiro.
 */

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = domingo

export interface OpeningPeriod {
  /** Dias da semana atendidos por este período (0 = domingo … 6 = sábado). */
  days: Weekday[];
  /** Horário de abertura, formato 24h "HH:MM". */
  opens: string;
  /** Horário de fechamento, formato 24h "HH:MM". Pode passar da meia-noite (ex.: "00:30"). */
  closes: string;
}

const siteUrl = (import.meta.env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') ??
  'https://www.tramontipizzadelivery.com.br';

export const site = {
  name: 'Tramonti Pizza Delivery',
  shortName: 'Tramonti',
  url: siteUrl,
  locale: 'pt_BR',
  city: 'Presidente Prudente',
  state: 'SP',

  address: {
    street: 'Avenida da Saudade, 235',
    neighborhood: 'Vila Tabajara',
    city: 'Presidente Prudente',
    state: 'SP',
    country: 'BR',
    /** Linha única usada em textos e no mapa. */
    full: 'Avenida da Saudade, 235 – Vila Tabajara, Presidente Prudente – SP',
  },

  phone: {
    display: '(18) 3222-7172',
    href: 'tel:+551832227172',
    e164: '+551832227172',
  },

  /** Segundo número divulgado na bio do Instagram. */
  mobile: {
    display: '(18) 3901-1414',
    href: 'tel:+551839011414',
    e164: '+551839011414',
  },

  /** Número que recebe os pedidos (somente dígitos, com DDI 55). */
  whatsapp: '551832227172',

  instagram: {
    handle: '@tramontipizzadelivery',
    url: 'https://www.instagram.com/tramontipizzadelivery/',
  },

  maps: {
    embed:
      'https://www.google.com/maps?q=Avenida+da+Saudade,+235,+Vila+Tabajara,+Presidente+Prudente+-+SP&output=embed',
    directions:
      'https://www.google.com/maps/dir/?api=1&destination=Avenida+da+Saudade%2C+235%2C+Vila+Tabajara%2C+Presidente+Prudente+-+SP',
  },

  /**
   * HORÁRIOS DE FUNCIONAMENTO — EDITÁVEIS
   *
   * Preencha com os horários oficiais. Enquanto a lista estiver vazia, o site
   * mostra "Consulte nossos horários" com link para telefone e WhatsApp, e o
   * selo "Aberto agora" fica oculto (nenhum horário é inventado).
   *
   * Exemplo:
   *   { days: [2, 3, 4, 5, 6, 0], opens: '18:00', closes: '23:30' },
   */
  openingHours: [] as OpeningPeriod[],

  /** Mensagem exibida junto aos horários (ex.: feriados). Deixe vazio para ocultar. */
  hoursNote: '',

  /**
   * FORMAS DE PAGAMENTO (na entrega ou retirada) — confirme com a casa.
   * `askChange: true` exibe o campo "Troco para".
   */
  payments: [
    { id: 'pix', label: 'Pix' },
    { id: 'cartao', label: 'Cartão', detail: 'na entrega/retirada' },
    { id: 'dinheiro', label: 'Dinheiro', askChange: true },
  ] as { id: string; label: string; detail?: string; askChange?: boolean }[],

  /** Diferenciais divulgados pela casa. */
  highlights: ['Forno a lenha', 'Massa de longa fermentação', 'Molho de tomate artesanal'],

  seo: {
    defaultTitle: 'Tramonti Pizza Delivery — Pizzaria em Presidente Prudente',
    titleTemplate: '%s · Tramonti Pizza Delivery',
    description:
      'Pizzas no forno a lenha, com massa de longa fermentação e molho de tomate artesanal. Monte seu pedido online e envie direto pelo WhatsApp. Tramonti Pizza Delivery, Presidente Prudente – SP.',
    ogImage: '/og-image.jpg',
  },
} as const;

export const weekdayNames = [
  'Domingo',
  'Segunda-feira',
  'Terça-feira',
  'Quarta-feira',
  'Quinta-feira',
  'Sexta-feira',
  'Sábado',
] as const;
