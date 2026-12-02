import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { uid } from '../lib/format';
import { unitPrice, validateItem } from '../lib/pricing';
import type { CartItem, Product } from '../lib/types';
import { useCatalog } from './catalog';

const KEY = 'brasita:carrinho:v2';

interface Ctx {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (item: Omit<CartItem, 'id'>) => void;
  replace: (id: string, item: Omit<CartItem, 'id'>) => void;
  remove: (id: string) => CartItem | undefined;
  restore: (item: CartItem, index: number) => void;
  setQty: (id: string, q: number) => void;
  clear: () => void;
  /** Interface: produto em montagem e carrinho aberto */
  editing: { product: Product; item?: CartItem } | null;
  openProduct: (product: Product, item?: CartItem) => void;
  closeProduct: () => void;
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
}
const C = createContext<Ctx | null>(null);
export const useCart = () => useContext(C)!;

function load(): CartItem[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}
const sameChoice = (a: Omit<CartItem, 'id'>, b: CartItem) => JSON.stringify([a.choice, a.notes]) === JSON.stringify([b.choice, b.notes]);

export function CartProvider({ children }: { children: ReactNode }) {
  const { catalog } = useCatalog();
  const [raw, setRaw] = useState<CartItem[]>(load);
  const rawRef = useRef(raw);
  rawRef.current = raw;
  const [editing, setEditing] = useState<Ctx['editing']>(null);
  const [cartOpen, setCartOpen] = useState(false);

  // Remove itens que deixaram de existir no cardápio (produto desativado, preço removido…)
  const items = useMemo(() => (catalog ? raw.filter((i) => validateItem(i, catalog) === null) : raw), [raw, catalog]);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(raw));
    } catch {
      /* sem armazenamento: carrinho só em memória */
    }
  }, [raw]);

  const add = useCallback((it: Omit<CartItem, 'id'>) => {
    setRaw((xs) => {
      const same = xs.find((x) => sameChoice(it, x));
      return same ? xs.map((x) => (x === same ? { ...x, quantity: Math.min(30, x.quantity + it.quantity) } : x)) : [...xs, { ...it, id: uid() }];
    });
  }, []);
  const replace = useCallback((id: string, it: Omit<CartItem, 'id'>) => setRaw((xs) => xs.map((x) => (x.id === id ? { ...it, id } : x))), []);
  const remove = useCallback((id: string) => {
    const removed = rawRef.current.find((x) => x.id === id);
    setRaw((xs) => xs.filter((x) => x.id !== id));
    return removed;
  }, []);
  const restore = useCallback((item: CartItem, index: number) => setRaw((xs) => [...xs.slice(0, index), item, ...xs.slice(index)]), []);
  const setQty = useCallback((id: string, q: number) => setRaw((xs) => xs.map((x) => (x.id === id ? { ...x, quantity: Math.max(1, Math.min(30, q)) } : x))), []);
  const clear = useCallback(() => setRaw([]), []);

  const value: Ctx = {
    items,
    count: items.reduce((n, i) => n + i.quantity, 0),
    subtotal: catalog ? items.reduce((t, i) => t + unitPrice(i.choice, catalog) * i.quantity, 0) : 0,
    add,
    replace,
    remove,
    restore,
    setQty,
    clear,
    editing,
    openProduct: (product, item) => setEditing({ product, item }),
    closeProduct: () => setEditing(null),
    cartOpen,
    setCartOpen,
  };
  return <C.Provider value={value}>{children}</C.Provider>;
}
