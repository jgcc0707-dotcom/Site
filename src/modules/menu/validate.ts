import type { Menu, Product } from './types';

/**
 * Validação defensiva do cardápio JSON: um erro de digitação no arquivo
 * não pode derrubar o site. Produtos inválidos são descartados e reportados
 * no console para quem estiver editando.
 */
export function parseMenu(raw: unknown): Menu {
  if (!raw || typeof raw !== 'object') throw new Error('Cardápio em formato inválido.');
  const data = raw as Record<string, unknown>;
  if (!Array.isArray(data.categories) || !Array.isArray(data.products)) {
    throw new Error('O cardápio precisa conter "categories" e "products".');
  }

  const categories = data.categories
    .filter((c): c is { id: string; name: string; description?: string } =>
      !!c && typeof c === 'object' && typeof (c as any).id === 'string' && typeof (c as any).name === 'string',
    )
    .map((c) => ({ id: c.id, name: c.name, description: c.description }));
  const catIds = new Set(categories.map((c) => c.id));

  const products: Product[] = [];
  const seen = new Set<string>();
  for (const p of data.products as any[]) {
    const problems: string[] = [];
    if (!p || typeof p !== 'object') continue;
    if (typeof p.id !== 'string' || !p.id) problems.push('id ausente');
    if (seen.has(p.id)) problems.push('id duplicado');
    if (typeof p.name !== 'string' || !p.name) problems.push('nome ausente');
    if (!catIds.has(p.category)) problems.push(`categoria "${p.category}" inexistente`);
    if (!Array.isArray(p.sizes) || p.sizes.length === 0) problems.push('sem tamanhos');
    const sizes = Array.isArray(p.sizes)
      ? p.sizes
          .filter((s: any) => s && typeof s.id === 'string' && typeof s.label === 'string')
          .map((s: any) => ({
            id: s.id,
            label: s.label,
            detail: typeof s.detail === 'string' ? s.detail : undefined,
            price: typeof s.price === 'number' && Number.isFinite(s.price) && s.price >= 0 ? s.price : null,
          }))
      : [];
    if (problems.length) {
      if (import.meta.env.DEV) console.warn(`[cardápio] produto ignorado (${p?.id ?? '?'}):`, problems.join(', '));
      continue;
    }
    seen.add(p.id);
    products.push({
      id: p.id,
      category: p.category,
      name: p.name,
      description: typeof p.description === 'string' ? p.description : '',
      ingredients: Array.isArray(p.ingredients) ? p.ingredients.filter((i: unknown) => typeof i === 'string') : [],
      image: typeof p.image === 'string' ? p.image : undefined,
      sizes,
      tags: Array.isArray(p.tags) ? p.tags.filter((t: unknown) => typeof t === 'string') : [],
      featured: !!p.featured,
      available: p.available !== false,
    });
  }

  const h = data.halfAndHalf as Record<string, unknown> | undefined;
  const halfAndHalf =
    h && typeof h === 'object'
      ? {
          enabled: h.enabled === true,
          groups: Array.isArray(h.groups)
            ? (h.groups as unknown[])
                .filter(Array.isArray)
                .map((g) => (g as unknown[]).filter((c): c is string => typeof c === 'string' && catIds.has(c)))
                .filter((g) => g.length)
            : [],
          pricing: (h.pricing === 'media' ? 'media' : 'maior') as 'maior' | 'media',
        }
      : undefined;

  return {
    status: data.status === 'oficial' ? 'oficial' : 'exemplo',
    halfAndHalf,
    updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : undefined,
    notice: typeof data.notice === 'string' ? data.notice : undefined,
    categories: categories.filter((c) => products.some((p) => p.category === c.id)),
    products,
  };
}
