import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export interface OrderLine {
  key: string;
  itemId: string;
  name: string;
  /** Ex.: "Mulher · Espaguete à Carbonara" */
  variant?: string;
  unitPrice: number;
  qty: number;
}

interface Ctx {
  lines: OrderLine[];
  count: number;
  total: number;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (line: Omit<OrderLine, 'key' | 'qty'>, qty?: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  toast: string | null;
}

const OrderCtx = createContext<Ctx | null>(null);
const KEY = 'astrud:pedido:v1';

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<OrderLine[]>(() => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY) || '[]');
      return Array.isArray(v) ? v : [];
    } catch {
      return [];
    }
  });
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
    } catch {
      /* armazenamento indisponível */
    }
  }, [lines]);

  const add = useCallback<Ctx['add']>((line, qty = 1) => {
    const key = `${line.itemId}|${line.variant ?? ''}`;
    setLines((ls) => {
      const found = ls.find((l) => l.key === key);
      if (found) return ls.map((l) => (l.key === key ? { ...l, qty: Math.min(30, l.qty + qty) } : l));
      return [...ls, { ...line, key, qty }];
    });
    setToast(`${qty}× ${line.name} adicionado ao pedido`);
    window.setTimeout(() => setToast(null), 2600);
  }, []);

  const value = useMemo<Ctx>(
    () => ({
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total: lines.reduce((t, l) => t + l.qty * l.unitPrice, 0),
      open,
      setOpen,
      add,
      setQty: (key, qty) => setLines((ls) => (qty <= 0 ? ls.filter((l) => l.key !== key) : ls.map((l) => (l.key === key ? { ...l, qty: Math.min(30, qty) } : l)))),
      remove: (key) => setLines((ls) => ls.filter((l) => l.key !== key)),
      clear: () => setLines([]),
      toast,
    }),
    [lines, open, add, toast],
  );
  return <OrderCtx.Provider value={value}>{children}</OrderCtx.Provider>;
}

export function useOrder() {
  const c = useContext(OrderCtx);
  if (!c) throw new Error('useOrder fora do OrderProvider');
  return c;
}

export const brl = (n: number) => n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
