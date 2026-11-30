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
}

export type FulfillmentType = 'entrega' | 'retirada';
export type PaymentMethod = 'pix' | 'cartao' | 'dinheiro';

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
  payment: 'pix',
  changeFor: '',
  notes: '',
};

export const paymentLabels: Record<PaymentMethod, string> = {
  pix: 'Pix',
  cartao: 'Cartão (na entrega/retirada)',
  dinheiro: 'Dinheiro',
};
