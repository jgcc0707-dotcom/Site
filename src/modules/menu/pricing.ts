import type { HalfAndHalfConfig, Menu, Product, ProductSize } from './types';

/** Configuração padrão quando o cardápio não define meio a meio. */
export const defaultHalf: HalfAndHalfConfig = { enabled: false, groups: [], pricing: 'maior' };

/** Grupo de categorias combináveis ao qual o produto pertence (ou null). */
export function halfGroup(menu: Menu | null, product: Product): string[] | null {
  const cfg = menu?.halfAndHalf;
  if (!cfg?.enabled) return null;
  return cfg.groups.find((g) => g.includes(product.category)) ?? null;
}

/** Sabores que podem formar a outra metade (mesmo grupo, mesmo tamanho, disponíveis). */
export function halfCandidates(menu: Menu | null, product: Product, sizeId: string): Product[] {
  const group = halfGroup(menu, product);
  if (!menu || !group) return [];
  return menu.products.filter(
    (p) => p.id !== product.id && p.available !== false && group.includes(p.category) && p.sizes.some((s) => s.id === sizeId),
  );
}

/** Preço da pizza meio a meio para um tamanho, pela regra configurada. */
export function halfPrice(
  a: ProductSize[],
  b: ProductSize[],
  sizeId: string,
  pricing: HalfAndHalfConfig['pricing'],
): number | null {
  const pa = a.find((s) => s.id === sizeId)?.price;
  const pb = b.find((s) => s.id === sizeId)?.price;
  if (pa == null || pb == null) return null;
  return pricing === 'media' ? Math.round(((pa + pb) / 2) * 100) / 100 : Math.max(pa, pb);
}
