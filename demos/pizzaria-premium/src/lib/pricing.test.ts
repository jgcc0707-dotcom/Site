import { describe, expect, it } from 'vitest';
import { cartTotals, money, pizzaPrice, unitPrice, validateItem } from './pricing';
import { buildMessage, whatsappLink } from './whatsapp';
import type { Catalog, CartItem } from './types';

const base = (): Catalog => ({
  settings: {
    storeName: 'Loja Teste', tagline: '', heroTitle: '', heroSubtitle: '', heroImage: null, logoUrl: null,
    whatsapp: '5518999990000', phone: '', address: '', city: '', instagram: '', brandColor: '#000',
    deliveryEnabled: true, pickupEnabled: true, deliveryFeeMode: 'fixed', deliveryFee: 7.5, deliveryEta: '', minOrder: 0,
    paymentMethods: ['Pix', 'Dinheiro'], cashMethod: 'Dinheiro', flavorPricing: 'highest', hours: [],
    rating: null, ratingCount: null, reviews: [], mapsUrl: '', mapsQuery: '',
  },
  categories: [{ id: 'c1', name: 'Pizzas', description: '', kind: 'pizza', sort: 0, active: true }, { id: 'c2', name: 'Bebidas', description: '', kind: 'simple', sort: 1, active: true }],
  sizes: [{ id: 'g', name: 'Grande', detail: '', maxFlavors: 3, sort: 0, active: true }, { id: 'b', name: 'Broto', detail: '', maxFlavors: 1, sort: 1, active: true }],
  products: [
    { id: 'a', categoryId: 'c1', code: '01', name: 'A', description: '', ingredients: [], imageUrl: null, price: null, sizePrices: { g: 50, b: 30 }, options: [], featured: false, active: true, sort: 0 },
    { id: 'z', categoryId: 'c1', code: '02', name: 'Z', description: '', ingredients: [], imageUrl: null, price: null, sizePrices: { g: 61.9, b: 35 }, options: [], featured: false, active: true, sort: 1 },
    { id: 'y', categoryId: 'c1', code: '03', name: 'Y', description: '', ingredients: [], imageUrl: null, price: null, sizePrices: { g: 70.1 }, options: [], featured: false, active: true, sort: 2 },
    { id: 'coca', categoryId: 'c2', code: '', name: 'Refri 2L', description: '', ingredients: [], imageUrl: null, price: 12, sizePrices: {}, options: ['Original', 'Zero'], featured: false, active: true, sort: 3 },
  ],
  crusts: [{ id: 'cat', name: 'Catupiry', sizePrices: { g: 12, b: 8 }, active: true, sort: 0 }],
  extras: [{ id: 'ovo', name: 'Ovo', price: 3.3, active: true, sort: 0 }, { id: 'bac', name: 'Bacon', price: 6.7, active: true, sort: 1 }],
  neighborhoods: [{ id: 'n1', name: 'Centro', fee: 5, active: true }, { id: 'n2', name: 'Inativo', fee: 9, active: false }],
  promotions: [],
});

describe('divisão de sabores', () => {
  it('maior preço', () => {
    expect(pizzaPrice({ kind: 'pizza', sizeId: 'g', flavorIds: ['a', 'z'], crustId: null, extraIds: [] }, base()).unit).toBe(61.9);
  });
  it('média', () => {
    const c = base(); c.settings.flavorPricing = 'average';
    expect(pizzaPrice({ kind: 'pizza', sizeId: 'g', flavorIds: ['a', 'z'], crustId: null, extraIds: [] }, c).unit).toBe(55.95);
  });
  it('proporcional com 3 sabores arredonda por fração', () => {
    const c = base(); c.settings.flavorPricing = 'proportional';
    // 50/3=16,67 + 61,9/3=20,63 + 70,1/3=23,37 = 60,67
    expect(pizzaPrice({ kind: 'pizza', sizeId: 'g', flavorIds: ['a', 'z', 'y'], crustId: null, extraIds: [] }, c).unit).toBe(60.67);
  });
  it('borda por tamanho e adicionais sem erro de ponto flutuante', () => {
    const b = pizzaPrice({ kind: 'pizza', sizeId: 'b', flavorIds: ['a'], crustId: 'cat', extraIds: ['ovo', 'bac'] }, base());
    expect(b).toEqual({ base: 30, crust: 8, extras: 10, unit: 48 });
  });
  it('sabor indisponível no tamanho gera erro', () => {
    expect(() => pizzaPrice({ kind: 'pizza', sizeId: 'b', flavorIds: ['y'], crustId: null, extraIds: [] }, base())).toThrow(/indisponível/);
  });
});

