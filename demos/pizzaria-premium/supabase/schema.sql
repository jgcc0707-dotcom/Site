-- =====================================================================
-- Cardápio digital — esquema Supabase (PostgreSQL)
-- Rode no SQL Editor do Supabase (ou `supabase db push`). Idempotente.
-- Segurança: RLS em todas as tabelas. Leitura pública só do que está ativo;
-- escrita somente para usuários cadastrados em public.admins.
-- =====================================================================

-- Administradores: vincule usuários do Supabase Auth aqui.
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- Configurações da loja (uma linha). Dados em JSON para facilitar evolução.
create table if not exists public.settings (
  id smallint primary key default 1 check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.categories (
  id text primary key,
  name text not null check (length(name) between 1 and 80),
  description text not null default '',
  kind text not null check (kind in ('pizza', 'simple')),
  sort int not null default 0,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.sizes (
  id text primary key,
  name text not null check (length(name) between 1 and 40),
  detail text not null default '',
  max_flavors int not null default 1 check (max_flavors between 1 and 6),
  sort int not null default 0,
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  category_id text not null references public.categories (id) on update cascade on delete restrict,
  code text not null default '',
  name text not null check (length(name) between 1 and 100),
  description text not null default '',
  ingredients jsonb not null default '[]'::jsonb check (jsonb_typeof(ingredients) = 'array'),
  image_url text,
  price numeric(10, 2) check (price is null or price >= 0),
  size_prices jsonb not null default '{}'::jsonb check (jsonb_typeof(size_prices) = 'object'),
  options jsonb not null default '[]'::jsonb check (jsonb_typeof(options) = 'array'),
  featured boolean not null default false,
  active boolean not null default true,
  sort int not null default 0,
  updated_at timestamptz not null default now()
);
create index if not exists products_category_idx on public.products (category_id);

create table if not exists public.crusts (
  id text primary key,
  name text not null,
  size_prices jsonb not null default '{}'::jsonb check (jsonb_typeof(size_prices) = 'object'),
  active boolean not null default true,
  sort int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.extras (
  id text primary key,
  name text not null,
  price numeric(10, 2) not null check (price >= 0),
  active boolean not null default true,
  sort int not null default 0,
  updated_at timestamptz not null default now()
);

create table if not exists public.neighborhoods (
  id text primary key,
  name text not null,
  fee numeric(10, 2) not null check (fee >= 0),
  active boolean not null default true,
  updated_at timestamptz not null default now()
);

create table if not exists public.promotions (
  id text primary key,
  title text not null,
  description text not null default '',
  kind text not null check (kind in ('percent_product', 'percent_category', 'banner')),
  value numeric(5, 2) not null default 0 check (value between 0 and 100),
  product_id text references public.products (id) on delete cascade,
  category_id text references public.categories (id) on delete cascade,
  image_url text,
  starts_at date,
  ends_at date,
  active boolean not null default true,
  updated_at timestamptz not null default now(),
  check (ends_at is null or starts_at is null or ends_at >= starts_at)
);

-- updated_at automático
create or replace function public.touch_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

do $$
declare t text;
begin
  foreach t in array array['settings','categories','sizes','products','crusts','extras','neighborhoods','promotions'] loop
    execute format('drop trigger if exists touch on public.%I', t);
    execute format('create trigger touch before update on public.%I for each row execute function public.touch_updated_at()', t);
  end loop;
end $$;

-- ---------------------------------------------------------------------
-- RLS
-- ---------------------------------------------------------------------
alter table public.admins enable row level security;
alter table public.settings enable row level security;

drop policy if exists "admins: ver a si mesmo" on public.admins;
create policy "admins: ver a si mesmo" on public.admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "settings: leitura pública" on public.settings;
create policy "settings: leitura pública" on public.settings for select to anon, authenticated using (true);
drop policy if exists "settings: escrita admin" on public.settings;
create policy "settings: escrita admin" on public.settings for all to authenticated using (public.is_admin()) with check (public.is_admin());

do $$
declare t text;
begin
  foreach t in array array['categories','sizes','products','crusts','extras','neighborhoods','promotions'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop policy if exists "leitura pública dos ativos" on public.%I', t);
    execute format('create policy "leitura pública dos ativos" on public.%I for select to anon, authenticated using (active or public.is_admin())', t);
    execute format('drop policy if exists "escrita admin" on public.%I', t);
    execute format('create policy "escrita admin" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

grant select on public.settings, public.categories, public.sizes, public.products, public.crusts, public.extras, public.neighborhoods, public.promotions to anon, authenticated;
grant insert, update, delete on public.settings, public.categories, public.sizes, public.products, public.crusts, public.extras, public.neighborhoods, public.promotions to authenticated;
grant select on public.admins to authenticated;

-- ---------------------------------------------------------------------
-- Storage: bucket público para fotos; envio/remoção só por administradores
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('cardapio', 'cardapio', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "cardapio: leitura pública" on storage.objects;
create policy "cardapio: leitura pública" on storage.objects for select to anon, authenticated using (bucket_id = 'cardapio');
drop policy if exists "cardapio: envio admin" on storage.objects;
create policy "cardapio: envio admin" on storage.objects for insert to authenticated with check (bucket_id = 'cardapio' and public.is_admin());
drop policy if exists "cardapio: edição admin" on storage.objects;
create policy "cardapio: edição admin" on storage.objects for update to authenticated using (bucket_id = 'cardapio' and public.is_admin());
drop policy if exists "cardapio: remoção admin" on storage.objects;
create policy "cardapio: remoção admin" on storage.objects for delete to authenticated using (bucket_id = 'cardapio' and public.is_admin());

-- ---------------------------------------------------------------------
-- Depois de criar o usuário do dono em Authentication → Users, rode:
--   insert into public.admins (user_id) select id from auth.users where email = 'email-do-dono@exemplo.com';
-- ---------------------------------------------------------------------
