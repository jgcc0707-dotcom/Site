import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { compressImage } from '../lib/image';
import type { Catalog, Settings } from '../lib/types';
import type { Entity, EntityMap, Repo } from './repo';
import { seedCatalog } from './seed';

const snake = (k: string) => k.replace(/[A-Z]/g, (m) => `_${m.toLowerCase()}`);
const camel = (k: string) => k.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());
const toRow = (o: object) => Object.fromEntries(Object.entries(o).map(([k, v]) => [snake(k), v]));
const fromRow = <T,>(o: Record<string, unknown>) => Object.fromEntries(Object.entries(o).filter(([k]) => !['created_at', 'updated_at'].includes(k)).map(([k, v]) => [camel(k), v])) as T;

const tables: Entity[] = ['categories', 'sizes', 'products', 'crusts', 'extras', 'neighborhoods', 'promotions'];
const BUCKET = 'cardapio';

/**
 * Supabase (produção). A chave "anon" é pública por definição; a segurança vem das
 * políticas RLS de supabase/schema.sql (leitura pública só do que está ativo; escrita só
 * para usuários cadastrados na tabela admins). Nunca use a service_role no frontend.
 */
export function createSupabaseRepo(url: string, anonKey: string): Repo {
  const sb: SupabaseClient = createClient(url, anonKey, { auth: { persistSession: true, autoRefreshToken: true } });
  const fail = (e: { message: string } | null, what: string) => {
    if (e) throw new Error(`${what}: ${e.message}`);
  };

  return {
    mode: 'supabase',
    async loadCatalog(opts) {
      const [settingsRes, ...lists] = await Promise.all([
        sb.from('settings').select('data').eq('id', 1).maybeSingle(),
        ...tables.map((t) => {
          let q = sb.from(t).select('*');
          if (!opts?.includeInactive) q = q.eq('active', true);
          return t === 'neighborhoods' || t === 'promotions' ? q : q.order('sort');
        }),
      ]);
      fail(settingsRes.error, 'Configurações');
      lists.forEach((r, i) => fail(r.error, tables[i]));
      const out = Object.fromEntries(tables.map((t, i) => [t, (lists[i].data ?? []).map((r) => fromRow(r as Record<string, unknown>))]));
      return { settings: { ...seedCatalog.settings, ...((settingsRes.data?.data as Partial<Settings>) ?? {}) }, ...out } as Catalog;
    },
    async getSession() {
      const { data } = await sb.auth.getSession();
      return data.session?.user.email ? { email: data.session.user.email } : null;
    },
    async signIn(email, password) {
      const { error } = await sb.auth.signInWithPassword({ email, password });
      if (error) throw new Error(error.message === 'Invalid login credentials' ? 'E-mail ou senha incorretos.' : error.message);
    },
    async signOut() {
      await sb.auth.signOut();
    },
    async isAdmin() {
      const { data, error } = await sb.rpc('is_admin');
      return !error && data === true;
    },
    async saveSettings(s) {
      const { error } = await sb.from('settings').upsert({ id: 1, data: s });
      fail(error, 'Salvar configurações');
    },
    async upsert<K extends Entity>(table: K, row: EntityMap[K]) {
      const { error } = await sb.from(table).upsert(toRow(row));
      fail(error, 'Salvar');
    },
    async remove(table, id) {
      const { error } = await sb.from(table).delete().eq('id', id);
      fail(error, 'Excluir');
    },
    async uploadImage(file) {
      const blob = await compressImage(file);
      const path = `produtos/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
      const { error } = await sb.storage.from(BUCKET).upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' });
      fail(error, 'Enviar imagem');
      return sb.storage.from(BUCKET).getPublicUrl(path).data.publicUrl;
    },
  };
}