describe('promoções', () => {
  it('aplica o maior desconto vigente e ignora vencidas', () => {
    const c = base();
    c.promotions = [
      { id: 'p1', title: '', description: '', kind: 'percent_category', value: 10, productId: null, categoryId: 'c1', imageUrl: null, startsAt: null, endsAt: null, active: true },
      { id: 'p2', title: '', description: '', kind: 'percent_product', value: 20, productId: 'a', categoryId: null, imageUrl: null, startsAt: '2020-01-01', endsAt: '2020-01-31', active: true },
    ];
    expect(unitPrice({ kind: 'pizza', sizeId: 'g', flavorIds: ['a'], crustId: null, extraIds: [] }, c)).toBe(45);
  });
});

describe('carrinho', () => {
  const items: CartItem[] = [
    { id: '1', choice: { kind: 'pizza', sizeId: 'g', flavorIds: ['a', 'z'], crustId: 'cat', extraIds: ['ovo'] }, quantity: 2, notes: 'sem cebola' },
    { id: '2', choice: { kind: 'simple', productId: 'coca', option: 'Zero' }, quantity: 1, notes: '' },
  ];
  it('subtotal, taxa fixa e total', () => {
    // (61,9 + 12 + 3,3) * 2 = 154,4 ; + 12 = 166,4 ; + 7,5 = 173,9
    expect(cartTotals(items, base(), { mode: 'delivery' })).toEqual({ subtotal: 166.4, deliveryFee: 7.5, total: 173.9 });
  });
  it('retirada não cobra taxa; bairro inativo vira "a combinar"', () => {
    expect(cartTotals(items, base(), { mode: 'pickup' }).total).toBe(166.4);
    const c = base(); c.settings.deliveryFeeMode = 'by_neighborhood';
    expect(cartTotals(items, c, { mode: 'delivery', neighborhoodId: 'n1' }).total).toBe(171.4);
    expect(cartTotals(items, c, { mode: 'delivery', neighborhoodId: 'n2' }).deliveryFee).toBeNull();
  });
  it('valida limite de sabores e opção obrigatória', () => {
    expect(validateItem({ id: 'x', choice: { kind: 'pizza', sizeId: 'b', flavorIds: ['a', 'z'], crustId: null, extraIds: [] }, quantity: 1, notes: '' }, base())).toMatch(/até 1/);
    expect(validateItem({ id: 'x', choice: { kind: 'simple', productId: 'coca', option: null }, quantity: 1, notes: '' }, base())).toMatch(/opção/);
    expect(validateItem(items[0], base())).toBeNull();
  });
  it('mensagem e link do WhatsApp', () => {
    const c = base();
    const t = cartTotals(items, c, { mode: 'delivery' });
    const msg = buildMessage(items, c, { name: 'Ana', phone: '(18) 99999-0000', mode: 'delivery', street: 'Rua X', number: '10', neighborhood: 'Centro', complement: 'Apto 2', reference: '', payment: 'Dinheiro', changeFor: 200, notes: '' }, t);
    expect(msg).toContain('½ A (nº 01) + ½ Z (nº 02)');
    expect(msg).toContain('Borda: Catupiry (+ R$');
    expect(msg).toContain('Troco para:');
    expect(msg).toContain('*Total: R$');
    const url = whatsappLink('+55 (18) 99999-0000', msg);
    expect(url.startsWith('https://wa.me/5518999990000?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1])).toBe(msg);
  });
  it('money arredonda', () => expect(money(0.1 + 0.2)).toBe(0.3));
});
