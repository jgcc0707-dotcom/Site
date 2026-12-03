export interface Category { id: string; name: string; subtitle: string; sort: number; active: boolean }
export interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  /** null = "Preço a confirmar": aparece no cardápio, mas não pode ser pedido */
  price: number | null;
  image_url: string | null;
  badge: string;
  available: boolean;
  active: boolean;
  sort: number;
}
export interface Store { accepting_orders: boolean; pickup_enabled: boolean; delivery_enabled: boolean; delivery_fee: number; payment_methods: string[] }
export interface Settings extends Store { notify_email: string }
export interface Menu { store: Store; categories: Category[]; products: Product[] }

export type OrderStatus = 'novo' | 'aceito' | 'recusado' | 'em_preparo' | 'pronto' | 'saiu_entrega' | 'finalizado';
export interface OrderItem { name: string; unit_price: number; quantity: number; notes: string; line_total: number; product_id: string | null }
export interface Order {
  id: string;
  number: number;
  status: OrderStatus;
  customer_name: string;
  customer_phone: string;
  mode: 'retirada' | 'entrega';
  address: string;
  payment_method: string;
  notes: string;
  subtotal: number;
  delivery_fee: number;
  total: number;
  refusal_reason: string;
  created_at: string;
  updated_at: string;
  items?: OrderItem[];
}
export interface PlaceOrderInput {
  idempotency_key: string;
  customer_name: string;
  customer_phone: string;
  mode: 'retirada' | 'entrega';
  address: string;
  payment_method: string;
  notes: string;
  items: { product_id: string; quantity: number; notes: string }[];
}
export interface PlacedOrder { id: string; number: number; status: OrderStatus; total: number; access_token: string; created_at: string; duplicate: boolean }
export interface OrderTrack { number: number; status: OrderStatus; refusal_reason: string; updated_at: string; total: number; mode: 'retirada' | 'entrega' }

export const STATUS: Record<OrderStatus, { label: string; customer: string }> = {
  novo: { label: 'Novo', customer: 'Pedido recebido — aguardando a confirmação da loja' },
  aceito: { label: 'Aceito', customer: 'A loja aceitou seu pedido' },
  recusado: { label: 'Recusado', customer: 'A loja não pôde aceitar este pedido' },
  em_preparo: { label: 'Em preparação', customer: 'Seu pedido está sendo preparado' },
  pronto: { label: 'Pronto para retirada', customer: 'Pronto! Pode retirar no balcão' },
  saiu_entrega: { label: 'Saiu para entrega', customer: 'Seu pedido saiu para entrega' },
  finalizado: { label: 'Finalizado', customer: 'Pedido finalizado. Obrigado!' },
};
/** Próximos passos permitidos (mesma regra da função set_order_status no banco) */
export const NEXT: Record<OrderStatus, OrderStatus[]> = {
  novo: ['aceito', 'recusado'],
  aceito: ['em_preparo', 'recusado'],
  em_preparo: ['pronto', 'saiu_entrega'],
  pronto: ['finalizado', 'saiu_entrega'],
  saiu_entrega: ['finalizado'],
  recusado: [],
  finalizado: [],
};
