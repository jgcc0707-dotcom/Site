import { site } from '@/config/site';
import { formatPrice } from '@/lib/format';
import { itemTitle, paymentAsksChange, paymentLabel, type CartItem, type CustomerDetails } from './types';

export interface ValidationErrors {
  [field: string]: string;
}

export function validateCustomer(c: CustomerDetails): ValidationErrors {
  const e: ValidationErrors = {};
  if (c.name.trim().length < 2) e.name = 'Informe seu nome.';
  const digits = c.phone.replace(/\D/g, '');
  if (digits.length < 10) e.phone = 'Informe um telefone com DDD.';
  if (c.fulfillment === 'entrega') {
    if (c.street.trim().length < 3) e.street = 'Informe a rua ou avenida.';
    if (!c.number.trim()) e.number = 'Informe o número (ou "s/n").';
    if (c.neighborhood.trim().length < 2) e.neighborhood = 'Informe o bairro.';
  }
  return e;
}

/**
 * Monta a mensagem do pedido no formato de texto do WhatsApp
 * (*negrito*, _itálico_) — legível tanto no celular quanto no WhatsApp Web.
 */
export function buildOrderMessage(
  items: CartItem[],
  customer: CustomerDetails,
  opts: { subtotal: number; hasUnpricedItems: boolean; menuIsExample: boolean },
): string {
  const lines: string[] = [];
  lines.push(`*NOVO PEDIDO — ${site.name.toUpperCase()}*`);
  lines.push('_Enviado pelo site. Aguardo a confirmação, por favor._');
  lines.push('');
  lines.push('*ITENS*');
  items.forEach((item, idx) => {
    const size = item.sizeDetail ? `${item.sizeLabel}, ${item.sizeDetail}` : item.sizeLabel;
    const total = item.unitPrice == null ? 'sob consulta' : formatPrice(item.unitPrice * item.qty);
    lines.push(`${idx + 1}. ${item.qty}x ${item.half ? 'Meio a meio: ' : ''}${itemTitle(item)} (${size}) — ${total}`);
    if (item.note) lines.push(`   ↳ Obs.: ${item.note}`);
  });
  lines.push('');
  if (opts.hasUnpricedItems && opts.subtotal === 0) lines.push('*Subtotal:* a confirmar pelo estabelecimento');
  else lines.push(`*Subtotal:* ${formatPrice(opts.subtotal)}${opts.hasUnpricedItems ? ' + itens sob consulta' : ''}`);
  if (customer.fulfillment === 'entrega') lines.push('_Taxa de entrega a confirmar pelo estabelecimento._');
  lines.push('');
  lines.push('*CLIENTE*');
  lines.push(`Nome: ${customer.name.trim()}`);
  lines.push(`Telefone: ${customer.phone.trim()}`);
  lines.push('');
  if (customer.fulfillment === 'entrega') {
    lines.push('*ENTREGA*');
    lines.push(`${customer.street.trim()}, ${customer.number.trim()}`);
    if (customer.complement.trim()) lines.push(`Complemento: ${customer.complement.trim()}`);
    lines.push(`Bairro: ${customer.neighborhood.trim()}`);
    if (customer.reference.trim()) lines.push(`Referência: ${customer.reference.trim()}`);
  } else {
    lines.push('*RETIRADA NO LOCAL*');
    lines.push(site.address.full);
  }
  lines.push('');
  lines.push(`*Pagamento:* ${paymentLabel(customer.payment)}`);
  if (paymentAsksChange(customer.payment) && customer.changeFor.trim()) {
    lines.push(`Troco para: ${customer.changeFor.trim()}`);
  }
  if (customer.notes.trim()) {
    lines.push('');
    lines.push(`*Observações gerais:* ${customer.notes.trim()}`);
  }
  if (opts.menuIsExample) {
    lines.push('');
    lines.push('_(Pedido gerado a partir do cardápio de demonstração do site.)_');
  }
  return lines.join('\n');
}

export const whatsappUrl = (message: string, phone: string = site.whatsapp) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

export const whatsappContactUrl = (text = 'Olá! Gostaria de fazer um pedido.') => whatsappUrl(text);
