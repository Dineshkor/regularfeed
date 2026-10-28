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

insert into public.categories (id, slug, name, name_hi, blurb, sort_order)
values
  ('66666666-6666-4666-8666-666666666661', 'dals-pulses', 'Dals & Pulses', 'दालें', 'Gahat, bhatt, and rajma from hill field rows.', 10),
  ('22222222-2222-4222-8222-222222222222', 'millets-grains', 'Millets & Grains', 'मिलेट्स और अनाज', 'Mandua, jhangora, and grains ground close to home.', 20),
  ('66666666-6666-4666-8666-666666666662', 'ghee-dairy', 'Ghee', 'घी', 'Slow-simmered hill ghee, poured warm into glass jars.', 30),
  ('66666666-6666-4666-8666-666666666663', 'pickles-preserves', 'Pickles', 'अचार', 'Galgal, lingdi, and jars cured in hill sun and mustard oil.', 40),
  ('66666666-6666-4666-8666-666666666664', 'chutneys-condiments', 'Chutneys', 'चटनी', 'Bhangjeera, timur, and small-batch condiments for the plate.', 50),
  ('11111111-1111-4111-8111-111111111111', 'hill-honey', 'Hill Honey', 'पहाड़ी शहद', 'Forest and rhododendron honey, bottled raw.', 60),
  ('33333333-3333-4333-8333-333333333333', 'spices-masalas', 'Spices & Masalas', 'मसाले', 'Timur and jakhiya, dried and stored in small lots.', 70),
  ('44444444-4444-4444-8444-444444444444', 'teas-beverages', 'Teas & Beverages', 'चाय और पेय', 'Mountain tea and buransh squash, made in season.', 80)
on conflict (id) do nothing;

