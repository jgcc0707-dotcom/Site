import { useEffect, useState } from 'react';
import type { CartItem } from './types';

const KEY = 'tramonti:ultimo-pedido:v1';

export interface LastOrder {
  items: CartItem[];
  sentAt: string;
}

export function saveLastOrder(items: CartItem[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ items, sentAt: new Date().toISOString() } satisfies LastOrder));
    window.dispatchEvent(new Event('tramonti:ultimo-pedido'));
  } catch {
    /* armazenamento indisponível */
  }
}

function read(): LastOrder | null {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    return v && Array.isArray(v.items) && v.items.length ? v : null;
  } catch {
    return null;
  }
}

/** Último pedido enviado neste aparelho (para "Repetir pedido"). */
export function useLastOrder() {
  const [order, setOrder] = useState<LastOrder | null>(null);
  useEffect(() => {
    const sync = () => setOrder(read());
    sync();
    window.addEventListener('tramonti:ultimo-pedido', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('tramonti:ultimo-pedido', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return order;
}

export function relativeDay(iso: string) {
  const d = new Date(iso);
  const days = Math.floor((Date.now() - d.getTime()) / 86_400_000);
  if (days <= 0) return 'hoje';
  if (days === 1) return 'ontem';
  if (days < 30) return `há ${days} dias`;
  return d.toLocaleDateString('pt-BR');
}
