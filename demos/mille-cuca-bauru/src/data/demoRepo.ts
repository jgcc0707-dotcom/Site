import { compressImage } from '../lib/image';
import { money } from '../lib/format';
import type { Category, Menu, Order, Product, Settings } from '../lib/types';
import { UserError, type Repo } from './repo';
import seed from './seed.json';

/**
 * MODO DEMONSTRAÇÃO (sem banco). Serve só para ver o site funcionando antes de configurar o Supabase.
 * Os pedidos ficam guardados neste navegador e aparecem no painel aberto NESTE navegador.
 * Eles NÃO chegam à loja. Em produção, configure VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.
 */
const K = { menu: 'mc:demo:menu:v1', orders: 'mc:demo:orders:v1', settings: 'mc:demo:settings:v1' };
const bc = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('mc-demo-orders') : null;
const read = <T,>(k: string, fb: T): T => {
  try {
    const v = localStorage.getItem(k);
    return v ? (JSON.parse(v) as T) : fb;
  } catch {
    return fb;
  }
};
const write = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));

const defaultSettings: Settings = { accepting_orders: true, pickup_enabled: true, delivery_enabled: false, delivery_fee: 0, payment_methods: ['Pix', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro'], notify_email: '' };
const menu = (): { categories: Category[]; products: Product[] } =>
  read(K.menu, {
    categories: seed.categories.map((c) => ({ ...c, active: true })),
    products: seed.products.map((p) => ({ ...p, available: true, active: true })) as Product[],
  });
type Stored = Order & { idempotency_key: string; access_token: string };
const orders = () => read<Stored[]>(K.orders, []);

export const demoRepo: Repo = {
  mode: 'demo',
  async loadMenu(opts): Promise<Menu> {
    const m = menu();
    const s = read(K.settings, defaultSettings);
    return {
      store: s,
      categories: [...m.categories].filter((c) => opts?.all || c.active).sort((a, b) => a.sort - b.sort),
      products: [...m.products].filter((p) => opts?.all || p.active).sort((a, b) => a.sort - b.sort),
    };
  },
  async placeOrder(i) {
    await new Promise((r) => setTimeout(r, 450));
    const all = orders();
    const dup = all.find((o) => o.idempotency_key === i.idempotency_key);
    if (dup) return { id: dup.id, number: dup.number, status: dup.status, total: dup.total, access_token: dup.access_token, created_at: dup.created_at, duplicate: true };
    const s = read(K.settings, defaultSettings);
    const phone = i.customer_phone.replace(/\D/g, '');
    if (!s.accepting_orders) throw new UserError('A loja não está recebendo pedidos online agora.');
    if (i.customer_name.trim().length < 2) throw new UserError('Informe seu nome.');
    if (phone.length < 10 || phone.length > 11) throw new UserError('Informe um telefone válido com DDD.');
    if (i.mode === 'entrega' && (!s.delivery_enabled || i.address.trim().length < 8)) throw new UserError('Informe o endereço de entrega.');
    if (s.payment_methods.length && !s.payment_methods.includes(i.payment_method)) throw new UserError('Escolha a forma de pagamento.');
    if (!i.items.length) throw new UserError('Seu carrinho está vazio.');
    const prods = menu().products;
    const items = i.items.map((it) => {
      const p = prods.find((x) => x.id === it.product_id);
      if (!p || !p.active) throw new UserError('Um produto do carrinho não está mais no cardápio.');
      if (!p.available) throw new UserError(`${p.name} está esgotado no momento.`);
      if (p.price == null) throw new UserError(`${p.name} ainda está com preço a confirmar.`);
      return { product_id: p.id, name: p.name, unit_price: p.price, quantity: it.quantity, notes: it.notes, line_total: money(p.price * it.quantity) };
    });
    const subtotal = money(items.reduce((t, x) => t + x.line_total, 0));
    const fee = i.mode === 'entrega' ? s.delivery_fee : 0;
    const now = new Date().toISOString();
    const o: Stored = {
      id: crypto.randomUUID(), number: 1001 + all.length, status: 'novo', idempotency_key: i.idempotency_key, access_token: crypto.randomUUID(),
      customer_name: i.customer_name.trim(), customer_phone: phone, mode: i.mode, address: i.mode === 'entrega' ? i.address.trim() : '', payment_method: i.payment_method,
      notes: i.notes.trim(), subtotal, delivery_fee: fee, total: money(subtotal + fee), refusal_reason: '', created_at: now, updated_at: now, items,
    };
    write(K.orders, [o, ...all]);
    bc?.postMessage({ kind: 'insert', id: o.id });
    return { id: o.id, number: o.number, status: o.status, total: o.total, access_token: o.access_token, created_at: o.created_at, duplicate: false };
  },
  async trackOrder(id, token) {
    const o = orders().find((x) => x.id === id && x.access_token === token);
    return o ? { number: o.number, status: o.status, refusal_reason: o.refusal_reason, updated_at: o.updated_at, total: o.total, mode: o.mode } : null;
  },
  async session() {
    return import.meta.env.VITE_DEMO_ADMIN === 'true' ? { email: 'demonstracao' } : null;
  },
  async signIn() {
    throw new UserError('Login disponível depois de configurar o Supabase.');
  },
  async signOut() {},
  async isAdmin() {
    return import.meta.env.VITE_DEMO_ADMIN === 'true';
  },
  async listOrders({ since, search }) {
    const t = (search ?? '').toLowerCase();
    return orders()
      .filter((o) => (!since || o.created_at >= since) && (!t || o.customer_name.toLowerCase().includes(t) || o.customer_phone.includes(t.replace(/\D/g, '') || '§') || String(o.number) === t))
      .map(({ idempotency_key: _k, access_token: _t, ...o }) => o);
  },
  async setStatus(id, status, reason = '') {
    const all = orders();
    const o = all.find((x) => x.id === id);
    if (!o) throw new UserError('Pedido não encontrado.');
    o.status = status;
    if (status === 'recusado') o.refusal_reason = reason;
    o.updated_at = new Date().toISOString();
    write(K.orders, all);
    bc?.postMessage({ kind: 'update', id });
  },
  subscribeOrders(cb, onState) {
    const emit = (id: string, kind: 'insert' | 'update') => {
      const o = orders().find((x) => x.id === id);
      if (o) cb(o, kind);
    };
    const onMsg = (e: MessageEvent) => emit(e.data.id, e.data.kind);
    bc?.addEventListener('message', onMsg);
    onState?.('conectado');
    return () => bc?.removeEventListener('message', onMsg);
  },
  async saveProduct(p) {
    const m = menu();
    const i = m.products.findIndex((x) => x.id === p.id);
    if (i >= 0) m.products[i] = p;
    else m.products.push(p);
    write(K.menu, m);
  },
  async deleteProduct(id) {
    const m = menu();
    m.products = m.products.filter((p) => p.id !== id);
    write(K.menu, m);
  },
  async saveCategory(c) {
    const m = menu();
    const i = m.categories.findIndex((x) => x.id === c.id);
    if (i >= 0) m.categories[i] = c;
    else m.categories.push(c);
    write(K.menu, m);
  },
  async loadSettings() {
    return read(K.settings, defaultSettings);
  },
  async saveSettings(s) {
    write(K.settings, s);
  },
  async uploadImage(file) {
    const b = await compressImage(file, 900, 0.78);
    return new Promise((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result as string);
      r.onerror = () => rej(new Error('Falha ao ler a imagem.'));
      r.readAsDataURL(b);
    });
  },
};
