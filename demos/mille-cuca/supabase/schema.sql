-- =====================================================================
-- Mille Cuca Hortolândia — banco de dados (Supabase / PostgreSQL)
-- Rode no SQL Editor do Supabase. Idempotente (pode rodar de novo).
--
-- Segurança:
--  * RLS em todas as tabelas.
--  * Visitantes leem só o cardápio ativo e NÃO acessam a tabela de pedidos.
--  * Pedidos são criados SOMENTE pela função place_order, que valida tudo e
--    calcula o total no servidor (o preço enviado pelo navegador é ignorado).
--  * Pedido duplicado (duplo clique, rede instável) é barrado pela chave de idempotência.
--  * O cliente acompanha o próprio pedido com um token secreto (order_status).
--  * Painel: só usuários cadastrados em public.admins.
-- =====================================================================

create extension if not exists pgcrypto;

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

create or replace function public.is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- ---------------------------------------------------------------- loja
create table if not exists public.settings (
  id smallint primary key default 1 check (id = 1),
  accepting_orders boolean not null default true,
  pickup_enabled boolean not null default true,
  delivery_enabled boolean not null default false,
  delivery_fee numeric(10,2) not null default 0 check (delivery_fee >= 0),
  payment_methods text[] not null default array['Pix', 'Cartão de crédito', 'Cartão de débito', 'Dinheiro'],
  notify_email text not null default '',
  updated_at timestamptz not null default now()
);
insert into public.settings (id) values (1) on conflict (id) do nothing;

create table if not exists public.categories (
  id text primary key,
  name text not null check (length(name) between 1 and 60),
  subtitle text not null default '',
  sort int not null default 0,
  active boolean not null default true
);

create table if not exists public.products (
  id text primary key,
  category_id text not null references public.categories (id) on update cascade on delete restrict,
  name text not null check (length(name) between 1 and 80),
  description text not null default '',
  -- null = "Preço a confirmar" (não pode ser pedido até a loja informar o preço)
  price numeric(10,2) check (price is null or price > 0),
  image_url text,
  badge text not null default '',
  available boolean not null default true,  -- esgotado hoje = false
  active boolean not null default true,     -- aparece no cardápio
  sort int not null default 0,
  updated_at timestamptz not null default now()
);
create index if not exists products_cat_idx on public.products (category_id);

-- ---------------------------------------------------------------- pedidos
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  number bigint generated always as identity (start with 1001) unique,
  idempotency_key uuid not null unique,
  access_token uuid not null default gen_random_uuid(),
  status text not null default 'novo'
    check (status in ('novo', 'aceito', 'recusado', 'em_preparo', 'pronto', 'saiu_entrega', 'finalizado')),
  customer_name text not null check (length(customer_name) between 2 and 60),
  customer_phone text not null check (customer_phone ~ '^[0-9]{10,11}$'),
  mode text not null check (mode in ('retirada', 'entrega')),
  address text not null default '',
  payment_method text not null default '',
  notes text not null default '' check (length(notes) <= 300),
  subtotal numeric(10,2) not null check (subtotal >= 0),
  delivery_fee numeric(10,2) not null default 0,
  total numeric(10,2) not null check (total >= 0),
  refusal_reason text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists orders_created_idx on public.orders (created_at desc);
create index if not exists orders_status_idx on public.orders (status);
create index if not exists orders_phone_idx on public.orders (customer_phone, created_at desc);

create table if not exists public.order_items (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  product_id text references public.products (id) on delete set null,
  name text not null,
  unit_price numeric(10,2) not null,
  quantity int not null check (quantity between 1 and 50),
  notes text not null default '' check (length(notes) <= 140),
  line_total numeric(10,2) not null
);
create index if not exists order_items_order_idx on public.order_items (order_id);

create or replace function public.touch() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;
drop trigger if exists touch on public.orders;
create trigger touch before update on public.orders for each row execute function public.touch();
drop trigger if exists touch on public.products;
create trigger touch before update on public.products for each row execute function public.touch();
drop trigger if exists touch on public.settings;
create trigger touch before update on public.settings for each row execute function public.touch();

-- ---------------------------------------------------------------- criar pedido (público)
create or replace function public.place_order(p jsonb)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare
  s public.settings;
  k uuid := (p ->> 'idempotency_key')::uuid;
  existing public.orders;
  o public.orders;
  it jsonb;
  prod public.products;
  qty int;
  v_sub numeric(10,2) := 0;
  v_fee numeric(10,2) := 0;
  v_name text := btrim(coalesce(p ->> 'customer_name', ''));
  v_phone text := regexp_replace(coalesce(p ->> 'customer_phone', ''), '\D', '', 'g');
  v_mode text := coalesce(p ->> 'mode', '');
  v_addr text := btrim(coalesce(p ->> 'address', ''));
  v_pay text := btrim(coalesce(p ->> 'payment_method', ''));
  v_notes text := btrim(coalesce(p ->> 'notes', ''));
  n_items int := jsonb_array_length(coalesce(p -> 'items', '[]'::jsonb));
