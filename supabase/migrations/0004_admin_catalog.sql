-- Himalaya Products — Admin catalog controls
-- Run after 0003_storage.sql.
--
-- Adds the fields the admin counter needs:
--   * "arriving soon" as a stock state
--   * a short shelf blurb per category
--   * ordering and best-seller ranking per product
--
-- After running this, create the owner's login in Supabase Auth > Users and
-- add that user to the allowlist:
--
--   insert into public.admins (user_id)
--   values ('<auth user uuid>')
--   on conflict (user_id) do nothing;

-- ---------------------------------------------------------------------------
-- Stock states
-- ---------------------------------------------------------------------------

alter type public.stock_status add value if not exists 'coming_soon';

-- ---------------------------------------------------------------------------
-- Categories
-- ---------------------------------------------------------------------------

alter table public.categories
  add column if not exists blurb text not null default '';

comment on column public.categories.blurb is
  'One-line shelf description shown on the home page and shop filters.';

-- ---------------------------------------------------------------------------
-- Products
-- ---------------------------------------------------------------------------

alter table public.products
  add column if not exists sort_order integer not null default 0,
  add column if not exists best_seller_rank integer;

comment on column public.products.sort_order is
  'Lower numbers appear first inside a shelf and on the seasonal board.';
comment on column public.products.best_seller_rank is
  '1-based position on the home page best-seller board. Null hides the product from that board.';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'products_best_seller_rank_positive'
      and conrelid = 'public.products'::regclass
  ) then
    alter table public.products
      add constraint products_best_seller_rank_positive
      check (best_seller_rank is null or best_seller_rank > 0);
  end if;
end $$;

create index if not exists products_sort_order_idx
  on public.products (sort_order);