-- Fill shelf blurbs on projects that seeded before migration 0004.
update public.categories c
set blurb = v.blurb
from (
  values
    ('dals-pulses', 'Gahat, bhatt, and rajma from hill field rows.'),
    ('millets-grains', 'Mandua, jhangora, and grains ground close to home.'),
    ('ghee-dairy', 'Slow-simmered hill ghee, poured warm into glass jars.'),
    ('pickles-preserves', 'Galgal, lingdi, and jars cured in hill sun and mustard oil.'),
    ('chutneys-condiments', 'Bhangjeera, timur, and small-batch condiments for the plate.'),
    ('hill-honey', 'Forest and rhododendron honey, bottled raw.'),
    ('spices-masalas', 'Timur and jakhiya, dried and stored in small lots.'),
    ('teas-beverages', 'Mountain tea and buransh squash, made in season.')
) as v(slug, blurb)
where c.slug = v.slug and c.blurb = '';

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
    '{/products/wild-forest-honey.jpg}',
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
    '{/products/himalayan-millet-mix.jpg}',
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
    '{/products/mandua-flour.jpg}',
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
    '66666666-6666-4666-8666-666666666661',
    '{/products/pahadi-rajma.jpg}',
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
    '{/products/timur-pepper.jpg}',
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
    '{/products/buransh-squash.jpg}',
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
    '{/products/herbal-mountain-tea.jpg}',
    'Bageshwar, Uttarakhand',
    '12 months from packing',
    'Store away from moisture and strong smells.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000008',
    'gahat-dal',
    'Gahat Dal',
    'गहत की दाल',
    'Horse gram from Kumaon fields. Slow-cook it into a dark, warming dal.',
    '66666666-6666-4666-8666-666666666661',
    '{/products/gahat-dal.jpg}',
    'Kumaon, Uttarakhand',
    '12 months from packing',
    'Store in a dry, airtight jar.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000009',
    'bhatt-dal',
    'Bhatt Dal',
    'भट्ट की दाल',
    'Black soybean, a Kumaoni staple for bhatt ki churkani and slow dals.',
    '66666666-6666-4666-8666-666666666661',
    '{/products/bhatt-dal.jpg}',
    'Kumaon, Uttarakhand',
    '12 months from packing',
    'Store in a dry, airtight jar.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000010',
    'jhangora',
    'Jhangora',
    'झंगोरा',
    'Barnyard millet for kheer, rotis, and soft bakes.',
    '22222222-2222-4222-8222-222222222222',
    '{/products/jhangora.jpg}',
    'Kumaon, Uttarakhand',
    '9 months from packing',
    'Keep sealed in a cool, dry place.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000011',
    'pahadi-ghee',
    'Pahadi Ghee',
    'पहाड़ी घी',
    'Cultured hill ghee, simmered low and poured warm into glass jars.',
    '66666666-6666-4666-8666-666666666662',
    '{/products/pahadi-ghee.jpg}',
    'Bageshwar hills, Uttarakhand',
    '12 months from packing',
    'Store in a cool, dark place. Use a dry spoon.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000012',
    'galgal-pickle',
    'Galgal Pickle',
    'गलगल का अचार',
    'Hill lemon and green chilli pickle cured in mustard oil and sun.',
    '66666666-6666-4666-8666-666666666663',
    '{/products/galgal-pickle.jpg}',
    'Kumaon, Uttarakhand',
    '18 months from packing',
    'Use a dry spoon. Refrigerate after opening.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000013',
    'lingdi-pickle',
    'Lingdi Pickle',
    'लिंगड़ी का अचार',
    'Fiddlehead fern pickle, made during the monsoon while the fern is tender.',
    '66666666-6666-4666-8666-666666666663',
    '{/products/lingdi-pickle.jpg}',
    'Bageshwar, Uttarakhand',
    '12 months from packing',
    'Use a dry spoon. Refrigerate after opening.',
    true,
    true,
    'Made in the monsoon, while the fern is still curled. Small lots only.'
  ),
  (
    '10000000-0000-4000-8000-000000000018',
    'kiwi-pickle',
    'Kiwi Pickle',
    'कीवी का अचार',
    'Tangy Shama kiwis cured in cold-pressed mustard oil and hill spices.',
    '66666666-6666-4666-8666-666666666663',
    '{/products/kiwi-pickle.jpg}',
    'Shama, Bageshwar, Uttarakhand',
    '12 months from packing',
    'Store in a cool, dry place. Use a dry spoon.',
    true,
    true,
    'Put up during the late autumn kiwi harvest in Shama orchards.'
  ),
  (
    '10000000-0000-4000-8000-000000000019',
    'pahadi-mirch-pickle',
    'Pahadi Mirch Pickle',
    'पहाड़ी मिर्च का अचार',
    'Whole mountain chillies steeped in mustard oil, roasted seeds, and hill lemon.',
    '66666666-6666-4666-8666-666666666663',
    '{/products/pahadi-mirch-pickle.jpg}',
    'Bageshwar hills, Uttarakhand',
    '18 months from packing',
    'Keep lid tight. Refrigerate after opening.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000014',
    'bhangjeera-chutney',
    'Bhangjeera Chutney',
    'भंगजीरा चटनी',
    'Hemp seed chutney, nutty and lightly smoky.',
    '66666666-6666-4666-8666-666666666664',
    '{/products/bhangjeera-chutney.jpg}',
    'Kumaon, Uttarakhand',
    '9 months from packing',
    'Refrigerate after opening. Use a dry spoon.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000015',
    'timur-chutney',
    'Timur Chutney',
    'तिमूर की चटनी',
    'A sharp chutney of timur and tomato from Kumaon.',
    '66666666-6666-4666-8666-666666666664',
    '{/products/timur-chutney-jar.jpg}',
    'Kumaon, Uttarakhand',
    '9 months from packing',
    'Refrigerate after opening. Use a dry spoon.',
    true,
    false,
    null
  ),
  (
    '10000000-0000-4000-8000-000000000016',
    'buransh-honey',
    'Buransh Honey',
    'बुरांश शहद',
    'Light spring honey gathered after the rhododendron bloom.',
    '11111111-1111-4111-8111-111111111111',
    '{/products/buransh-honey.jpg}',
    'Bageshwar hills, Uttarakhand',
    '18 months from bottling',
    'Store in a cool, dry place. Use a dry spoon.',
    true,
    true,
    'Bottled after the rhododendron bloom. A small spring batch.'
  ),
  (
    '10000000-0000-4000-8000-000000000017',
    'jakhiya',
    'Jakhiya',
    'जखिया',
    'Wild mustard seeds used to temper dals and hill vegetables.',
    '33333333-3333-4333-8333-333333333333',
    '{/products/jakhiya.jpg}',
    'Kumaon, Uttarakhand',
    '12 months from packing',
    'Store airtight, away from sunlight.',
    true,
    false,
    null
  )