begin
  if k is null then raise exception 'Pedido inválido (chave).' using errcode = '22023'; end if;

  -- mesmo pedido enviado de novo (duplo clique, reenvio): devolve o original
  select * into existing from public.orders where idempotency_key = k;
  if found then
    return jsonb_build_object('id', existing.id, 'number', existing.number, 'status', existing.status,
      'total', existing.total, 'access_token', existing.access_token, 'created_at', existing.created_at, 'duplicate', true);
  end if;

  select * into s from public.settings where id = 1;
  if not s.accepting_orders then raise exception 'A loja não está recebendo pedidos online agora.' using errcode = 'P0001'; end if;
  if length(v_name) < 2 or length(v_name) > 60 then raise exception 'Informe seu nome.' using errcode = '22023'; end if;
  if length(v_phone) not between 10 and 11 then raise exception 'Informe um telefone válido com DDD.' using errcode = '22023'; end if;
  if v_mode = 'retirada' and not s.pickup_enabled then raise exception 'Retirada indisponível.' using errcode = '22023'; end if;
  if v_mode = 'entrega' and not s.delivery_enabled then raise exception 'Entrega indisponível.' using errcode = '22023'; end if;
  if v_mode not in ('retirada', 'entrega') then raise exception 'Escolha retirada ou entrega.' using errcode = '22023'; end if;
  if v_mode = 'entrega' and length(v_addr) < 8 then raise exception 'Informe o endereço de entrega.' using errcode = '22023'; end if;
  if cardinality(s.payment_methods) > 0 and not (v_pay = any (s.payment_methods)) then raise exception 'Escolha a forma de pagamento.' using errcode = '22023'; end if;
  if length(v_notes) > 300 then raise exception 'Observação muito longa.' using errcode = '22023'; end if;
  if n_items < 1 or n_items > 30 then raise exception 'Seu carrinho está vazio.' using errcode = '22023'; end if;

  -- limite simples contra abuso: 5 pedidos por telefone a cada 10 minutos
  if (select count(*) from public.orders where customer_phone = v_phone and created_at > now() - interval '10 minutes') >= 5 then
    raise exception 'Muitos pedidos seguidos. Aguarde alguns minutos.' using errcode = 'P0001';
  end if;

  -- valida itens e soma com o PREÇO DO BANCO
  for it in select * from jsonb_array_elements(p -> 'items') loop
    qty := (it ->> 'quantity')::int;
    if qty is null or qty < 1 or qty > 50 then raise exception 'Quantidade inválida.' using errcode = '22023'; end if;
    select * into prod from public.products where id = it ->> 'product_id';
    if not found or not prod.active then raise exception 'Um produto do carrinho não está mais no cardápio.' using errcode = 'P0001'; end if;
    if not prod.available then raise exception '% está esgotado no momento.', prod.name using errcode = 'P0001'; end if;
    if prod.price is null then raise exception '% ainda está com preço a confirmar.', prod.name using errcode = 'P0001'; end if;
    v_sub := v_sub + prod.price * qty;
  end loop;
  if v_mode = 'entrega' then v_fee := s.delivery_fee; end if;

  insert into public.orders (idempotency_key, customer_name, customer_phone, mode, address, payment_method, notes, subtotal, delivery_fee, total)
  values (k, v_name, v_phone, v_mode, case when v_mode = 'entrega' then v_addr else '' end, v_pay, v_notes, v_sub, v_fee, v_sub + v_fee)
  returning * into o;

  for it in select * from jsonb_array_elements(p -> 'items') loop
    select * into prod from public.products where id = it ->> 'product_id';
    qty := (it ->> 'quantity')::int;
    insert into public.order_items (order_id, product_id, name, unit_price, quantity, notes, line_total)
    values (o.id, prod.id, prod.name, prod.price, qty, left(btrim(coalesce(it ->> 'notes', '')), 140), prod.price * qty);
  end loop;

  return jsonb_build_object('id', o.id, 'number', o.number, 'status', o.status, 'total', o.total,
    'access_token', o.access_token, 'created_at', o.created_at, 'duplicate', false);
exception when unique_violation then
  -- corrida entre dois envios simultâneos com a mesma chave
  select * into existing from public.orders where idempotency_key = k;
  return jsonb_build_object('id', existing.id, 'number', existing.number, 'status', existing.status,
    'total', existing.total, 'access_token', existing.access_token, 'created_at', existing.created_at, 'duplicate', true);
end $$;
revoke all on function public.place_order(jsonb) from public;
grant execute on function public.place_order(jsonb) to anon, authenticated;

