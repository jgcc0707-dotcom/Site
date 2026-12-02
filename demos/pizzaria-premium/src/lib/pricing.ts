import type { CartItem, Catalog, ItemChoice, PizzaChoice, Product, Promotion } from './types';

/** Arredonda para centavos evitando erros de ponto flutuante (0,1 + 0,2). */
export const money = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

const today = (now: Date) => now.toISOString().slice(0, 10);

/** Promoção vigente na data (sem data = sem limite). */
export function isPromoLive(p: Promotion, now = new Date()) {
  if (!p.active || p.kind === 'banner') return false;
  const d = today(now);
  if (p.startsAt && d < p.startsAt) return false;
  if (p.endsAt && d > p.endsAt) return false;
  return true;
}

/** Maior desconto percentual vigente para o produto (por produto ou por categoria). */
export function discountFor(product: Product, cat: Pick<Catalog, 'promotions'>, now = new Date()) {
  let best = 0;
  for (const p of cat.promotions) {
    if (!isPromoLive(p, now)) continue;
    const hit = (p.kind === 'percent_product' && p.productId === product.id) || (p.kind === 'percent_category' && p.categoryId === product.categoryId);
    if (hit) best = Math.max(best, Math.min(100, Math.max(0, p.value)));
  }
  return best;
}

const applyDiscount = (price: number, pct: number) => money(price * (1 - pct / 100));

/** Preço de um sabor em um tamanho, já com promoção. null = sabor indisponível no tamanho. */
export function flavorPrice(product: Product, sizeId: string, cat: Pick<Catalog, 'promotions'>, now = new Date()) {
  const base = product.sizePrices[sizeId];
  if (base == null) return null;
  return applyDiscount(base, discountFor(product, cat, now));
}

/** Preço de produto simples, já com promoção. */
export function simplePrice(product: Product, cat: Pick<Catalog, 'promotions'>, now = new Date()) {
  if (product.price == null) return null;
  return applyDiscount(product.price, discountFor(product, cat, now));
}

export interface PizzaBreakdown {
  base: number; // valor dos sabores conforme a regra da loja
  crust: number;
  extras: number;
  unit: number; // total de 1 unidade
}

/**
 * Valor de uma pizza montada, conforme a regra de divisão configurada:
 * - highest: cobra o sabor mais caro
 * - average: média dos sabores
 * - proportional: soma de (preço do sabor ÷ número de sabores) — equivale à média, com arredondamento por fração
 */
export function pizzaPrice(choice: PizzaChoice, cat: Catalog, now = new Date()): PizzaBreakdown {
  const prices = choice.flavorIds.map((id) => {
    const p = cat.products.find((x) => x.id === id);
    if (!p) throw new Error(`Sabor não encontrado: ${id}`);
    const v = flavorPrice(p, choice.sizeId, cat, now);
    if (v == null) throw new Error(`Sabor ${p.name} indisponível neste tamanho`);
    return v;
  });
  if (!prices.length) throw new Error('Escolha ao menos um sabor');
  const n = prices.length;
  let base: number;
  switch (cat.settings.flavorPricing) {
    case 'highest':
      base = Math.max(...prices);
      break;
    case 'average':
      base = money(prices.reduce((a, b) => a + b, 0) / n);
      break;
    case 'proportional':
      base = money(prices.reduce((a, b) => a + money(b / n), 0));
      break;
  }
  const crust = choice.crustId ? (cat.crusts.find((c) => c.id === choice.crustId)?.sizePrices[choice.sizeId] ?? 0) : 0;
  const extras = money(choice.extraIds.reduce((t, id) => t + (cat.extras.find((e) => e.id === id)?.price ?? 0), 0));
  return { base, crust, extras, unit: money(base + crust + extras) };
}

export function unitPrice(choice: ItemChoice, cat: Catalog, now = new Date()) {
  if (choice.kind === 'pizza') return pizzaPrice(choice, cat, now).unit;
  const p = cat.products.find((x) => x.id === choice.productId);
  const v = p ? simplePrice(p, cat, now) : null;
  if (v == null) throw new Error('Produto indisponível');
  return v;
}

/** Item válido com o catálogo atual? (o catálogo pode mudar depois que o cliente montou o carrinho) */
export function validateItem(item: CartItem, cat: Catalog): string | null {
  try {
    const c = item.choice;
    if (c.kind === 'pizza') {
      const size = cat.sizes.find((s) => s.id === c.sizeId && s.active);
      if (!size) return 'Tamanho indisponível';
      if (c.flavorIds.length < 1 || c.flavorIds.length > size.maxFlavors) return `Este tamanho aceita até ${size.maxFlavors} sabor(es)`;
      for (const id of c.flavorIds) if (!cat.products.find((p) => p.id === id && p.active)) return 'Sabor indisponível';
      if (c.crustId && !cat.crusts.find((x) => x.id === c.crustId && x.active && x.sizePrices[c.sizeId] != null)) return 'Borda indisponível';
      for (const id of c.extraIds) if (!cat.extras.find((e) => e.id === id && e.active)) return 'Adicional indisponível';
    } else {
      const p = cat.products.find((x) => x.id === c.productId && x.active);
      if (!p) return 'Produto indisponível';
      if (p.options.length && (!c.option || !p.options.includes(c.option))) return 'Escolha uma opção';
    }
    unitPrice(c, cat);
    return null;
  } catch (e) {
    return (e as Error).message;
  }
}

export interface Totals {
  subtotal: number;
  deliveryFee: number | null; // null = a combinar
  total: number;
}

export function cartTotals(items: CartItem[], cat: Catalog, opts: { mode: 'delivery' | 'pickup'; neighborhoodId?: string | null }, now = new Date()): Totals {
  const subtotal = money(items.reduce((t, i) => t + unitPrice(i.choice, cat, now) * i.quantity, 0));
  let deliveryFee: number | null = 0;
  if (opts.mode === 'delivery') {
    const s = cat.settings;
    if (s.deliveryFeeMode === 'fixed') deliveryFee = s.deliveryFee;
    else if (s.deliveryFeeMode === 'by_neighborhood') deliveryFee = cat.neighborhoods.find((n) => n.id === opts.neighborhoodId && n.active)?.fee ?? null;
    else deliveryFee = null; // 'none' = taxa não cadastrada → combinar com a loja
  }
  return { subtotal, deliveryFee, total: money(subtotal + (deliveryFee ?? 0)) };
}
