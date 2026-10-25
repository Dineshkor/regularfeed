-- Himalaya Products — Phase 1 schema
-- Run this first in the Supabase SQL Editor.
--
-- Money is stored as whole rupees (integer), never floats.
-- Prices in orders are a server-created snapshot; the browser never supplies them.

-- ---------------------------------------------------------------------------
-- Enums
-- ---------------------------------------------------------------------------

do $$
begin
  create type public.stock_status as enum ('in_stock', 'low', 'out_of_stock');
exception
  when duplicate_object then null;
end $$;

do $$
begin
  create type public.order_status as enum (
    'new',
    'payment_pending',
    'paid',
    'packed',
    'shipped',
    'delivered',
    'cancelled'
  );
exception
  when duplicate_object then null;
end $$;

-- ---------------------------------------------------------------------------
-- Admin allowlist
-- ---------------------------------------------------------------------------

create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

comment on table public.admins is
  'Supabase Auth users allowed to manage the shop. Add users manually after creating them in Auth > Users.';

-- ---------------------------------------------------------------------------
-- Catalog
-- ---------------------------------------------------------------------------

create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  name_hi text,
  sort_order integer not null default 0,
  constraint categories_slug_format check (
    slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
  )
);

comment on column public.categories.name_hi is
  'Hindi display name. Rendered with the Devanagari font stack.';

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  name_hi text,
  description text not null default '',
  category_id uuid not null references public.categories (id) on delete restrict,
  images text[] not null default '{}',
  origin text,
  shelf_life text,
  storage_tips text,
  is_active boolean not null default true,
  is_seasonal boolean not null default false,
  season_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint products_slug_format check (
    slug ~ '^[a-z0-9]+(?:-[a-z0-9]+)*$'
  ),
  constraint products_images_limit check (cardinality(images) <= 8)
);

comment on table public.products is
  'Only rows with is_active = true are visible to the public through RLS.';
comment on column public.products.images is
  'Public Supabase Storage URLs, ordered for the product gallery.';

create index if not exists products_category_id_idx
  on public.products (category_id);

create index if not exists products_active_idx
  on public.products (is_active)
  where is_active;

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products (id) on delete cascade,
  label text not null,
  price_inr integer not null,
  stock_status public.stock_status not null default 'in_stock',
  sort_order integer not null default 0,
  constraint product_variants_price_non_negative check (price_inr >= 0),
  constraint product_variants_product_label_unique unique (product_id, label)
);

create index if not exists product_variants_product_id_idx
  on public.product_variants (product_id);

-- ---------------------------------------------------------------------------
-- Restaurant menu
-- ---------------------------------------------------------------------------

create table if not exists public.menu_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  sort_order integer not null default 0
);

create table if not exists public.menu_items (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.menu_categories (id) on delete cascade,
  name text not null,
  description text,
  price_inr integer not null,
  image text,
  is_veg boolean not null default true,
  is_available boolean not null default true,
  sort_order integer not null default 0,
  constraint menu_items_price_non_negative check (price_inr >= 0)
);

create index if not exists menu_items_category_id_idx
  on public.menu_items (category_id);

-- ---------------------------------------------------------------------------
-- Orders (guest checkout only)
-- ---------------------------------------------------------------------------

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_code text not null unique,
  customer_name text not null,
  phone text not null,
  email text,
  address text not null,
  pincode text not null,
  note text,
  items jsonb not null,
  subtotal integer not null,
  shipping_fee integer not null,
  total integer not null,
  status public.order_status not null default 'new',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint orders_code_format check (
    order_code ~ '^[A-Z0-9][A-Z0-9-]{5,23}$'
  ),
  constraint orders_customer_name_length check (
    char_length(customer_name) between 2 and 120
  ),
  constraint orders_phone_format check (phone ~ '^[6-9][0-9]{9}$'),
  constraint orders_address_length check (
    char_length(address) between 10 and 600
  ),
  constraint orders_pincode_format check (pincode ~ '^[1-9][0-9]{5}$'),
  constraint orders_note_length check (note is null or char_length(note) <= 500),
  constraint orders_items_is_array check (
    case
      when jsonb_typeof(items) = 'array' then jsonb_array_length(items) > 0
      else false
    end
  ),
  constraint orders_amounts_non_negative check (
    subtotal >= 0 and shipping_fee >= 0 and total >= 0
  ),
  constraint orders_total_matches check (total = subtotal + shipping_fee)
);

comment on table public.orders is
  'No public read or insert policies. Created only by the server route handler using the service role.';
comment on column public.orders.items is
  'Snapshot: [{ productId, variantId, name, variantLabel, unitPriceInr, qty, lineTotalInr }].';

create index if not exists orders_created_at_idx
  on public.orders (created_at desc);

create index if not exists orders_status_idx
  on public.orders (status);

create index if not exists orders_phone_idx
  on public.orders (phone);

-- ---------------------------------------------------------------------------
-- Contact enquiries
-- ---------------------------------------------------------------------------

create table if not exists public.messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  phone text not null,
  message text not null,
  created_at timestamptz not null default now(),
  constraint messages_name_length check (char_length(name) between 2 and 120),
  constraint messages_phone_format check (phone ~ '^[6-9][0-9]{9}$'),
  constraint messages_body_length check (
    char_length(message) between 1 and 2000
  )
);

comment on table public.messages is
  'No public read or insert policies. The contact form route will insert with the service role.';

create index if not exists messages_created_at_idx
  on public.messages (created_at desc);

-- ---------------------------------------------------------------------------
-- Runtime settings
-- ---------------------------------------------------------------------------

create table if not exists public.site_settings (
  key text primary key,
  value text not null default '',
  is_public boolean not null default false,
  updated_at timestamptz not null default now(),
  constraint site_settings_key_format check (key ~ '^[a-z0-9_]+$')
);

comment on table public.site_settings is
  'Admin-editable configuration. Only is_public = true rows are readable by the anon role.';
comment on column public.site_settings.is_public is
  'Shipping and public contact settings may be public. UPI/payee values must stay private.';

-- ---------------------------------------------------------------------------
-- Timestamps
-- ---------------------------------------------------------------------------

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_set_updated_at on public.products;
create trigger products_set_updated_at
  before update on public.products
  for each row
  execute function public.set_updated_at();

drop trigger if exists orders_set_updated_at on public.orders;
create trigger orders_set_updated_at
  before update on public.orders
  for each row
  execute function public.set_updated_at();

drop trigger if exists site_settings_set_updated_at on public.site_settings;
create trigger site_settings_set_updated_at
  before update on public.site_settings
  for each row
  execute function public.set_updated_at();

-- ---------------------------------------------------------------------------
-- Admin check
-- ---------------------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.admins
    where user_id = auth.uid()
  );
$$;

comment on function public.is_admin() is
  'Security-definer allowlist check used by RLS and storage policies.';

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated, service_role;
