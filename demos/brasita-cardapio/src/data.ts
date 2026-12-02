import cardapio from './cardapio.json';

/**
 * Brasita Pizzaria Delivery — dados extraídos do site oficial brasitapizzaria.com
 * (o mesmo arquivo de dados do site: preços Broto/Grande, sabores, descrições e bebidas).
 */
export const casa = {
  name: 'Brasita Pizzaria Delivery',
  short: 'Brasita',
  address: 'R. Cristo Redentor, 615 – Jardim Caiçara',
  cityLine: 'Presidente Prudente – SP, 19050-640',
  phone: { display: '(18) 3908-3800', href: 'tel:+551839083800' },
  whatsapp: '551839083800',
  instagram: { handle: '@brasitapizzaria', url: 'https://www.instagram.com/brasitapizzaria/' },
  maps: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Brasita Pizzaria Delivery, R. Cristo Redentor, 615 – Jardim Caiçara, Presidente Prudente – SP, 19050-640'),
  rating: { value: '4,8', count: 94 },
  intro: 'Massa de longa fermentação e molho de tomate especial da casa.',
  /** 0 = domingo; null = fechado (quarta) */
  hours: [['18:00', '23:30'], ['18:00', '23:30'], ['18:00', '23:30'], null, ['18:00', '23:45'], ['18:00', '23:59'], ['18:00', '23:59']] as ([string, string] | null)[],
};

export const days = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

export interface Pizza { n: string; name: string; desc: string; broto: number | null; grande: number | null }
export interface PizzaCategory { id: string; title: string; subtitle: string; items: Pizza[] }
export interface Drink { name: string; desc: string; price: number; options: string[] }

export const pizzaCats = cardapio.categories as PizzaCategory[];
export const drinks = cardapio.drinks as Drink[];

/** Fotos reais publicadas pela Brasita, usadas só no sabor correspondente. */
export const photos: Record<string, string> = {
  Palmito: 'palmito.webp',
  'Kinder Bueno': 'cut-kinder.webp',
  'Ferrero Rocher': 'pizza-ferrero.webp',
};

const toMin = (h: string) => +h.slice(0, 2) * 60 + +h.slice(3);
const nowBR = () => new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));

/** Aberto agora? (horário de Brasília) */
export function status() {
  const d = nowBR();
  const m = d.getHours() * 60 + d.getMinutes();
  const h = casa.hours[d.getDay()];
  if (h && m >= toMin(h[0]) && m <= toMin(h[1])) return { open: true, text: `Aberto agora · até ${h[1]}` };
  for (let k = 0; k < 7; k++) {
    const day = (d.getDay() + k) % 7;
    const hh = casa.hours[day];
    if (!hh || (k === 0 && m > toMin(hh[0]))) continue;
    const when = k === 0 ? 'hoje' : k === 1 ? 'amanhã' : days[day].toLowerCase();
    return { open: false, text: `Fechado · abre ${when} às ${hh[0]}` };
  }
  return { open: false, text: 'Fechado' };
}
export const today = () => nowBR().getDay();

export const img = (f: string) => `${import.meta.env.BASE_URL}img/${f}`;
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const wa = (text: string) => `https://wa.me/${casa.whatsapp}?text=${encodeURIComponent(text)}`;

/** Avaliações exibidas no site oficial como "via Google" (todas 5 estrelas). */
export const reviews = [
  { name: 'Douglas Gomes', text: 'A melhor e mais saborosa pizza da cidade! Sempre peço e recomendo' },
  { name: 'Ju Beijo Chiclete', text: 'Sem mi-mi-mi uma pizza única, saborosa e sem mais ou menos. Na medida e no sabor exato. Eu particularmente sou apaixonado desde a massa até os o ingredientes. Parabéns à todos da Brasita Pizzaria Delivery' },
  { name: 'Gabriela Freitas', text: 'A melhor pizza super recomendo top qualidade é um sabor surreal' },
  { name: 'Vinicius Santana', text: 'Uma delícia de sabor !' },
  { name: 'Junior Nabor', text: 'Top as pizza' },
];

/**
 * Google Maps integrado.
 * - Com VITE_GOOGLE_MAPS_EMBED_KEY (arquivo .env): Maps Embed API oficial, modo "place".
 * - Sem chave: embed público do Google Maps, com marcador no endereço.
 */
const mapsQuery = 'Brasita Pizzaria Delivery, R. Cristo Redentor, 615 – Jardim Caiçara, Presidente Prudente – SP, 19050-640';
const embedKey = import.meta.env.VITE_GOOGLE_MAPS_EMBED_KEY as string | undefined;
export const mapsEmbedUrl = embedKey
  ? `https://www.google.com/maps/embed/v1/place?key=${embedKey}&q=${encodeURIComponent(mapsQuery)}&language=pt-BR&region=BR`
  : `https://maps.google.com/maps?q=${encodeURIComponent(mapsQuery)}&hl=pt-BR&z=16&output=embed`;
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(mapsQuery)}`;
