const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });

export const formatPrice = (value: number | null | undefined) =>
  value == null ? 'Sob consulta' : brl.format(value);

export const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(' ');
}

/** Formata telefone brasileiro enquanto o usuário digita. */
export function maskPhone(value: string) {
  const d = value.replace(/\D/g, '').slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : '';
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

/** Total exibível: quando nenhum item tem preço definido, mostra "A confirmar". */
export function formatTotal(subtotal: number, hasUnpriced: boolean) {
  if (hasUnpriced && subtotal === 0) return 'A confirmar';
  return formatPrice(subtotal);
}
