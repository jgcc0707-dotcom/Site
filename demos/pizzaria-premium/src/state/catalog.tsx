import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { repo } from '../data';
import type { Catalog, Category, Product } from '../lib/types';

interface Ctx {
  catalog: Catalog | null;
  error: string | null;
  reload: () => Promise<void>;
  /** Categorias ativas que têm produtos ativos, em ordem */
  visibleCategories: Category[];
  productsOf: (categoryId: string) => Product[];
  priceRange: (categoryId: string) => { sizeId: string; min: number; max: number }[];
}
const C = createContext<Ctx | null>(null);
export const useCatalog = () => useContext(C)!;

const hexToRgb = (hex: string) => {
  const m = /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})$/i.exec(hex);
  return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : null;
};

/** Aplica a cor da marca configurada no painel ao site inteiro. */
function applyBrand(hex: string) {
  const rgb = hexToRgb(hex);
  if (!rgb) return;
  const deep = rgb.map((v) => Math.round(v * 0.72));
  const soft = rgb.map((v) => Math.round(v + (255 - v) * 0.9));
  const r = document.documentElement.style;
  r.setProperty('--brand', rgb.join(' '));
  r.setProperty('--brand-deep', deep.join(' '));
  r.setProperty('--brand-soft', soft.join(' '));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', hex);
}

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    try {
      setError(null);
      const c = await repo.loadCatalog();
      c.categories.sort((a, b) => a.sort - b.sort);
      c.products.sort((a, b) => a.sort - b.sort);
      c.sizes.sort((a, b) => a.sort - b.sort);
      setCatalog(c);
      applyBrand(c.settings.brandColor);
    } catch (e) {
      setError((e as Error).message || 'Não foi possível carregar o cardápio.');
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  const value = useMemo<Ctx>(() => {
    const productsOf = (id: string) => catalog?.products.filter((p) => p.categoryId === id) ?? [];
    return {
      catalog,
      error,
      reload,
      productsOf,
      visibleCategories: catalog?.categories.filter((c) => productsOf(c.id).length > 0) ?? [],
      priceRange: (id) =>
        (catalog?.sizes ?? [])
          .map((s) => {
            const v = productsOf(id).map((p) => p.sizePrices[s.id]).filter((x): x is number => x != null);
            return v.length ? { sizeId: s.id, min: Math.min(...v), max: Math.max(...v) } : null;
          })
          .filter((x): x is NonNullable<typeof x> => !!x),
    };
  }, [catalog, error, reload]);

  return <C.Provider value={value}>{children}</C.Provider>;
}
