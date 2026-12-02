/**
 * Modelo de dados do cardápio. Espelha as tabelas de supabase/schema.sql.
 * Todas as regras de negócio (divisão de sabores, preços por tamanho, bordas, adicionais,
 * taxa de entrega e formas de pagamento) são DADOS configuráveis — nada fica fixo no código.
 */

export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = domingo

/** Como cobrar uma pizza com mais de um sabor. */
export type FlavorPricing = 'highest' | 'average' | 'proportional';

export type DeliveryFeeMode = 'none' | 'fixed' | 'by_neighborhood';

export interface OpeningPeriod {
  weekday: Weekday;
  opens: string; // "18:00"
  closes: string; // "23:30" (pode passar da meia-noite: "01:00")
}

export interface Settings {
  storeName: string;
  tagline: string;
  /** Texto curto exibido no banner principal */
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string | null;
  logoUrl: string | null;
  /** Só dígitos, com DDI: 5518999999999 */
  whatsapp: string;
  phone: string;
  address: string;
  city: string;
  instagram: string;
  /** Cor principal da marca (hex) — aplicada no site inteiro */
  brandColor: string;
  deliveryEnabled: boolean;
  pickupEnabled: boolean;
  deliveryFeeMode: DeliveryFeeMode;
  deliveryFee: number;
  deliveryEta: string; // ex.: "40–60 min" (texto livre informado pela loja)
  minOrder: number;
  paymentMethods: string[];
  /** Forma de pagamento que aceita troco (ex.: "Dinheiro") */
  cashMethod: string;
  flavorPricing: FlavorPricing;
  hours: OpeningPeriod[];
  /** Nota e avaliações públicas (ex.: Google) informadas pela loja */
  rating: number | null;
  ratingCount: number | null;
  reviews: { author: string; text: string; source: string }[];
  /** Link do local no Google Maps */
  mapsUrl: string;
  /** Texto exibido no embed do mapa (endereço completo) */
  mapsQuery: string;
}

export type CategoryKind = 'pizza' | 'simple';

export interface Category {
  id: string;
  name: string;
  description: string;
  kind: CategoryKind;
  sort: number;
  active: boolean;
}

export interface Size {
  id: string;
  name: string;
  /** Ex.: "8 fatias · 35 cm" */
  detail: string;
  maxFlavors: number;
  sort: number;
  active: boolean;
}

export interface Product {
  id: string;
  categoryId: string;
  /** Número do sabor no cardápio da loja (ex.: "07"). Opcional. */
  code: string;
  name: string;
  description: string;
  ingredients: string[];
  imageUrl: string | null;
  /** Preço para produtos simples (bebidas, sobremesas, combos). */
  price: number | null;
  /** Preço por tamanho (somente pizzas): sizeId -> preço */
  sizePrices: Record<string, number>;
  /** Variações obrigatórias de produto simples (ex.: "Original", "Zero Açúcar") */
  options: string[];
  featured: boolean;
  active: boolean;
  sort: number;
}

export interface Crust {
  id: string;
  name: string;
  /** Preço por tamanho: sizeId -> preço. Tamanho ausente = borda indisponível nele. */
  sizePrices: Record<string, number>;
  active: boolean;
  sort: number;
}

export interface Extra {
  id: string;
  name: string;
  price: number;
  active: boolean;
  sort: number;
}

export interface Neighborhood {
  id: string;
  name: string;
  fee: number;
  active: boolean;
}

export type PromotionKind = 'percent_product' | 'percent_category' | 'banner';

export interface Promotion {
  id: string;
  title: string;
  description: string;
  kind: PromotionKind;
  /** Percentual (0–100) para descontos */
  value: number;
  productId: string | null;
  categoryId: string | null;
  imageUrl: string | null;
  startsAt: string | null; // ISO date (YYYY-MM-DD)
  endsAt: string | null;
  active: boolean;
}

export interface Catalog {
  settings: Settings;
  categories: Category[];
  sizes: Size[];
  products: Product[];
  crusts: Crust[];
  extras: Extra[];
  neighborhoods: Neighborhood[];
  promotions: Promotion[];
}

/** Escolhas feitas pelo cliente para um item. */
export interface PizzaChoice {
  kind: 'pizza';
  sizeId: string;
  flavorIds: string[]; // 1..maxFlavors
  crustId: string | null;
  extraIds: string[];
}
export interface SimpleChoice {
  kind: 'simple';
  productId: string;
  option: string | null;
}
export type ItemChoice = PizzaChoice | SimpleChoice;

export interface CartItem {
  id: string;
  choice: ItemChoice;
  quantity: number;
  notes: string;
}
