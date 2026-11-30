import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react';
import { halfPrice } from '@/modules/menu/pricing';
import type { HalfAndHalfConfig, Product, ProductSize } from '@/modules/menu/types';
import type { CartItem } from './types';

const STORAGE_KEY = 'tramonti:cart:v1';
const MAX_QTY = 50;

type Action =
  | { type: 'hydrate'; items: CartItem[] }
  | { type: 'add'; item: CartItem }
  | { type: 'remove'; key: string }
  | { type: 'qty'; key: string; qty: number }
  | { type: 'size'; key: string; size: ProductSize }
  | { type: 'note'; key: string; note: string }
  | { type: 'clear' };

const makeKey = (productId: string, sizeId: string, note: string, halfId?: string) => {
  // ½ A + ½ B é o mesmo item que ½ B + ½ A
  const flavor = halfId ? [productId, halfId].sort().join('+') : productId;
  return `${flavor}::${sizeId}::${note.trim().toLowerCase()}`;
};

/** Recalcula a chave de um item e funde-o com outro idêntico, se houver. */
function rekey(items: CartItem[], index: number, patch: Partial<CartItem>): CartItem[] {
  const next = { ...items[index], ...patch };
  next.key = makeKey(next.productId, next.sizeId, next.note, next.half?.productId);
  const dup = items.findIndex((it, i) => i !== index && it.key === next.key);
  if (dup === -1) return items.map((it, i) => (i === index ? next : it));
  const merged = { ...items[dup], qty: Math.min(MAX_QTY, items[dup].qty + next.qty) };
  return items.filter((_, i) => i !== index).map((it) => (it.key === merged.key ? merged : it));
}

function reducer(items: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case 'hydrate':
      return action.items;
    case 'add': {
      const existing = items.find((i) => i.key === action.item.key);
      if (existing) {
        return items.map((i) =>
          i.key === action.item.key ? { ...i, qty: Math.min(MAX_QTY, i.qty + action.item.qty) } : i,
        );
      }
      return [...items, action.item];
    }
    case 'remove':
      return items.filter((i) => i.key !== action.key);
    case 'qty':
      if (action.qty <= 0) return items.filter((i) => i.key !== action.key);
      return items.map((i) => (i.key === action.key ? { ...i, qty: Math.min(MAX_QTY, action.qty) } : i));
    case 'size': {
      const idx = items.findIndex((i) => i.key === action.key);
      if (idx === -1) return items;
      const s = action.size;
      return rekey(items, idx, { sizeId: s.id, sizeLabel: s.label, sizeDetail: s.detail, unitPrice: s.price });
    }
    case 'note': {
      const idx = items.findIndex((i) => i.key === action.key);
      if (idx === -1) return items;
      return rekey(items, idx, { note: action.note.slice(0, 200) });
    }
    case 'clear':
      return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  /** true se algum item estiver "sob consulta" (sem preço definido). */
  hasUnpricedItems: boolean;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (
    product: Product,
    size: ProductSize,
    qty?: number,
    note?: string,
    half?: { product: Product; pricing: HalfAndHalfConfig['pricing'] },
  ) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  setSize: (key: string, size: ProductSize) => void;
  setNote: (key: string, note: string) => void;
  clear: () => void;
  restore: (items: CartItem[]) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(): CartItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((i) => i && typeof i.key === 'string' && i.qty > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    dispatch({ type: 'hydrate', items: readStorage() });
    setHydrated(true);
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) dispatch({ type: 'hydrate', items: readStorage() });
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* armazenamento indisponível (modo privado) — o carrinho segue em memória */
    }
  }, [items, hydrated]);

  const add = useCallback<CartContextValue['add']>((product, size, qty = 1, note = '', half) => {
    // Meio a meio: os tamanhos válidos são os comuns aos dois sabores, já com o preço da regra.
    const sizes = half
      ? product.sizes
          .filter((s) => half.product.sizes.some((h) => h.id === s.id))
          .map((s) => ({ ...s, price: halfPrice(product.sizes, half.product.sizes, s.id, half.pricing) }))
      : product.sizes;
    const chosen = sizes.find((s) => s.id === size.id) ?? size;
    dispatch({
      type: 'add',
      item: {
        key: makeKey(product.id, size.id, note, half?.product.id),
        productId: product.id,
        name: product.name,
        category: product.category,
        image: product.image,
        sizeId: chosen.id,
        sizeLabel: chosen.label,
        sizeDetail: chosen.detail,
        unitPrice: chosen.price,
        sizes,
        qty: Math.max(1, Math.min(MAX_QTY, qty)),
        note: note.trim().slice(0, 200),
        half: half ? { productId: half.product.id, name: half.product.name, image: half.product.image } : undefined,
      },
    });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + (i.unitPrice ?? 0) * i.qty, 0);
    return {
      items,
      count,
      subtotal,
      hasUnpricedItems: items.some((i) => i.unitPrice == null),
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      remove: (key) => dispatch({ type: 'remove', key }),
      setQty: (key, qty) => dispatch({ type: 'qty', key, qty }),
      setSize: (key, size) => dispatch({ type: 'size', key, size }),
      setNote: (key, note) => dispatch({ type: 'note', key, note }),
      clear: () => dispatch({ type: 'clear' }),
      restore: (restored) => dispatch({ type: 'hydrate', items: restored }),
    };
  }, [items, isOpen, add]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>.');
  return ctx;
}
