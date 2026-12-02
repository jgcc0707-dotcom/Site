import { brl } from './format';
import { pizzaPrice, unitPrice, type Totals } from './pricing';
import type { CartItem, Catalog } from './types';

export interface CheckoutData {
  name: string;
  phone: string;
  mode: 'delivery' | 'pickup';
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
  reference: string;
  payment: string;
  changeFor: number | null; // troco para
  notes: string;
}

/** Descreve um item do carrinho em linhas legíveis (usado no carrinho e na mensagem). */
export function describeItem(item: CartItem, cat: Catalog) {
  const c = item.choice;
  if (c.kind === 'simple') {
    const p = cat.products.find((x) => x.id === c.productId);
    return { title: p?.name ?? 'Produto', lines: [...(c.option ? [c.option] : []), ...(item.notes ? [`Obs.: ${item.notes}`] : [])] };
  }
  const size = cat.sizes.find((s) => s.id === c.sizeId);
  const flavors = c.flavorIds.map((id) => cat.products.find((p) => p.id === id)).filter(Boolean);
  const n = flavors.length;
  const frac = n === 1 ? '' : n === 2 ? '½ ' : `1/${n} `;
  const crust = c.crustId ? cat.crusts.find((x) => x.id === c.crustId) : null;
  const extras = c.extraIds.map((id) => cat.extras.find((e) => e.id === id)).filter(Boolean);
  const b = pizzaPrice(c, cat);
  const lines = [
    `Tamanho: ${size?.name ?? '—'}`,
    `${n > 1 ? 'Sabores' : 'Sabor'}: ${flavors.map((f) => `${frac}${f!.name}${f!.code ? ` (nº ${f!.code})` : ''}`).join(' + ')}`,
    ...(crust ? [`Borda: ${crust.name} (+ ${brl(b.crust)})`] : []),
    ...(extras.length ? [`Adicionais: ${extras.map((e) => `${e!.name} (+ ${brl(e!.price)})`).join(', ')}`] : []),
    ...(item.notes ? [`Obs.: ${item.notes}`] : []),
  ];
  return { title: n > 1 ? `Pizza ${size?.name ?? ''} ${n} sabores`.replace(/\s+/g, ' ') : `Pizza ${flavors[0]?.name ?? ''} ${size?.name ?? ''}`.trim(), lines };
}

export function buildMessage(items: CartItem[], cat: Catalog, data: CheckoutData, totals: Totals) {
  const L: string[] = [`*Novo pedido — ${cat.settings.storeName}*`, ''];
  items.forEach((it, i) => {
    const d = describeItem(it, cat);
    L.push(`*${i + 1}. ${it.quantity}x ${d.title}* — ${brl(unitPrice(it.choice, cat) * it.quantity)}`);
    d.lines.forEach((l) => L.push(`   • ${l}`));
  });
  L.push('', `Subtotal: ${brl(totals.subtotal)}`);
  if (data.mode === 'delivery') L.push(`Taxa de entrega: ${totals.deliveryFee == null ? 'a combinar' : brl(totals.deliveryFee)}`);
  L.push(`*Total: ${brl(totals.total)}${data.mode === 'delivery' && totals.deliveryFee == null ? ' + entrega' : ''}*`, '');
  L.push(`*Cliente:* ${data.name.trim()}`, `*Telefone:* ${data.phone}`);
  if (data.mode === 'delivery') {
    L.push(`*Entrega:* ${data.street.trim()}, ${data.number.trim()} — ${data.neighborhood.trim()}`);
    if (data.complement.trim()) L.push(`*Complemento:* ${data.complement.trim()}`);
    if (data.reference.trim()) L.push(`*Referência:* ${data.reference.trim()}`);
  } else {
    L.push('*Retirada no local*');
  }
  L.push(`*Pagamento:* ${data.payment || 'a combinar'}`);
  if (data.changeFor) L.push(`*Troco para:* ${brl(data.changeFor)} (troco de ${brl(data.changeFor - totals.total)})`);
  if (data.notes.trim()) L.push(`*Observações:* ${data.notes.trim()}`);
  return L.join('\n');
}

/** Link oficial de clique para conversar do WhatsApp (wa.me), com a mensagem codificada. */
export function whatsappLink(number: string, message: string) {
  const digits = number.replace(/\D/g, '');
  if (!digits) throw new Error('Número de WhatsApp da loja não configurado');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
