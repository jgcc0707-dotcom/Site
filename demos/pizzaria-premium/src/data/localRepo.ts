import { compressImage } from '../lib/image';
import type { Catalog, Settings } from '../lib/types';
import type { Entity, EntityMap, Repo } from './repo';
import { seedCatalog } from './seed';

const KEY = 'brasita:catalogo:v1';

function read(): Catalog {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return { ...structuredClone(seedCatalog), ...JSON.parse(raw) };
  } catch {
    /* armazenamento indisponível */
  }
  return structuredClone(seedCatalog);
}
function write(c: Catalog) {
  try {
    localStorage.setItem(KEY, JSON.stringify(c));
  } catch {
    throw new Error('Não foi possível salvar neste navegador (armazenamento cheio ou bloqueado).');
  }
}

/**
 * Modo local: os dados ficam no navegador (localStorage). Serve para desenvolvimento e
 * prévia. NÃO há autenticação real neste modo — por isso o painel só é liberado quando
 * VITE_ALLOW_LOCAL_ADMIN=true e exibe um aviso. Em produção, use o Supabase.
 */
export const localRepo: Repo = {
  mode: 'local',
  async loadCatalog(opts) {
    const c = read();
    if (opts?.includeInactive) return c;
    return {
      ...c,
      categories: c.categories.filter((x) => x.active),
      sizes: c.sizes.filter((x) => x.active),
      products: c.products.filter((x) => x.active),
      crusts: c.crusts.filter((x) => x.active),
      extras: c.extras.filter((x) => x.active),
      neighborhoods: c.neighborhoods.filter((x) => x.active),
      promotions: c.promotions.filter((x) => x.active),
    };
  },
  async getSession() {
    return import.meta.env.VITE_ALLOW_LOCAL_ADMIN === 'true' ? { email: 'modo-local' } : null;
  },
  async signIn() {
    throw new Error('O modo local não tem login. Configure o Supabase para usar o painel com autenticação.');
  },
  async signOut() {},
  async isAdmin() {
    return import.meta.env.VITE_ALLOW_LOCAL_ADMIN === 'true';
  },
  async saveSettings(s: Settings) {
    const c = read();
    c.settings = s;
    write(c);
  },
  async upsert<K extends Entity>(table: K, row: EntityMap[K]) {
    const c = read();
    const list = c[table] as unknown as EntityMap[K][];
    const i = list.findIndex((x) => x.id === row.id);
    if (i >= 0) list[i] = row;
    else list.push(row);
    write(c);
  },
  async remove(table: Entity, id: string) {
    const c = read();
    (c[table] as { id: string }[]) = (c[table] as { id: string }[]).filter((x) => x.id !== id);
    write(c);
  },
  async uploadImage(file: File) {
    const blob = await compressImage(file, 900, 0.78);
    return new Promise<string>((res, rej) => {
      const r = new FileReader();
      r.onload = () => res(r.result as string);
      r.onerror = () => rej(new Error('Falha ao ler a imagem'));
      r.readAsDataURL(blob);
    });
  },
};

/** Restaura os dados originais (somente modo local). */
export function resetLocal() {
  localStorage.removeItem(KEY);
}
