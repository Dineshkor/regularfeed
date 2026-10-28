-- Himalaya Products — Home page hot list
-- Run after 0004_admin_catalog.sql.
--
-- The counter curates a short "what's hot" list that can change week to week
-- without touching code. Ranks are 1-based; null keeps a product off the list.

alter table public.products
  add column if not exists trending_rank integer;

comment on column public.products.trending_rank is
  '1-based position on the home page hot list. Null keeps the product off the list.';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'products_trending_rank_positive'
      and conrelid = 'public.products'::regclass
  ) then
    alter table public.products
      add constraint products_trending_rank_positive
      check (trending_rank is null or trending_rank > 0);
  end if;
end $$;

create index if not exists products_trending_rank_idx
  on public.products (trending_rank)
  where trending_rank is not null;
