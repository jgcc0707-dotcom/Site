import type { Category, Menu, Order, OrderStatus, OrderTrack, PlaceOrderInput, PlacedOrder, Product, Settings } from '../lib/types';

/**
 * Acesso a dados.
 * - supabase: produção (banco real, login, tempo real).
 * - demo: SOMENTE para prévia sem banco. Os pedidos ficam no navegador e NÃO chegam à loja;
 *   a interface mostra esse aviso sempre que o modo demo está ativo.
 */
export interface Repo {
  readonly mode: 'supabase' | 'demo';
  loadMenu(opts?: { all?: boolean }): Promise<Menu>;
  placeOrder(input: PlaceOrderInput): Promise<PlacedOrder>;
  trackOrder(id: string, token: string): Promise<OrderTrack | null>;
  // painel
  session(): Promise<{ email: string } | null>;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  isAdmin(): Promise<boolean>;
  listOrders(opts: { since?: string; search?: string; limit?: number }): Promise<Order[]>;
  setStatus(id: string, status: OrderStatus, reason?: string): Promise<void>;
  /** Avisa quando um pedido é criado ou atualizado. Retorna a função para parar de ouvir. */
  subscribeOrders(cb: (o: Order, kind: 'insert' | 'update') => void, onState?: (s: 'conectado' | 'reconectando') => void): () => void;
  saveProduct(p: Product): Promise<void>;
  deleteProduct(id: string): Promise<void>;
  saveCategory(c: Category): Promise<void>;
  loadSettings(): Promise<Settings>;
  saveSettings(s: Settings): Promise<void>;
  uploadImage(file: File): Promise<string>;
}

export class UserError extends Error {}
