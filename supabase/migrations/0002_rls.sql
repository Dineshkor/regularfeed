-- Himalaya Products — Row Level Security
-- Run after 0001_schema.sql.
--
-- Security model:
--   anon          read-only catalog + public settings; no orders/messages/admins
--   authenticated non-admin  same as anon; admin policies fail is_admin()
--   admin         full CRUD through is_admin()
--   service_role  server-only order/message creation and trusted reads

alter table public.admins enable row level security;
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.menu_categories enable row level security;
alter table public.menu_items enable row level security;
alter table public.orders enable row level security;
alter table public.messages enable row level security;
alter table public.site_settings enable row level security;

-- Explicit grants: RLS is the second layer, not the only layer.
revoke all on all tables in schema public from anon;
revoke all on all tables in schema public from authenticated;

grant usage on schema public to anon, authenticated, service_role;

-- Public catalog reads. Table-level SELECT does not bypass RLS.
grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;
grant select on public.product_variants to anon, authenticated;
grant select on public.menu_categories to anon, authenticated;
grant select on public.menu_items to anon, authenticated;
grant select on public.site_settings to anon, authenticated;

-- Admins need table privileges for CRUD; RLS narrows this to the allowlist.
-- Deliberately exclude TRUNCATE: it is not filtered by RLS.
grant select, insert, update, delete on public.admins to authenticated;
grant select, insert, update, delete on public.categories to authenticated;
grant select, insert, update, delete on public.products to authenticated;
grant select, insert, update, delete on public.product_variants to authenticated;
grant select, insert, update, delete on public.menu_categories to authenticated;
grant select, insert, update, delete on public.menu_items to authenticated;
grant select, insert, update, delete on public.orders to authenticated;
grant select, insert, update, delete on public.messages to authenticated;
grant select, insert, update, delete on public.site_settings to authenticated;

-- The service role bypasses RLS, but still needs table privileges.
grant all on all tables in schema public to service_role;

-- ---------------------------------------------------------------------------
-- Public catalog policies
-- ---------------------------------------------------------------------------

drop policy if exists "categories_public_read" on public.categories;
create policy "categories_public_read"
  on public.categories
  for select
  to anon, authenticated
  using (true);

drop policy if exists "products_public_read_active" on public.products;
create policy "products_public_read_active"
  on public.products
  for select
  to anon, authenticated
  using (is_active = true);

drop policy if exists "variants_public_read_active" on public.product_variants;
create policy "variants_public_read_active"
  on public.product_variants
  for select
  to anon, authenticated
  using (
    exists (
      select 1
      from public.products p
      where p.id = product_variants.product_id
        and p.is_active = true
    )
  );

drop policy if exists "menu_categories_public_read" on public.menu_categories;
create policy "menu_categories_public_read"
  on public.menu_categories
  for select
  to anon, authenticated
  using (true);

drop policy if exists "menu_items_public_read" on public.menu_items;
create policy "menu_items_public_read"
  on public.menu_items
  for select
  to anon, authenticated
  using (true);

drop policy if exists "site_settings_public_read" on public.site_settings;
create policy "site_settings_public_read"
  on public.site_settings
  for select
  to anon, authenticated
  using (is_public = true);

-- ---------------------------------------------------------------------------
-- Admin policies
-- ---------------------------------------------------------------------------

drop policy if exists "admins_admin_all" on public.admins;
create policy "admins_admin_all"
  on public.admins
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "categories_admin_all" on public.categories;
create policy "categories_admin_all"
  on public.categories
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "products_admin_all" on public.products;
create policy "products_admin_all"
  on public.products
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "variants_admin_all" on public.product_variants;
create policy "variants_admin_all"
  on public.product_variants
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "menu_categories_admin_all" on public.menu_categories;
create policy "menu_categories_admin_all"
  on public.menu_categories
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "menu_items_admin_all" on public.menu_items;
create policy "menu_items_admin_all"
  on public.menu_items
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "orders_admin_all" on public.orders;
create policy "orders_admin_all"
  on public.orders
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "messages_admin_all" on public.messages;
create policy "messages_admin_all"
  on public.messages
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "site_settings_admin_all" on public.site_settings;
create policy "site_settings_admin_all"
  on public.site_settings
  for all
  to authenticated
  using (public.is_admin())
  with check (public.is_admin());

-- There are deliberately NO policies for anon or non-admin authenticated
-- users on public.orders, public.messages, or public.admins.
