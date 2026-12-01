/** Dados oficiais — extraídos de brasitapizzaria.com (site atual da pizzaria). */
export const brasita = {
  name: 'Brasita Pizzaria Delivery',
  short: 'Brasita',
  city: 'Presidente Prudente',
  state: 'SP',
  address: 'R. Cristo Redentor, 615 – Jardim Caiçara',
  cityLine: 'Presidente Prudente – SP, 19050-640',
  phone: { display: '(18) 3908-3800', href: 'tel:+551839083800' },
  whatsapp: '551839083800',
  instagram: { handle: '@brasitapizzaria', url: 'https://www.instagram.com/brasitapizzaria/' },
  maps: 'https://www.google.com/maps/search/?api=1&query=Brasita%20Pizzaria%20Delivery%2C%20R.%20Cristo%20Redentor%2C%20615%20%E2%80%93%20Jardim%20Cai%C3%A7ara%2C%20Presidente%20Prudente%20%E2%80%93%20SP%2C%2019050-640',
  mapsEmbed: 'https://www.google.com/maps?q=R.+Cristo+Redentor,+615+-+Jardim+Cai%C3%A7ara,+Presidente+Prudente+-+SP,+19050-640&output=embed',
  rating: { value: '4,8', count: 94 },
  highlights: ['Massa de longa fermentação', 'Molho de tomate especial da casa', 'Delivery e retirada', 'Nota 4,8 no Google'],
  about:
    'A Brasita Pizzaria Delivery fica na R. Cristo Redentor, 615, em Presidente Prudente – SP. Nosso cardápio traz massa de longa fermentação e molho de tomate especial da casa, com sabores tradicionais, especialidades, a linha Prime da Brasita e pizzas doces.',
  /** 0 = domingo. null = fechado */
  hours: [
    ['18:00', '23:30'],
    ['18:00', '23:30'],
    ['18:00', '23:30'],
    null,
    ['18:00', '23:45'],
    ['18:00', '23:59'],
    ['18:00', '23:59'],
  ] as ([string, string] | null)[],
  reviews: [
    { name: 'Douglas Gomes', text: 'A melhor e mais saborosa pizza da cidade! Sempre peço e recomendo' },
    { name: 'Ju Beijo Chiclete', text: 'Sem mi-mi-mi uma pizza única, saborosa e sem mais ou menos. Na medida e no sabor exato. Eu particularmente sou apaixonado desde a massa até os o ingredientes. Parabéns à todos da Brasita Pizzaria Delivery' },
    { name: 'Gabriela Freitas', text: 'A melhor pizza super recomendo top qualidade é um sabor surreal' },
    { name: 'Vinicius Santana', text: 'Uma delícia de sabor !' },
    { name: 'Junior Nabor', text: 'Top as pizza' },
  ],
};

export const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

const toMin = (h: string) => +h.slice(0, 2) * 60 + +h.slice(3);
/** Aberto agora? (horário local do visitante) */
export function openNow(d = new Date()) {
  const h = brasita.hours[d.getDay()];
  if (!h) return false;
  const m = d.getHours() * 60 + d.getMinutes();
  return m >= toMin(h[0]) && m <= toMin(h[1]);
}

export const img = (f: string) => `${import.meta.env.BASE_URL}img/${f}`;
export const wa = (text: string) => `https://wa.me/${brasita.whatsapp}?text=${encodeURIComponent(text)}`;
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
