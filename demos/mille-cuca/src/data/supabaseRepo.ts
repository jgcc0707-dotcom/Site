import { createClient } from '@supabase/supabase-js';
import { compressImage } from '../lib/image';
import type { Order, OrderTrack, PlacedOrder, Settings, Store } from '../lib/types';
import { UserError, type Repo } from './repo';

const num = (v: unknown) => (v == null ? null : Number(v));
const toOrder = (r: Record<string, unknown>): Order =>
  ({ ...r, subtotal: Number(r.subtotal), delivery_fee: Number(r.delivery_fee), total: Number(r.total), items: ((r.order_items as Record<string, unknown>[]) ?? []).map((i) => ({ ...i, unit_price: Number(i.unit_price), line_total: Number(i.line_total) })) }) as unknown as Order;

/** A chave "anon" é pública; a proteção vem do RLS e das funções do banco (supabase/schema.sql). */
export function createSupabaseRepo(url: string, key: string): Repo {
  const sb = createClient(url, key, { auth: { persistSession: true, autoRefreshToken: true } });
  const fail = (e: { message: string; code?: string } | null) => {
    if (!e) return;
    // mensagens de validação do banco (place_order / set_order_status) são mostradas ao usuário
    if (e.code === '22023' || e.code === 'P0001' || e.code === '42501') throw new UserError(e.message);
    throw new Error(e.message);
  };
  return {
    mode: 'supabase',
    async loadMenu(opts) {
      const q = (t: 'categories' | 'products') => (opts?.all ? sb.from(t).select('*') : sb.from(t).select('*').eq('active', true)).order('sort');
      const [store, cats, prods] = await Promise.all([sb.from('store_public').select('*').single(), q('categories'), q('products')]);
      fail(store.error); fail(cats.error); fail(prods.error);
      return {
        store: { ...(store.data as Store), delivery_fee: Number((store.data as Store).delivery_fee) },
        categories: cats.data ?? [],
        products: (prods.data ?? []).map((p) => ({ ...p, price: num(p.price) })),
      };
    },
    async placeOrder(input) {
      const { data, error } = await sb.rpc('place_order', { p: input });
      fail(error);
      return { ...(data as PlacedOrder), total: Number((data as PlacedOrder).total) };
    },
    async trackOrder(id, token) {
      const { data, error } = await sb.rpc('order_status', { p_id: id, p_token: token });
      fail(error);
      return data ? ({ ...(data as OrderTrack), total: Number((data as OrderTrack).total) }) : null;
    },
    async session() {
      const { data } = await sb.auth.getSession();
      return data.session?.user.email ? { email: data.session.user.email } : null;
    },
    async signIn(email, password) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw new UserError(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : error.message);
    },
    async signOut() { await sb.auth.signOut(); },
    async isAdmin() {
      const { data, error } = await sb.rpc('is_admin');
      return !error && data === true;
    },
    async listOrders({ since, search, limit = 200 }) {
      let q = sb.from('orders').select('*, order_items(*)').order('created_at', { ascending: false }).limit(limit);
      if (since) q = q.gte('created_at', since);
      if (search) {
        const s = search.replace(/[%,()]/g, '');
        const n = Number(s.replace(/\D/g, ''));
        q = q.or([`customer_name.ilike.%${s}%`, s.replace(/\D/g, '').length >= 4 ? `customer_phone.ilike.%${s.replace(/\D/g, '')}%` : '', n && n < 1e9 ? `number.eq.${n}` : ''].filter(Boolean).join(','));
      }
      const { data, error } = await q;
      fail(error);
      return (data ?? []).map(toOrder);
    },
    async setStatus(id, status, reason = '') {
      const { error } = await sb.rpc('set_order_status', { p_id: id, p_status: status, p_reason: reason });
      fail(error);
    },
    subscribeOrders(cb, onState) {
      const ch = sb
        .channel('pedidos')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'orders' }, async (pl) => {
          const kind = pl.eventType === 'INSERT' ? 'insert' : 'update';
          const id = (pl.new as { id: string }).id;
          // busca o pedido completo, com os itens
          const { data } = await sb.from('orders').select('*, order_items(*)').eq('id', id).single();
          if (data) cb(toOrder(data), kind);
        })
        .subscribe((s) => onState?.(s === 'SUBSCRIBED' ? 'conectado' : 'reconectando'));
      return () => void sb.removeChannel(ch);
    },
    async saveProduct(p) { fail((await sb.from('products').upsert(p)).error); },
    async deleteProduct(id) { fail((await sb.from('products').delete().eq('id', id)).error); },
    async saveCategory(c) { fail((await sb.from('categories').upsert(c)).error); },
    async loadSettings() {
      const { data, error } = await sb.from('settings').select('*').eq('id', 1).single();
      fail(error);
      return { ...(data as Settings), delivery_fee: Number((data as Settings).delivery_fee) };
    },
    async saveSettings(s) {
      const { accepting_orders, pickup_enabled, delivery_enabled, delivery_fee, payment_methods, notify_email } = s;
      fail((await sb.from('settings').update({ accepting_orders, pickup_enabled, delivery_enabled, delivery_fee, payment_methods, notify_email }).eq('id', 1)).error);
    },
    async uploadImage(file) {
      const blob = await compressImage(file);
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
      fail((await sb.storage.from('produtos').upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' })).error);
      return sb.storage.from('produtos').getPublicUrl(path).data.publicUrl;
    },
  };
}
