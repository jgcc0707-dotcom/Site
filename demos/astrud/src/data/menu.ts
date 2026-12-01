/** Conteúdo transcrito do cardápio oficial do Astrud (PDF enviado). */

export const happyWine = {
  title: 'Happy Wine',
  headline: '3 horas de vinho à vontade',
  wines: ['Tinto', 'Branco', 'Rosé'],
  summary: ['3 horas', '10 fingers', 'Prato principal', 'Sobremesa', 'Vinho à vontade'],
  stages: [
    {
      step: '1ª etapa',
      title: '6 fingers frios',
      items: ['Panacota salgada', 'Bombom de ricota', 'Bruschetta de tomate seco', 'Shot de frios', 'Canapé de guacamole', 'Aperitivo de salmão e pepino'],
      phrase: 'Pequenos sabores, grandes momentos',
    },
    {
      step: '2ª etapa',
      title: '4 fingers quentes',
      items: ['Bruschetta de linguiça', 'Tortinha de frango', 'Stick de frango', 'Quibe recheado com coalhada'],
      phrase: 'Sabores que aquecem a conversa',
    },
    {
      step: '3ª etapa',
      title: 'Prato principal',
      intro: 'Escolha uma opção:',
      items: ['Espaguete à Carbonara', 'Espaguete ao Sugo'],
      choice: true,
    },
    {
      step: '4ª etapa',
      title: 'Sobremesa',
      items: ['Creme de chocolate com geleia de frutas vermelhas'],
      phrase: 'O final perfeito para uma noite especial',
    },
  ],
  prices: [
    { label: 'Mulher', price: 110, detail: 'Vinho à vontade + fingers' },
    { label: 'Homem', price: 120, detail: 'Vinho à vontade + fingers' },
    { label: 'Sem vinho', price: 79, detail: 'Fingers + demais bebidas cobradas à parte' },
  ],
  rules: [
    'O Happy Wine é servido em 4 etapas.',
    'Os fingers são servidos uma vez por pessoa, sem repetição.',
    'O prato principal e a sobremesa são individuais.',
    'Os vinhos tinto, branco e rosé ficam à vontade durante as 3 horas do Happy Wine.',
    'Nossa produção é diária e artesanal. Por isso, alguns fingers podem variar de acordo com a disponibilidade dos ingredientes.',
  ],
};

export const aLaCarte = {
  dishes: [
    { name: 'Espaguete de salmão e molho branco', price: 67 },
    { name: 'Espaguete Carbonara', price: 57 },
    { name: 'Risoto de abóbora e gorgonzola', price: 57 },
    { name: 'Risoto de salmão', price: 67 },
  ],
  sides: [{ name: 'Taça de vinho avulsa', price: 20 }],
};

export const celebration = {
  occasions: ['Receber em casa', 'Inauguração', 'Noivado', 'Aniversário', 'Casamento', 'Evento corporativo', 'Coffee break', 'Brunch'],
  text: 'Conheça nossa linha Astrud Celebration: fingers, comidinhas e menus personalizados. Fale com a gente, fazemos o cardápio de acordo com a necessidade de seu evento.',
};

export const space = {
  headline: 'Faça seu aniversário aqui em nosso salão.',
  capacity: 40,
  text: 'Reserve nosso espaço, realizamos eventos para até 40 pessoas.',
  extra: 'Disponibilizamos comandas para pagamentos individuais.',
};

export const tpm = {
  title: 'TPM',
  subtitle: 'Terça para Mulheres',
  text: 'Participe do pioneiro projeto TPM, terça para Mulheres, recepcionadas pela chef Simone Alessi, sempre um evento com temas sobre o universo feminino.',
};

/* ------------------------------------------------------------------ */
/* CARDÁPIO INTERATIVO — itens com preço oficial (cardápio do Astrud). */
/* As fotos são ILUSTRATIVAS até o envio das fotos oficiais.          */
/* ------------------------------------------------------------------ */

export type MenuCategory = 'happy-wine' | 'pratos' | 'vinhos';