on conflict (id) do nothing;

-- Home page best-seller board. Only fills empty ranks, so edits made in the
-- admin survive a re-run.
update public.products p
set best_seller_rank = v.rank
from (
  values
    ('wild-forest-honey', 1),
    ('pahadi-ghee', 2),
    ('galgal-pickle', 3),
    ('gahat-dal', 4)
) as v(slug, rank)
where p.slug = v.slug and p.best_seller_rank is null;

-- Home page hot list. Only fills empty ranks, so the counter's edits survive a
-- re-run. Spans six shelves so the hot-list filter has something to show, and
-- leads with in-stock picks so nothing "arriving soon" sits at the top.
update public.products p
set trending_rank = v.rank
from (
  values
    ('gahat-dal', 1),
    ('pahadi-ghee', 2),
    ('buransh-honey', 3),
    ('galgal-pickle', 4),
    ('timur-chutney', 5),
    ('buransh-squash', 6)
) as v(slug, rank)
where p.slug = v.slug and p.trending_rank is null;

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
  ('11000000-0000-4000-8000-000000000011', '10000000-0000-4000-8000-000000000006', '500 ml', 249, 'coming_soon', 10),
  ('11000000-0000-4000-8000-000000000012', '10000000-0000-4000-8000-000000000006', '750 ml', 349, 'coming_soon', 20),
  ('11000000-0000-4000-8000-000000000013', '10000000-0000-4000-8000-000000000007', '100 g', 199, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000014', '10000000-0000-4000-8000-000000000007', '250 g', 399, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000015', '10000000-0000-4000-8000-000000000008', '500 g', 189, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000016', '10000000-0000-4000-8000-000000000008', '1 kg', 349, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000017', '10000000-0000-4000-8000-000000000009', '500 g', 199, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000018', '10000000-0000-4000-8000-000000000009', '1 kg', 369, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000019', '10000000-0000-4000-8000-000000000010', '500 g', 169, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000020', '10000000-0000-4000-8000-000000000010', '1 kg', 319, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000021', '10000000-0000-4000-8000-000000000011', '250 ml', 499, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000022', '10000000-0000-4000-8000-000000000011', '500 ml', 949, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000023', '10000000-0000-4000-8000-000000000012', '400 g', 249, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000024', '10000000-0000-4000-8000-000000000012', '800 g', 449, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000025', '10000000-0000-4000-8000-000000000013', '400 g', 299, 'low', 10),
  ('11000000-0000-4000-8000-000000000026', '10000000-0000-4000-8000-000000000014', '200 g', 199, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000027', '10000000-0000-4000-8000-000000000015', '200 g', 219, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000028', '10000000-0000-4000-8000-000000000016', '250 g', 449, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000029', '10000000-0000-4000-8000-000000000016', '500 g', 799, 'low', 20),
  ('11000000-0000-4000-8000-000000000030', '10000000-0000-4000-8000-000000000017', '50 g', 129, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000031', '10000000-0000-4000-8000-000000000017', '100 g', 229, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000032', '10000000-0000-4000-8000-000000000018', '350 g', 269, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000033', '10000000-0000-4000-8000-000000000018', '700 g', 499, 'in_stock', 20),
  ('11000000-0000-4000-8000-000000000034', '10000000-0000-4000-8000-000000000019', '300 g', 229, 'in_stock', 10),
  ('11000000-0000-4000-8000-000000000035', '10000000-0000-4000-8000-000000000019', '600 g', 419, 'in_stock', 20)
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
