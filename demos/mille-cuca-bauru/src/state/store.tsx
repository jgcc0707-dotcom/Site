import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { repo } from '../data';
import { money } from '../lib/format';
import type { Menu, Product } from '../lib/types';

export interface CartLine { productId: string; qty: number; notes: string }

interface Ctx {
  menu: Menu | null;
  error: string | null;
  reload: () => Promise<void>;
  product: (id: string) => Product | undefined;
  lines: CartLine[];
  /** só itens que continuam disponíveis e com preço */
  valid: (CartLine & { product: Product })[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  setQty: (id: string, q: number) => void;
  setNotes: (id: string, n: string) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  toast: string;
  notify: (t: string) => void;
}
const C = createContext<Ctx | null>(null);
export const useStore = () => useContext(C)!;
const KEY = 'mc:carrinho:v1';

export function StoreProvider({ children }: { children: ReactNode }) {
  const [menu, setMenu] = useState<Menu | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lines, setLines] = useState<CartLine[]>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  });
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState('');

  const reload = useCallback(async () => {
    try {
      setError(null);
      setMenu(await repo.loadMenu());
    } catch (e) {
      setError((e as Error).message || 'Não foi possível carregar o cardápio.');
    }
  }, []);
  useEffect(() => {
    reload();
  }, [reload]);
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* sem armazenamento */
    }
  }, [lines]);

  const value = useMemo<Ctx>(() => {
    const product = (id: string) => menu?.products.find((p) => p.id === id);
    const valid = lines.map((l) => ({ ...l, product: product(l.productId)! })).filter((l) => l.product && l.product.available && l.product.price != null);
    return {
      menu,
      error,
      reload,
      product,
      lines,
      valid,
      count: valid.reduce((n, l) => n + l.qty, 0),
      subtotal: money(valid.reduce((t, l) => t + (l.product.price ?? 0) * l.qty, 0)),
      add: (id) => setLines((ls) => (ls.some((l) => l.productId === id) ? ls.map((l) => (l.productId === id ? { ...l, qty: Math.min(50, l.qty + 1) } : l)) : [...ls, { productId: id, qty: 1, notes: '' }])),
      setQty: (id, q) => setLines((ls) => (q < 1 ? ls.filter((l) => l.productId !== id) : ls.map((l) => (l.productId === id ? { ...l, qty: Math.min(50, q) } : l)))),
      setNotes: (id, n) => setLines((ls) => ls.map((l) => (l.productId === id ? { ...l, notes: n.slice(0, 140) } : l))),
      clear: () => setLines([]),
      open,
      setOpen,
      toast,
      notify: (t) => {
        setToast(t);
        window.clearTimeout((window as unknown as { __t?: number }).__t);
        (window as unknown as { __t?: number }).__t = window.setTimeout(() => setToast(''), 2200);
      },
    };
  }, [menu, error, reload, lines, open, toast]);

  return <C.Provider value={value}>{children}</C.Provider>;
}
