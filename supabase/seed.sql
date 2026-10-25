-- Himalaya Products — sample data
-- Run after all migrations, in the Supabase SQL Editor.
--
-- This seed is idempotent by fixed primary key: re-running it does not
-- overwrite edits made in the admin. Run it on a fresh database for a clean demo.
-- Replace the sample catalog and prices before going live.

begin;

-- ---------------------------------------------------------------------------
-- Shop categories
-- ---------------------------------------------------------------------------

insert into public.categories (id, slug, name, name_hi, sort_order)
values
  ('11111111-1111-4111-8111-111111111111', 'hill-honey', 'Hill Honey', 'पहाड़ी शहद', 10),
  ('22222222-2222-4222-8222-222222222222', 'millets-pulses', 'Millets & Pulses', 'मिलेट्स और दालें', 20),
  ('33333333-3333-4333-8333-333333333333', 'spices-masalas', 'Spices & Masalas', 'मसाले', 30),
  ('44444444-4444-4444-8444-444444444444', 'teas-beverages', 'Teas & Beverages', 'चाय और पेय', 40)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Products
-- ---------------------------------------------------------------------------

insert into public.products (
  id, slug, name, name_hi, description, category_id, images,
  origin, shelf_life, storage_tips, is_active, is_seasonal, season_note
)
values
  (
    '10000000-0000-4000-8000-000000000001',
    'wild-forest-honey',
    'Wild Forest Honey',
    'जंगली पहाड़ी शहद',
    'A small-batch hill honey with a deep floral aroma. Collected in the Bageshwar hills and bottled without blending.',
    '11111111-1111-4111-8111-111111111111',
    '{}',
    'Bageshwar hills, Uttarakhand',
    '18 months from bottling',
    'Store in a cool, dry place. Use a dry spoon and keep the lid closed.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000002',
    'himalayan-millet-mix',
    'Himalayan Millet Mix',
    'हिमालयी मिलेट मिक्स',
    'A ready-to-cook mix of local millets. Use it for porridge, rotis, or a simple khichdi.',
    '22222222-2222-4222-8222-222222222222',
    '{}',
    'Kumaon, Uttarakhand',
    '9 months from packing',
    'Keep sealed in a cool, dry place. Refrigerate after opening.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000003',
    'mandua-flour',
    'Mandua Flour',
    'मंडुआ आटा',
    'Stone-ground mandua (finger millet) flour from Kumaon. Makes hearty rotis and simple bakes.',
    '22222222-2222-4222-8222-222222222222',
    '{}',
    'Kumaon, Uttarakhand',
    '6 months from packing',
    'Keep airtight. Refrigerate after opening, especially in humid weather.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000004',
    'pahadi-rajma',
    'Pahadi Rajma',
    'पहाड़ी राजमा',
    'Plump red kidney beans grown in hill fields. Slow-cook for a classic pahadi rajma.',
    '22222222-2222-4222-8222-222222222222',
    '{}',
    'Bageshwar, Uttarakhand',
    '12 months from packing',
    'Soak overnight before cooking. Store in a dry, airtight jar.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000005',
    'timur-pepper',
    'Timur Pepper',
    'तिमूर',
    'Sun-dried Sichuan pepper from Kumaon with a citrus-forward aroma. Use sparingly in dals, chutneys, and curries.',
    '33333333-3333-4333-8333-333333333333',
    '{}',
    'Kumaon, Uttarakhand',
    '12 months from packing',
    'Store airtight, away from sunlight. Crush just before use.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000006',
    'buransh-squash',
    'Buransh Squash',
    'बुरांश शरबत',
    'A tangy rhododendron squash made in small batches. Dilute with chilled water or soda.',
    '44444444-4444-4444-8444-444444444444',
    '{}',
    'Bageshwar, Uttarakhand',
    '6 months from bottling',
    'Refrigerate after opening. Shake before pouring.',
    true,
    true,
    'Made while the rhododendron season lasts. Availability is limited.'
  ),
  (
    '10000000-0000-4000-8000-000000000007',
    'herbal-mountain-tea',
    'Herbal Mountain Tea',
    'हर्बल पहाड़ी चाय',
    'A loose-leaf hill tea blend with local herbs. Brew lightly for a clean, aromatic cup.',
    '44444444-4444-4444-8444-444444444444',
    '{}',
    'Bageshwar, Uttarakhand',
    '12 months from packing',
    'Store away from moisture and strong smells.',
    true,
    false,
    null
  )
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Variants
-- ---------------------------------------------------------------------------

