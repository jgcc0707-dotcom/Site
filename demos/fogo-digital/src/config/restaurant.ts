/**
 * DADOS DO RESTAURANTE — todos são PLACEHOLDERS de demonstração.
 * Troque aqui e o site inteiro (textos, links, SEO e Schema.org) é atualizado.
 */
export const restaurant = {
  isDemo: true, // false remove a faixa "Demonstração — conteúdo ilustrativo"
  name: 'Nome do Restaurante',
  tagline: 'Sabor que você sente antes da primeira garfada.',
  city: 'Presidente Prudente',
  state: 'SP',
  address: 'Endereço do restaurante — Presidente Prudente, SP',
  phone: { display: '(18) 0000-0000', href: 'tel:+551800000000' },
  whatsapp: {
    number: '5518000000000',
    message: 'Olá! Quero fazer um pedido/reserva.',
  },
  instagram: { handle: '@seurestaurante', url: 'https://www.instagram.com/' },
  hours: [
    { days: 'Segunda a Sexta', time: '00h00 – 00h00' },
    { days: 'Sábado', time: '00h00 – 00h00' },
    { days: 'Domingo', time: '00h00 – 00h00' },
  ],
  maps: {
    embed: 'https://www.google.com/maps?q=Presidente+Prudente,+SP&output=embed',
    directions: 'https://www.google.com/maps/dir/?api=1&destination=Presidente+Prudente%2C+SP',
  },
} as const;

export const whatsappUrl = (text: string = restaurant.whatsapp.message) =>
  `https://wa.me/${restaurant.whatsapp.number}?text=${encodeURIComponent(text)}`;
