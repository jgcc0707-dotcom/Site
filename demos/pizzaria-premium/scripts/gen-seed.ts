/** Gera supabase/seed.sql a partir de src/data/seed.ts (dados oficiais da Brasita). */
import { writeFileSync } from 'node:fs';
import { seedCatalog } from '../src/data/seed';

const q = (v: unknown): string => {
  if (v === null || v === undefined) return 'null';
  if (typeof v === 'number') return String(v);
  if (typeof v === 'boolean') return v ? 'true' : 'false';
  if (typeof v === 'object') return `'${JSON.stringify(v).replace(/'/g, "''")}'::jsonb`;
  return `'${String(v).replace(/'/g, "''")}'`;
};
const snake = (k: string) => k.replace(/[A-Z]/g, (m) => `_${m.toLowerCase()}`);
const ins = (table: string, rows: object[]) =>
  rows.length
    ? rows
        .map((r) => {
          const cols = Object.keys(r).map(snake);
          return `insert into public.${table} (${cols.join(', ')}) values (${Object.values(r).map(q).join(', ')}) on conflict (id) do nothing;`;
        })
        .join('\n')
    : `-- ${table}: sem registros iniciais`;

const c = seedCatalog;
const sql = [
  '-- Dados iniciais da Brasita (gerado por scripts/gen-seed.ts). Rode depois de schema.sql.',
  'begin;',
  `insert into public.settings (id, data) values (1, ${q(c.settings)}) on conflict (id) do nothing;`,
  ins('categories', c.categories),
  ins('sizes', c.sizes),
  ins('products', c.products),
  ins('crusts', c.crusts),
  ins('extras', c.extras),
  ins('neighborhoods', c.neighborhoods),
  ins('promotions', c.promotions),
  'commit;',
  '',
].join('\n');
writeFileSync(new URL('../supabase/seed.sql', import.meta.url), sql);
console.log('seed.sql:', c.products.length, 'produtos');
