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
  /** Link do site original (abre o local no Google Maps). */
  maps: 'https://www.google.com/maps/search/?api=1&query=Brasita%20Pizzaria%20Delivery%2C%20R.%20Cristo%20Redentor%2C%20615%20%E2%80%93%20Jardim%20Cai%C3%A7ara%2C%20Presidente%20Prudente%20%E2%80%93%20SP%2C%2019050-640',
  mapsQuery: 'Brasita Pizzaria Delivery, R. Cristo Redentor, 615 – Jardim Caiçara, Presidente Prudente – SP, 19050-640',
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

/** Texto do selo: "Aberto agora" ou quando abre de novo (considera a quarta fechada). */
export function statusLabel(d = new Date()) {
  if (openNow(d)) return { open: true, text: 'Aberto agora' };
  const m = d.getHours() * 60 + d.getMinutes();
  for (let k = 0; k < 7; k++) {
    const day = (d.getDay() + k) % 7;
    const h = brasita.hours[day];
    if (!h) continue;
    if (k === 0 && m > toMin(h[0])) continue;
    const when = k === 0 ? 'hoje' : k === 1 ? 'amanhã' : days[day].toLowerCase();
    return { open: false, text: `Fechado agora · abrimos ${when} às ${h[0]}` };
  }
  return { open: false, text: 'Fechado agora' };
}

/**
 * Google Maps.
 * - Com VITE_GOOGLE_MAPS_EMBED_KEY: Maps Embed API oficial (modo "place", marcador no endereço).
 * - Sem chave: embed público do Google Maps, também com marcador no endereço.
 * Rotas: Maps URLs (api=1) — sem origem, o Google usa a localização atual do visitante.
 */
const embedKey = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY as string | undefined;
const q = encodeURIComponent(brasita.mapsQuery);
export const mapsEmbedUrl = embedKey
  ? `https://www.google.com/maps/embed/v1/place?key=${embedKey}&q=${q}&language=pt-BR&region=BR`
  : `https://maps.google.com/maps?q=${q}&hl=pt-BR&z=17&output=embed`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${q}`;

export const img = (f: string) => `${import.meta.env.BASE_URL}img/${f}`;
export const wa = (text: string) => `https://wa.me/${brasita.whatsapp}?text=${encodeURIComponent(text)}`;
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
