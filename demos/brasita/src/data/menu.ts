import data from './cardapio.json';

export interface Pizza { n: string; name: string; desc: string; broto: number | null; grande: number | null }
export interface Category { id: string; title: string; subtitle: string; items: Pizza[] }
export interface Drink { name: string; desc: string; price: number; options: string[] }

export const categories = data.categories as Category[];
export const drinks = data.drinks as Drink[];

/** Foto real da Brasita por sabor/categoria (quando existir). */
export const photoFor: Record<string, string> = {
  'Lombo Prime': 'lombo-prime.webp',
  'Ferrero Rocher': 'pizza-ferrero.webp',
  'Kinder Bueno': 'pizza-kinder.webp',
  'Morango da Casa': 'pizza-morango.webp',
  Palmito: 'menu-palmito.webp',
};
