/**
 * Dados iniciais da Brasita Pizzaria Delivery — extraídos do site oficial brasitapizzaria.com.
 * Usados (1) no modo local, sem banco, e (2) para gerar supabase/seed.sql.
 *
 * O que NÃO consta no site oficial ficou vazio/desligado, para a pizzaria configurar no painel:
 * regra de meio a meio (cada tamanho aceita 1 sabor até ser configurado), bordas, adicionais,
 * taxa de entrega, formas de pagamento, sobremesas, combos e promoções.
 */
import raw from './brasita-cardapio.json';
import type { Catalog, Category, OpeningPeriod, Product, Weekday } from '../lib/types';

type RawPizza = { n: string; name: string; desc: string; broto: number | null; grande: number | null };
type RawDrink = { name: string; desc: string; price: number; options: string[] };

const slug = (s: string) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

/** Fotos reais publicadas pela Brasita, apenas nos sabores correspondentes. */
const photos: Record<string, string> = {
  Palmito: 'img/palmito.webp',
  'Kinder Bueno': 'img/pizza-kinder.webp',
  'Ferrero Rocher': 'img/pizza-ferrero.webp',
};

/** Ingredientes a partir da descrição oficial ("a, b, c e d."). */
const ingredientsOf = (desc: string) =>
  desc
    .replace(/\.$/, '')
    .split(/,\s*|\s+e\s+(?=[^,]+$)/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s[0].toUpperCase() + s.slice(1));

const hours: OpeningPeriod[] = (
  [
    [0, '18:00', '23:30'],
    [1, '18:00', '23:30'],
    [2, '18:00', '23:30'],
    // quarta-feira: fechado
    [4, '18:00', '23:45'],
    [5, '18:00', '23:59'],
    [6, '18:00', '23:59'],
  ] as [Weekday, string, string][]
).map(([weekday, opens, closes]) => ({ weekday, opens, closes }));

const pizzaCats = (raw.categories as { id: string; title: string; items: RawPizza[] }[]).map((c, i) => ({
  cat: { id: c.id, name: c.title, description: '', kind: 'pizza', sort: i, active: true } satisfies Category,
  items: c.items,
}));

const categories: Category[] = [
  ...pizzaCats.map((c) => c.cat),
  { id: 'bebidas', name: 'Bebidas', description: '', kind: 'simple', sort: 10, active: true },
  { id: 'sobremesas', name: 'Sobremesas', description: '', kind: 'simple', sort: 11, active: true },
  { id: 'combos', name: 'Combos e promoções', description: '', kind: 'simple', sort: 12, active: true },
];

let sort = 0;
const products: Product[] = [
  ...pizzaCats.flatMap(({ cat, items }) =>
    items.map(
      (p): Product => ({
        id: `${cat.id}-${p.n}-${slug(p.name)}`,
        categoryId: cat.id,
        code: p.n,
        name: p.name,
        description: p.desc,
        ingredients: ingredientsOf(p.desc),
        imageUrl: photos[p.name] ?? null,
        price: null,
        sizePrices: { ...(p.broto != null ? { broto: p.broto } : {}), ...(p.grande != null ? { grande: p.grande } : {}) },
        options: [],
        featured: !!photos[p.name],
        active: true,
        sort: sort++,
      }),
    ),
  ),
  ...(raw.drinks as RawDrink[]).map(
    (d): Product => ({
      id: `bebida-${slug(d.name)}`,
      categoryId: 'bebidas',
      code: '',
      name: d.name,
      description: d.desc,
      ingredients: [],
      imageUrl: null,
      price: d.price,
      sizePrices: {},
      options: d.options,
      featured: false,
      active: true,
      sort: sort++,
    }),
  ),
];

const mapsQuery = 'Brasita Pizzaria Delivery, R. Cristo Redentor, 615 – Jardim Caiçara, Presidente Prudente – SP, 19050-640';

export const seedCatalog: Catalog = {
  settings: {
    storeName: 'Brasita Pizzaria Delivery',
    tagline: 'Pizza Delivery',
    heroTitle: 'Massa de longa fermentação, molho especial da casa.',
    heroSubtitle: 'Escolha seus sabores, monte o pedido e envie direto para o nosso WhatsApp.',
    heroImage: 'img/cut-morango.webp',
    logoUrl: 'img/logo.webp',
    whatsapp: '551839083800',
    phone: '(18) 3908-3800',
    address: 'R. Cristo Redentor, 615 – Jardim Caiçara',
    city: 'Presidente Prudente – SP, 19050-640',
    instagram: '@brasitapizzaria',
    brandColor: '#7F0416',
    deliveryEnabled: true,
    pickupEnabled: true,
    deliveryFeeMode: 'none',
    deliveryFee: 0,
    deliveryEta: '',
    minOrder: 0,
    paymentMethods: [],
    cashMethod: 'Dinheiro',
    flavorPricing: 'highest',
    hours,
    rating: 4.8,
    ratingCount: 94,
    reviews: [
      { author: 'Douglas Gomes', text: 'A melhor e mais saborosa pizza da cidade! Sempre peço e recomendo', source: 'Google' },
      { author: 'Ju Beijo Chiclete', text: 'Sem mi-mi-mi uma pizza única, saborosa e sem mais ou menos. Na medida e no sabor exato. Eu particularmente sou apaixonado desde a massa até os o ingredientes. Parabéns à todos da Brasita Pizzaria Delivery', source: 'Google' },
      { author: 'Gabriela Freitas', text: 'A melhor pizza super recomendo top qualidade é um sabor surreal', source: 'Google' },
      { author: 'Vinicius Santana', text: 'Uma delícia de sabor !', source: 'Google' },
      { author: 'Junior Nabor', text: 'Top as pizza', source: 'Google' },
    ],
    mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapsQuery)}`,
    mapsQuery,
  },
  categories,
  sizes: [
    { id: 'broto', name: 'Broto', detail: '', maxFlavors: 1, sort: 0, active: true },
    { id: 'grande', name: 'Grande', detail: '', maxFlavors: 1, sort: 1, active: true },
  ],
  products,
  crusts: [],
  extras: [],
  neighborhoods: [],
  promotions: [],
};
