export type MenuStatus = 'oficial' | 'exemplo';

export interface MenuCategory {
  /** Identificador usado na URL (?categoria=) — sem espaços ou acentos. */
  id: string;
  name: string;
  description?: string;
}

export interface ProductSize {
  id: string;
  /** Ex.: "Média", "Grande", "Lata 350 ml". */
  label: string;
  /** Informação complementar: "6 fatias", "30 cm"… */
  detail?: string;
  /** Preço em reais. Use null para "sob consulta". */
  price: number | null;
}

export interface Product {
  id: string;
  category: string;
  name: string;
  description: string;
  ingredients: string[];
  /** Chave de imagem (nome do arquivo em assets/photos, sem extensão) ou URL absoluta. */
  image?: string;
  sizes: ProductSize[];
  tags?: string[];
  featured?: boolean;
  /** false = aparece como "Indisponível no momento". */
  available?: boolean;
}

export interface HalfAndHalfConfig {
  enabled: boolean;
  /** Grupos de categorias que podem ser combinadas entre si (ex.: [["tradicionais","especiais"],["doces"]]). */
  groups: string[][];
  /** "maior": cobra o sabor mais caro · "media": média dos dois sabores. */
  pricing: 'maior' | 'media';
}

export interface Menu {
  status: MenuStatus;
  halfAndHalf?: HalfAndHalfConfig;
  updatedAt?: string;
  notice?: string;
  categories: MenuCategory[];
  products: Product[];
}
