import { astrud } from '../config/astrud';
import { brl, type OrderLine } from './OrderContext';

export const waUrl = (text: string) => `https://wa.me/${astrud.whatsapp}?text=${encodeURIComponent(text)}`;

export function orderMessage(lines: OrderLine[], total: number, customer: { name: string; notes: string }) {
  const out = ['*Pedido pelo site — Astrud*', ''];
  lines.forEach((l, i) => {
    out.push(`${i + 1}. ${l.qty}x ${l.name}${l.variant ? ` (${l.variant})` : ''} — ${brl(l.unitPrice * l.qty)}`);
  });
  out.push('', `*Total estimado:* ${brl(total)}`);
  if (customer.name.trim()) out.push(`*Nome:* ${customer.name.trim()}`);
  if (customer.notes.trim()) out.push(`*Observações:* ${customer.notes.trim()}`);
  out.push('', '_Aguardo a confirmação, por favor._');
  return out.join('\n');
}

export interface Reservation {
  name: string;
  people: string;
  date: string;
  time: string;
  phone: string;
  notes: string;
}

export function reservationMessage(r: Reservation) {
  const [y, m, d] = r.date.split('-');
  const date = d ? `${d}/${m}/${y}` : r.date;
  const out = [
    '*Solicitação de reserva — Astrud*',
    '',
    `*Nome:* ${r.name.trim()}`,
    `*Pessoas:* ${r.people}`,
    `*Data:* ${date}`,
    `*Horário:* ${r.time}`,
    `*Telefone:* ${r.phone.trim()}`,
  ];
  if (r.notes.trim()) out.push(`*Observações:* ${r.notes.trim()}`);
  out.push('', '_Enviado pelo site. Aguardo a confirmação do restaurante._');
  return out.join('\n');
}
