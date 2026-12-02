import { useCallback, useEffect, useState } from 'react';

export interface BagItem {
  id: string;
  /** Título curto, ex.: "Pizza 2 sabores" */
  title: string;
  /** Linhas de detalhe (sabores, borda, adicionais, observação) */
  details: string[];
  unit: number;
  qty: number;
}

const KEY = 'lafratelli:sacola:v1';

function load(): BagItem[] {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(raw) ? raw.filter((i) => i && typeof i.unit === 'number' && i.qty > 0) : [];
  } catch {
    return [];
  }
}

/** Sacola persistida no aparelho. Itens idênticos são somados. */
export function useBag() {
  const [items, setItems] = useState<BagItem[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(items));
    } catch {
      /* navegação privada: segue só em memória */
    }
  }, [items]);

  const add = useCallback((it: Omit<BagItem, 'id'>) => {
    const id = [it.title, ...it.details].join('|');
    setItems((xs) => (xs.some((x) => x.id === id) ? xs.map((x) => (x.id === id ? { ...x, qty: x.qty + it.qty } : x)) : [...xs, { ...it, id }]));
  }, []);
  const setQty = useCallback((id: string, qty: number) => setItems((xs) => (qty < 1 ? xs.filter((x) => x.id !== id) : xs.map((x) => (x.id === id ? { ...x, qty } : x)))), []);
  const clear = useCallback(() => setItems([]), []);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.unit * i.qty, 0);
  return { items, add, setQty, clear, count, total };
}
export type Bag = ReturnType<typeof useBag>;
