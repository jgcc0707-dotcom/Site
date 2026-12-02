/**
 * La Fratelli Pizza — dados do cardápio oficial (páginas 1, 2 e 3) e da bio do
 * Instagram oficial @lafratelli.pizza.
 * Campos vazios ('' ou []) ainda NÃO foram confirmados pela pizzaria: ficam ocultos no site.
 */
export const brand = {
  name: 'La Fratelli Pizza',
  short: 'La Fratelli',
  /** linha usada no cardápio impresso */
  tagline: 'Pizzaria Express',
  /** bio do Instagram */
  slogan: 'A melhor pizza artesanal!',
  city: 'Presidente Prudente – SP',
  instagram: { handle: '@lafratelli.pizza', url: 'https://www.instagram.com/lafratelli.pizza/' },
  instagramCall: 'Acompanhe novidades, lançamentos e promoções.',
  intro: 'Produzidas artesanalmente com massa de longa fermentação, respeitando o tempo necessário para desenvolver sabor e qualidade.',
  rules: ['Aceitamos pizzas com até 2 sabores.', 'Nas pizzas com 2 sabores, prevalece o valor do sabor de maior preço.'],

  /** Bio do Instagram: "19h00 às 23h00 - segunda fechado" */
  schedule: { opens: 19, closes: 23, closedWeekdays: [1] as number[], label: '19h às 23h', closedLabel: 'Segunda fechado' },
  /** Bio do Instagram: "Apenas delivery!" */
  modes: ['entrega'] as ('entrega' | 'retirada')[],

  /**
   * Aviso no topo do site (ex.: o post "Temporariamente fechados — mudança de endereço").
   * Vazio = sem aviso.
   */
  notice: '',

  /* ---------- A CONFIRMAR com a pizzaria ---------- */
  /** WhatsApp oficial, só dígitos com 55 (o link da bio aparece cortado: wa.me/551…). Vazio = o pedido é copiado. */
  whatsapp: '',
  phone: { display: '', href: '' },
  /** Em mudança de endereço (post do Instagram): só preencher com o endereço novo. */
  address: '',
  story: '',
};

