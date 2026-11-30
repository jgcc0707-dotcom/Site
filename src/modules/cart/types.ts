export interface CartItem {
  /** productId + sizeId + observação: itens idênticos são agrupados. */
  key: string;
  productId: string;
  name: string;
  category: string;
  image?: string;
  sizeId: string;
  sizeLabel: string;
  sizeDetail?: string;
  /** Preço unitário no momento em que o item foi adicionado (null = sob consulta). */
  unitPrice: number | null;
  /** Tamanhos disponíveis, para permitir trocar o tamanho dentro do carrinho. */
  sizes: { id: string; label: string; detail?: string; price: number | null }[];
  qty: number;
  note: string;
  /** Segunda metade, quando a pizza é meio a meio. */
  half?: { productId: string; name: string; image?: string };
}

/** Nome exibido do item: "½ Margherita + ½ Calabresa" para meio a meio. */
export const itemTitle = (item: Pick<CartItem, 'name' | 'half'>) =>
  item.half ? `½ ${item.name} + ½ ${item.half.name}` : item.name;

export type FulfillmentType = 'entrega' | 'retirada';
import { site } from '@/config/site';

export type PaymentMethod = string;

export interface CustomerDetails {
  name: string;
  phone: string;
  fulfillment: FulfillmentType;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  reference: string;
  payment: PaymentMethod;
  changeFor: string;
  notes: string;
}

export const emptyCustomer: CustomerDetails = {
  name: '',
  phone: '',
  fulfillment: 'entrega',
  street: '',
  number: '',
  neighborhood: '',
  complement: '',
  reference: '',
  payment: site.payments[0]?.id ?? '',
  changeFor: '',
  notes: '',
};

export const paymentLabel = (id: string) => {
  const p = site.payments.find((x) => x.id === id);
  return p ? (p.detail ? `${p.label} (${p.detail})` : p.label) : id;
};
export const paymentAsksChange = (id: string) => !!site.payments.find((x) => x.id === id)?.askChange;