-- ---------------------------------------------------------------- acompanhar pedido (cliente, com token)
create or replace function public.order_status(p_id uuid, p_token uuid)
returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('number', number, 'status', status, 'refusal_reason', refusal_reason, 'updated_at', updated_at, 'total', total, 'mode', mode)
  from public.orders where id = p_id and access_token = p_token;
$$;
revoke all on function public.order_status(uuid, uuid) from public;
grant execute on function public.order_status(uuid, uuid) to anon, authenticated;

-- ---------------------------------------------------------------- mudar status (somente admin, transições válidas)
create or replace function public.set_order_status(p_id uuid, p_status text, p_reason text default '')
returns public.orders language plpgsql security definer set search_path = public as $$
declare o public.orders; ok boolean;
begin
  if not public.is_admin() then raise exception 'Sem permissão.' using errcode = '42501'; end if;
  select * into o from public.orders where id = p_id for update;
  if not found then raise exception 'Pedido não encontrado.'; end if;
  ok := case o.status
    when 'novo' then p_status in ('aceito', 'recusado')
    when 'aceito' then p_status in ('em_preparo', 'recusado')
    when 'em_preparo' then p_status in ('pronto', 'saiu_entrega')
    when 'pronto' then p_status in ('finalizado', 'saiu_entrega')
    when 'saiu_entrega' then p_status = 'finalizado'
    else false end;
  if not ok then raise exception 'Não é possível mudar de % para %.', o.status, p_status using errcode = '22023'; end if;
  if p_status = 'saiu_entrega' and o.mode <> 'entrega' then raise exception 'Pedido é para retirada.' using errcode = '22023'; end if;
  update public.orders set status = p_status, refusal_reason = case when p_status = 'recusado' then left(coalesce(p_reason, ''), 200) else refusal_reason end
  where id = p_id returning * into o;
  return o;
end $$;
revoke all on function public.set_order_status(uuid, text, text) from public;
grant execute on function public.set_order_status(uuid, text, text) to authenticated;

-- ---------------------------------------------------------------- RLS
alter table public.admins enable row level security;
alter table public.settings enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;

drop policy if exists "admins: si mesmo" on public.admins;
create policy "admins: si mesmo" on public.admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "settings: admin" on public.settings;
create policy "settings: admin" on public.settings for update to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "categorias: leitura" on public.categories;
create policy "categorias: leitura" on public.categories for select to anon, authenticated using (active or public.is_admin());
drop policy if exists "categorias: admin" on public.categories;
create policy "categorias: admin" on public.categories for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "produtos: leitura" on public.products;
create policy "produtos: leitura" on public.products for select to anon, authenticated using (active or public.is_admin());
drop policy if exists "produtos: admin" on public.products;
create policy "produtos: admin" on public.products for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- pedidos: nenhuma política para visitantes (criação só via place_order)
drop policy if exists "pedidos: admin lê" on public.orders;
create policy "pedidos: admin lê" on public.orders for select to authenticated using (public.is_admin());
drop policy if exists "itens: admin lê" on public.order_items;
create policy "itens: admin lê" on public.order_items for select to authenticated using (public.is_admin());

-- settings expõe notify_email só ao admin: a leitura pública usa a view abaixo
create or replace view public.store_public with (security_invoker = false) as
  select accepting_orders, pickup_enabled, delivery_enabled, delivery_fee, payment_methods from public.settings where id = 1;
grant select on public.store_public to anon, authenticated;
drop policy if exists "settings: leitura admin" on public.settings;
create policy "settings: leitura admin" on public.settings for select to authenticated using (public.is_admin());

grant select on public.categories, public.products to anon, authenticated;
grant insert, update, delete on public.categories, public.products to authenticated;
grant select, update on public.settings to authenticated;
grant select on public.orders, public.order_items, public.admins to authenticated;

-- ---------------------------------------------------------------- tempo real (painel)
do $$ begin
  if exists (select 1 from pg_publication where pubname = 'supabase_realtime') then
    begin
      alter publication supabase_realtime add table public.orders;
    exception when duplicate_object then null;
    end;
  end if;
end $$;

-- ---------------------------------------------------------------- fotos dos produtos
do $$ begin
  if exists (select 1 from information_schema.tables where table_schema = 'storage' and table_name = 'buckets') then
    insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
    values ('produtos', 'produtos', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
    on conflict (id) do nothing;
  end if;
end $$;
drop policy if exists "produtos: fotos leitura" on storage.objects;
create policy "produtos: fotos leitura" on storage.objects for select to anon, authenticated using (bucket_id = 'produtos');
drop policy if exists "produtos: fotos admin" on storage.objects;
create policy "produtos: fotos admin" on storage.objects for insert to authenticated with check (bucket_id = 'produtos' and public.is_admin());

-- Depois de criar o usuário da loja em Authentication → Users:
--   insert into public.admins (user_id) select id from auth.users where email = 'email-da-loja@exemplo.com';