/** Aberto agora? Calcula pelo horário da bio (fuso de Brasília). */
export function openStatus(now = new Date()) {
  const br = new Date(now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
  const { opens, closes, closedWeekdays } = brand.schedule;
  const day = br.getDay();
  const h = br.getHours() + br.getMinutes() / 60;
  const openToday = !closedWeekdays.includes(day);
  if (openToday && h >= opens && h < closes) return { open: true, text: `Aberto agora · até ${closes}h` };
  if (openToday && h < opens) return { open: false, text: `Fechado · abre hoje às ${opens}h` };
  let d = (day + 1) % 7;
  while (closedWeekdays.includes(d)) d = (d + 1) % 7;
  const names = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'];
  return { open: false, text: `Fechado · abre ${d === (day + 1) % 7 ? 'amanhã' : names[d]} às ${opens}h` };
}

export interface Pizza {
  code: string;
  name: string;
  desc: string;
  price: number;
  /** Foto PROVISÓRIA (banco de imagens) até receber as fotos oficiais. */
  photo: string;
}

export const pizzas: Pizza[] = [
  { code: 'PZ100', name: 'Muçarela', desc: 'Molho artesanal de tomate, muçarela especial, orégano e azeitonas roxas.', price: 69.9, photo: 'pizza-queijos.webp' },
  { code: 'PZ101', name: 'Calabresa', desc: 'Molho artesanal de tomate, muçarela especial, calabresa fatiada, cebola, orégano e azeitonas roxas.', price: 69.9, photo: 'queijo-derretendo.webp' },
  { code: 'PZ102', name: 'Portuguesa', desc: 'Molho artesanal de tomate, muçarela especial, presunto, ervilha, ovo, cebola, orégano e azeitonas roxas.', price: 76.9, photo: 'pizza-ovo-azeitonas.webp' },
  { code: 'PZ103', name: 'Portuguesa Especial', desc: 'Molho artesanal de tomate, muçarela especial, presunto, bacon crocante, ervilha, ovo, cebola, orégano e azeitonas roxas.', price: 83.9, photo: 'pizza-colorida.webp' },
  { code: 'PZ104', name: '4 Queijos', desc: 'Molho artesanal de tomate, muçarela especial, catupiry, gorgonzola, parmesão, orégano e azeitonas roxas.', price: 83.9, photo: 'pizza-tomates-rusticos.webp' },
  { code: 'PZ105', name: 'Bacon', desc: 'Molho artesanal de tomate, muçarela especial, bacon crocante, orégano e azeitonas roxas.', price: 79.9, photo: 'pizza-borda-tostada.webp' },
  { code: 'PZ106', name: 'Palmito', desc: 'Molho artesanal de tomate, muçarela especial, palmito selecionado, orégano e azeitonas roxas.', price: 79.9, photo: 'margherita-farinha.webp' },
  { code: 'PZ107', name: 'Alho', desc: 'Molho artesanal de tomate, muçarela especial, alho dourado, bacon crocante, orégano e azeitonas roxas.', price: 89.9, photo: 'fatia-mao.webp' },
  { code: 'PZ108', name: 'Margherita', desc: 'Molho artesanal de tomate, muçarela especial, tomate cereja, manjericão fresco, orégano e azeitonas roxas.', price: 79.9, photo: 'margherita-napoletana.webp' },
  { code: 'PZ109', name: 'Frango com Bacon', desc: 'Molho artesanal de tomate, muçarela especial, frango desfiado, bacon crocante, orégano e azeitonas roxas.', price: 82.9, photo: 'pizza-cogumelos.webp' },
  { code: 'PZ110', name: 'Catufrango', desc: 'Molho artesanal de tomate, muçarela especial, frango desfiado, catupiry, orégano e azeitonas roxas.', price: 89.9, photo: 'pizza-fatiada-tabua.webp' },
  { code: 'PZ111', name: 'Civeta', desc: 'Molho artesanal de tomate, muçarela especial, calabresa, bacon crocante, parmesão, alho dourado, orégano e azeitonas roxas.', price: 84.9, photo: 'pizza-folhas-escura.webp' },
  { code: 'PZ112', name: 'Bella Itália', desc: 'Molho artesanal de tomate, muçarela especial, tomate seco, bacon crocante, manjericão fresco, orégano e azeitonas roxas.', price: 89.9, photo: 'pizza-rucula.webp' },
  { code: 'PZ113', name: 'La Fratelli', desc: 'Molho artesanal de tomate, muçarela especial, parmesão, salame, calabresa, tomate seco, creme de leite, orégano e azeitonas roxas.', price: 96.9, photo: 'pizza-pepperoni.webp' },
];

export const borda = { code: 'BD101', name: 'Borda cremosa de catupiry', price: 12 };

export const adicionais = [
  { code: 'AD100', name: 'Ovo', price: 4 },
  { code: 'AD101', name: 'Bacon', price: 7 },
  { code: 'AD102', name: 'Calabresa', price: 7 },
  { code: 'AD103', name: 'Catupiry', price: 12 },
];

export const bebidas = [
  { code: 'BB100', name: 'Coca-Cola 2L', note: '', price: 17 },
  { code: 'BB101', name: 'Coca-Cola 2L', note: 'Zero açucar', price: 17 },
  { code: 'BB102', name: 'Tubaina Funada 2L', note: '', price: 13 },
  { code: 'BB103', name: 'Tubaina Funada 2L', note: 'Zero Açucar', price: 13 },
];

export const img = (f: string) => `${import.meta.env.BASE_URL}img/${f}`;
export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const wa = (text: string) => (brand.whatsapp ? `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}` : '');

/**
 * Foto da capa do cardápio. Para usar a foto REAL da pizzaria:
 * coloque o arquivo em public/img/ (ex.: capa-real.webp), troque `file` e marque `real: true`
 * (o selo "Imagem ilustrativa" some automaticamente).
 */
export const capa = { file: 'hero-forno-a-lenha.webp', real: false, alt: 'Pizza saindo do forno' };