export interface MenuOption {
  id: string;
  label: string;
  detail?: string;
  price: number;
}

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: string;
  /** Somente texto oficial; vazio quando o cardápio não traz descrição. */
  description: string;
  details?: string[];
  image: string;
  imageIsIllustrative: boolean;
  featured?: boolean;
  /** Preço único (quando não há opções). */
  price?: number;
  /** Opções de preço (ex.: Mulher/Homem/Sem vinho). */
  options?: MenuOption[];
  /** Escolha obrigatória sem alteração de preço (ex.: prato principal do Happy Wine). */
  choice?: { label: string; values: string[] };
}

export const menuCategories: { id: MenuCategory | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Tudo' },
  { id: 'happy-wine', label: 'Happy Wine' },
  { id: 'pratos', label: 'Pratos individuais' },
  { id: 'vinhos', label: 'Para acompanhar' },
];

export const menuItems: MenuItem[] = [
  {
    id: 'happy-wine',
    category: 'happy-wine',
    name: 'Happy Wine',
    description: '3 horas de vinho à vontade — tinto, branco e rosé. 10 fingers, prato principal e sobremesa.',
    details: [
      '1ª etapa · 6 fingers frios',
      '2ª etapa · 4 fingers quentes',
      '3ª etapa · Prato principal (Espaguete à Carbonara ou Espaguete ao Sugo)',
      '4ª etapa · Creme de chocolate com geleia de frutas vermelhas',
    ],
    image: 'brinde.webp',
    imageIsIllustrative: true,
    featured: true,
    options: happyWine.prices.map((p) => ({ id: p.label.toLowerCase().replace(/\s+/g, '-'), label: p.label, detail: p.detail, price: p.price })),
    choice: { label: 'Prato principal', values: ['Espaguete à Carbonara', 'Espaguete ao Sugo'] },
  },
  { id: 'espaguete-salmao', category: 'pratos', name: 'Espaguete de salmão e molho branco', description: '', image: 'massa-cremosa.webp', imageIsIllustrative: true, price: 67 },
  { id: 'espaguete-carbonara', category: 'pratos', name: 'Espaguete Carbonara', description: '', image: 'carbonara.webp', imageIsIllustrative: true, price: 57 },
  { id: 'risoto-abobora', category: 'pratos', name: 'Risoto de abóbora e gorgonzola', description: '', image: 'risoto-abobora.webp', imageIsIllustrative: true, price: 57 },
  { id: 'risoto-salmao', category: 'pratos', name: 'Risoto de salmão', description: '', image: 'risoto-salmao.webp', imageIsIllustrative: true, price: 67 },
  { id: 'taca-vinho', category: 'vinhos', name: 'Taça de vinho avulsa', description: '', image: 'taca-vinho.webp', imageIsIllustrative: true, price: 20 },
];

/** Galeria: fotos oficiais (recortes do Instagram) primeiro; ilustrativas identificadas. */
export const galleryPhotos: { src: string; alt: string; official: boolean; w: number; h: number }[] = [
  { src: 'ig/pintura-e-vinho.webp', alt: 'Evento de pintura com vinho no Astrud', official: true, w: 356, h: 382 },
  { src: 'ig/seu-niver-aqui.webp', alt: 'Mesa posta para aniversário no salão do Astrud', official: true, w: 220, h: 220 },
  { src: 'ig/agenda-eventos.webp', alt: 'Post do Astrud: Agenda aberta para eventos de final de ano', official: true, w: 358, h: 452 },
  { src: 'foto/hero-vinho-900.webp', alt: 'Vinho tinto sendo servido na taça', official: false, w: 900, h: 1349 },
  { src: 'foto/carbonara.webp', alt: 'Espaguete à carbonara', official: false, w: 800, h: 800 },
  { src: 'foto/mesa-noite.webp', alt: 'Mesa posta à noite', official: false, w: 900, h: 1125 },
  { src: 'foto/fingers.webp', alt: 'Bruschettas servidas em tábua', official: false, w: 800, h: 800 },
  { src: 'foto/risoto-abobora.webp', alt: 'Risoto cremoso', official: false, w: 800, h: 800 },
  { src: 'foto/brinde.webp', alt: 'Brinde com taças de vinho tinto', official: false, w: 1000, h: 750 },
];