insert into public.product_variants (id, product_id, label, price_inr, stock_status, sort_order)
values
  ('11000000-0000-4000-8000-000000000001', '10000000-0000-4000-8000-000000000001', '250 g', 399, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000002', '10000000-0000-4000-8000-000000000001', '500 g', 699, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000003', '10000000-0000-4000-8000-000000000002', '500 g', 249, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000004', '10000000-0000-4000-8000-000000000002', '1 kg', 449, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000005', '10000000-0000-4000-8000-000000000003', '500 g', 149, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000006', '10000000-0000-4000-8000-000000000003', '1 kg', 279, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000007', '10000000-0000-4000-8000-000000000004', '500 g', 199, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000008', '10000000-0000-4000-8000-000000000004', '1 kg', 349, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000009', '10000000-0000-4000-8000-000000000005', '50 g', 149, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000010', '10000000-0000-4000-8000-000000000005', '100 g', 249, 'low', 20),
  ('11000000-0000-4000-8000-000000000011', '10000000-0000-4000-8000-000000000006', '500 ml', 249, 'low', 10),
  ('11000000-0000-4000-8000-000000000012', '10000000-0000-4000-8000-000000000006', '750 ml', 349, 'out_of_stock', 20),
  ('11000000-0000-4000-8000-000000000013', '10000000-0000-4000-8000-000000000007', '100 g', 199, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000014', '10000000-0000-4000-8000-000000000007', '250 g', 399, 'in_stock', 20)
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Restaurant menu
-- ---------------------------------------------------------------------------

insert into public.menu_categories (id, name, sort_order)
values
  ('55555555-5555-4555-8555-555555555551', 'Breakfast', 10),
  ('55555555-5555-4555-8555-555555555552', 'Maggi', 20),
  ('55555555-5555-4555-8555-555555555553', 'Momos', 30),
  ('55555555-5555-4555-8555-555555555554', 'Mains', 40),
  ('55555555-5555-4555-8555-555555555555', 'Beverages', 50)
on conflict (id) do nothing;

insert into public.menu_items (
  id, category_id, name, description, price_inr, image, is_veg, is_available, sort_order
)
values
  (
    '20000000-0000-4000-8000-000000000001',
    '55555555-5555-4555-8555-555555555551',
    'Aloo Paratha',
    'Two crisp parathas with curd and pickle.',
    90,
    null,
    true,
    true,
    10
  ),
  (
    '20000000-0000-4000-8000-000000000002',
    '55555555-5555-4555-8555-555555555551',
    'Anda Bhurji Toast',
    'Spiced egg bhurji with buttered toast.',
    110,
    null,
    false,
    true,
    20
  ),
  (
    '20000000-0000-4000-8000-000000000003',
    '55555555-5555-4555-8555-555555555552',
    'Masala Maggi',
    'The classic, with our house masala.',
    70,
    null,
    true,
    true,
    10
  ),
  (
    '20000000-0000-4000-8000-000000000004',
    '55555555-5555-4555-8555-555555555552',
    'Cheese Maggi',
    'Masala Maggi topped with melted cheese.',
    100,
    null,
    true,
    true,
    20
  ),
  (
    '20000000-0000-4000-8000-000000000005',
    '55555555-5555-4555-8555-555555555553',
    'Veg Steam Momos',
    'Steamed dumplings with cabbage, carrot, and onion.',
    90,
    null,
    true,
    true,
    10
  ),
  (
    '20000000-0000-4000-8000-000000000006',
    '55555555-5555-4555-8555-555555555553',
    'Chicken Steam Momos',
    'Steamed dumplings with minced chicken and herbs.',
    140,
    null,
    false,
    true,
    20
  ),
  (
    '20000000-0000-4000-8000-000000000007',
    '55555555-5555-4555-8555-555555555554',
    'Pahadi Thali',
    'Rajma, seasonal sabzi, rice, roti, and salad.',
    220,
    null,
    true,
    true,
    10
  ),
  (
    '20000000-0000-4000-8000-000000000008',
    '55555555-5555-4555-8555-555555555555',
    'Masala Chai',
    'Strong milk tea with ginger and cardamom.',
    30,
    null,
    true,
    true,
    10
  )
on conflict (id) do nothing;

-- ---------------------------------------------------------------------------
-- Settings
-- ---------------------------------------------------------------------------

insert into public.site_settings (key, value, is_public)
values
  ('shipping_fee', '80', true),
  ('free_shipping_threshold', '999', true),
  ('shipping_note', 'All-India delivery. Free over ₹999.', true),
  ('whatsapp_number', '', true),
  ('business_phone', '', true),
  ('business_email', '', true),
  ('restaurant_timings', '', true),
  ('map_url', '', true),
  ('announcement', '', true),
  ('upi_id', '', false),
  ('upi_payee_name', '', false),
  ('fssai_number', '', true)
on conflict (key) do nothing;

commit;
