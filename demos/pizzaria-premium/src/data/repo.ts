import type { Catalog, Category, Crust, Extra, Neighborhood, Product, Promotion, Settings, Size } from '../lib/types';

export interface EntityMap {
  categories: Category;
  sizes: Size;
  products: Product;
  crusts: Crust;
  extras: Extra;
  neighborhoods: Neighborhood;
  promotions: Promotion;
}
export type Entity = keyof EntityMap;

export interface AdminSession {
  email: string;
}

/** Acesso a dados. Duas implementações: Supabase (produção) e local (desenvolvimento/prévia). */
export interface Repo {
  readonly mode: 'supabase' | 'local';
  loadCatalog(opts?: { includeInactive?: boolean }): Promise<Catalog>;
  getSession(): Promise<AdminSession | null>;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  /** Confirma se o usuário logado é administrador (tabela admins + RLS no Supabase). */
  isAdmin(): Promise<boolean>;
  saveSettings(s: Settings): Promise<void>;
  upsert<K extends Entity>(table: K, row: EntityMap[K]): Promise<void>;
  remove(table: Entity, id: string): Promise<void>;
  uploadImage(file: File): Promise<string>;
}
