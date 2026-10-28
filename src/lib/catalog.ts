/**
 * Local catalog stand-in.
 *
 * This mirrors supabase/seed.sql (same product/variant ids, same prices) so the
 * home page can render a full catalog experience before the Supabase connection
 * is wired in Phase 3. Cart actions store the real variant ids, so checkout in
 * Phase 4 will validate them against the database unchanged.
 *
 * Phase 3 replaces the data source with Supabase queries; keep these types as
 * the shape the queries must return.
 */

import { isPurchasable, type StockStatus } from "./stock";

export { isPurchasable, stockLabel } from "./stock";
export type { StockStatus } from "./stock";

export type CatalogVariant = {
  id: string;
  label: string;
  priceInr: number;
  stockStatus: StockStatus;
};

export type CatalogCategory = {
  id: string;
  slug: string;
  name: string;
  nameHi: string;
  blurb: string;
};

export type CatalogProduct = {
  id: string;
  slug: string;
  name: string;
  nameHi: string;
  tagline: string;
  categorySlug: string;
  origin: string;
  isSeasonal: boolean;
  seasonNote: string | null;
  image?: string;
  bestSellerRank?: number | null;
  trendingRank?: number | null;
  sortOrder?: number;
  variants: CatalogVariant[];
};

export type Catalog = {
  categories: CatalogCategory[];
  products: CatalogProduct[];
};

export const catalogCategories: CatalogCategory[] = [
  {
    id: "66666666-6666-4666-8666-666666666661",
    slug: "dals-pulses",
    name: "Dals & Pulses",
    nameHi: "दालें",
    blurb: "Gahat, bhatt, and rajma from hill field rows.",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    slug: "millets-grains",
    name: "Millets & Grains",
    nameHi: "मिलेट्स और अनाज",
    blurb: "Mandua, jhangora, and grains ground close to home.",
  },
  {
    id: "66666666-6666-4666-8666-666666666662",
    slug: "ghee-dairy",
    name: "Ghee",
    nameHi: "घी",
    blurb: "Slow-simmered hill ghee, poured warm into glass jars.",
  },
  {
    id: "66666666-6666-4666-8666-666666666663",
    slug: "pickles-preserves",
    name: "Pickles",
    nameHi: "अचार",
    blurb: "Galgal, lingdi, and jars cured in hill sun and mustard oil.",
  },
  {
    id: "66666666-6666-4666-8666-666666666664",
    slug: "chutneys-condiments",
    name: "Chutneys",
    nameHi: "चटनी",
    blurb: "Bhangjeera, timur, and small-batch condiments for the plate.",
  },
  {
    id: "11111111-1111-4111-8111-111111111111",
    slug: "hill-honey",
    name: "Hill Honey",
    nameHi: "पहाड़ी शहद",
    blurb: "Forest and rhododendron honey, bottled raw.",
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    slug: "spices-masalas",
    name: "Spices & Masalas",
    nameHi: "मसाले",
    blurb: "Timur and jakhiya, dried and stored in small lots.",
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    slug: "teas-beverages",
    name: "Teas & Beverages",
    nameHi: "चाय और पेय",
    blurb: "Mountain tea and buransh squash, made in season.",
  },
];

const catalogProductsSeed: CatalogProduct[] = [
  {
    id: "10000000-0000-4000-8000-000000000008",
    slug: "gahat-dal",
    name: "Gahat Dal",
    nameHi: "गहत की दाल",
    tagline: "Horse gram for a slow, warming dal.",
    categorySlug: "dals-pulses",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/gahat-dal.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000015",
        label: "500 g",
        priceInr: 189,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000016",
        label: "1 kg",
        priceInr: 349,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000009",
    slug: "bhatt-dal",
    name: "Bhatt Dal",
    nameHi: "भट्ट की दाल",
    tagline: "Black soybean, cooked dark and slow like a hill dal.",
    categorySlug: "dals-pulses",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/bhatt-dal.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000017",
        label: "500 g",
        priceInr: 199,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000018",
        label: "1 kg",
        priceInr: 369,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000004",
    slug: "pahadi-rajma",
    name: "Pahadi Rajma",
    nameHi: "पहाड़ी राजमा",
    tagline: "Plump red beans grown in hill fields. Slow-cook them.",
    categorySlug: "dals-pulses",
    origin: "Bageshwar, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/pahadi-rajma.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000007",
        label: "500 g",
        priceInr: 199,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000008",
        label: "1 kg",
        priceInr: 349,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000002",
    slug: "himalayan-millet-mix",
    name: "Himalayan Millet Mix",
    nameHi: "हिमालयी मिलेट मिक्स",
    tagline: "Ready to cook — porridge, rotis, or a simple khichdi.",
    categorySlug: "millets-grains",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/himalayan-millet-mix.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000003",
        label: "500 g",
        priceInr: 249,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000004",
        label: "1 kg",
        priceInr: 449,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000003",
    slug: "mandua-flour",
    name: "Mandua Flour",
    nameHi: "मंडुआ आटा",
    tagline: "Stone-ground finger millet for hearty rotis.",
    categorySlug: "millets-grains",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/mandua-flour.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000005",
        label: "500 g",
        priceInr: 149,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000006",
        label: "1 kg",
        priceInr: 279,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000010",
    slug: "jhangora",
    name: "Jhangora",
    nameHi: "झंगोरा",
    tagline: "Barnyard millet for kheer, rotis, and soft bakes.",
    categorySlug: "millets-grains",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/jhangora.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000019",
        label: "500 g",
        priceInr: 169,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000020",
        label: "1 kg",
        priceInr: 319,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000011",
    slug: "pahadi-ghee",
    name: "Pahadi Ghee",
    nameHi: "पहाड़ी घी",
    tagline: "Cultured hill ghee, simmered low and poured warm.",
    categorySlug: "ghee-dairy",
    origin: "Bageshwar hills, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/pahadi-ghee.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000021",
        label: "250 ml",
        priceInr: 499,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000022",
        label: "500 ml",
        priceInr: 949,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000012",
    slug: "galgal-pickle",
    name: "Galgal Pickle",
    nameHi: "गलगल का अचार",
    tagline: "Hill lemon and chilli, cured in mustard oil and sun.",
    categorySlug: "pickles-preserves",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/galgal-pickle.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000023",
        label: "400 g",
        priceInr: 249,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000024",
        label: "800 g",
        priceInr: 449,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000013",
    slug: "lingdi-pickle",
    name: "Lingdi Pickle",
    nameHi: "लिंगड़ी का अचार",
    tagline: "Fiddlehead fern pickle, put up while the monsoon lasts.",
    categorySlug: "pickles-preserves",
    origin: "Bageshwar, Uttarakhand",
    isSeasonal: true,
    seasonNote: "Made in the monsoon, while the fern is still curled. Small lots only.",
    image: "/products/lingdi-pickle.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000025",
        label: "400 g",
        priceInr: 299,
        stockStatus: "low",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000018",
    slug: "kiwi-pickle",
    name: "Kiwi Pickle",
    nameHi: "कीवी का अचार",
    tagline: "Tangy Shama kiwis cured in cold-pressed mustard oil and hill spices.",
    categorySlug: "pickles-preserves",
    origin: "Shama, Bageshwar, Uttarakhand",
    isSeasonal: true,
    seasonNote: "Put up during the late autumn kiwi harvest in Shama orchards.",
    image: "/products/kiwi-pickle.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000032",
        label: "350 g",
        priceInr: 269,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000033",
        label: "700 g",
        priceInr: 499,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000019",
    slug: "pahadi-mirch-pickle",
    name: "Pahadi Mirch Pickle",
    nameHi: "पहाड़ी मिर्च का अचार",
    tagline: "Whole mountain chillies steeped in mustard oil, roasted seeds, and hill lemon.",
    categorySlug: "pickles-preserves",
    origin: "Bageshwar hills, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/pahadi-mirch-pickle.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000034",
        label: "300 g",
        priceInr: 229,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000035",
        label: "600 g",
        priceInr: 419,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000014",
    slug: "bhangjeera-chutney",
    name: "Bhangjeera Chutney",
    nameHi: "भंगजीरा चटनी",
    tagline: "Hemp seed chutney, nutty and a little smoky.",
    categorySlug: "chutneys-condiments",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/bhangjeera-chutney.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000026",
        label: "200 g",
        priceInr: 199,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000015",
    slug: "timur-chutney",
    name: "Timur Chutney",
    nameHi: "तिमूर की चटनी",
    tagline: "Timur and tomato, sharp with mountain citrus.",
    categorySlug: "chutneys-condiments",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/timur-chutney-jar.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000027",
        label: "200 g",
        priceInr: 219,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000001",
    slug: "wild-forest-honey",
    name: "Wild Forest Honey",
    nameHi: "जंगली पहाड़ी शहद",
    tagline: "Deep floral aroma, bottled without blending.",
    categorySlug: "hill-honey",
    origin: "Bageshwar hills, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/wild-forest-honey.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000001",
        label: "250 g",
        priceInr: 399,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000002",
        label: "500 g",
        priceInr: 699,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000016",
    slug: "buransh-honey",
    name: "Buransh Honey",
    nameHi: "बुरांश शहद",
    tagline: "Light spring honey from rhododendron country.",
    categorySlug: "hill-honey",
    origin: "Bageshwar hills, Uttarakhand",
    isSeasonal: true,
    seasonNote: "Bottled after the rhododendron bloom. A small spring batch.",
    image: "/products/buransh-honey.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000028",
        label: "250 g",
        priceInr: 449,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000029",
        label: "500 g",
        priceInr: 799,
        stockStatus: "low",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000005",
    slug: "timur-pepper",
    name: "Timur Pepper",
    nameHi: "तिमूर",
    tagline: "Citrus-forward Sichuan pepper, sun-dried. Use sparingly.",
    categorySlug: "spices-masalas",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/timur-pepper.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000009",
        label: "50 g",
        priceInr: 149,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000010",
        label: "100 g",
        priceInr: 249,
        stockStatus: "low",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000017",
    slug: "jakhiya",
    name: "Jakhiya",
    nameHi: "जखिया",
    tagline: "Wild mustard seeds that crackle in hot ghee.",
    categorySlug: "spices-masalas",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/jakhiya.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000030",
        label: "50 g",
        priceInr: 129,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000031",
        label: "100 g",
        priceInr: 229,
        stockStatus: "in_stock",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000006",
    slug: "buransh-squash",
    name: "Buransh Squash",
    nameHi: "बुरांश शरबत",
    tagline: "Tangy rhododendron squash. Dilute with chilled water.",
    categorySlug: "teas-beverages",
    origin: "Bageshwar, Uttarakhand",
    isSeasonal: true,
    seasonNote: "Made while the rhododendron season lasts.",
    image: "/products/buransh-squash.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000011",
        label: "500 ml",
        priceInr: 249,
        stockStatus: "coming_soon",
      },
      {
        id: "11000000-0000-4000-8000-000000000012",
        label: "750 ml",
        priceInr: 349,
        stockStatus: "coming_soon",
      },
    ],
  },
  {
    id: "10000000-0000-4000-8000-000000000007",
    slug: "herbal-mountain-tea",
    name: "Herbal Mountain Tea",
    nameHi: "हर्बल पहाड़ी चाय",
    tagline: "A loose-leaf hill blend with local herbs. Brew lightly.",
    categorySlug: "teas-beverages",
    origin: "Bageshwar, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
    image: "/products/herbal-mountain-tea.jpg",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000013",
        label: "100 g",
        priceInr: 199,
        stockStatus: "in_stock",
      },
      {
        id: "11000000-0000-4000-8000-000000000014",
        label: "250 g",
        priceInr: 399,
        stockStatus: "in_stock",
      },
    ],
  },
];

const bestSellerRanks: Record<string, number> = {
  "wild-forest-honey": 1,
  "pahadi-ghee": 2,
  "galgal-pickle": 3,
  "gahat-dal": 4,
};

const trendingRanks: Record<string, number> = {
  "gahat-dal": 1,
  "pahadi-ghee": 2,
  "buransh-honey": 3,
  "galgal-pickle": 4,
  "timur-chutney": 5,
  "buransh-squash": 6,
};

/**
 * Local stand-in catalog. The admin writes to Supabase; these products keep
 * the storefront renderable before the database is connected.
 */
export const catalogProducts: CatalogProduct[] = catalogProductsSeed.map(
  (product) => ({
    ...product,
    bestSellerRank: bestSellerRanks[product.slug] ?? null,
    trendingRank: trendingRanks[product.slug] ?? null,
    sortOrder: bestSellerRanks[product.slug]
      ? bestSellerRanks[product.slug] * 10
      : 0,
  }),
);

/** Restaurant menu highlights shown in the home page teaser. Mirrors seed.sql. */
export const menuHighlights = [
  { name: "Aloo Paratha", note: "With curd and pickle", priceInr: 90, isVeg: true },
  { name: "Pahadi Thali", note: "Rajma, sabzi, rice, roti", priceInr: 220, isVeg: true },
  { name: "Chicken Steam Momos", note: "Minced chicken and herbs", priceInr: 140, isVeg: false },
  { name: "Masala Chai", note: "Ginger and cardamom", priceInr: 30, isVeg: true },
] as const;

/** English + Hindi word pairs for the home page marquee. */
export const marqueeWords = [
  { en: "Wild forest honey", hi: "शहद" },
  { en: "Pahadi ghee", hi: "घी" },
  { en: "Gahat dal", hi: "गहत" },
  { en: "Mandua flour", hi: "मंडुआ" },
  { en: "Galgal pickle", hi: "अचार" },
  { en: "Bhangjeera chutney", hi: "चटनी" },
  { en: "Timur pepper", hi: "तिमूर" },
  { en: "Buransh squash", hi: "बुरांश" },
] as const;

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

export function formatInr(amountInr: number): string {
  return inrFormatter.format(amountInr);
}

/** The first purchasable variant, for quick-add surfaces. */
export function defaultVariant(product: CatalogProduct): CatalogVariant {
  const inStock = product.variants.find((variant) =>
    isPurchasable(variant.stockStatus),
  );
  return inStock ?? product.variants[0];
}

export function filterCatalog(
  products: CatalogProduct[],
  categorySlug: string,
): CatalogProduct[] {
  if (categorySlug === "all") return products;
  if (categorySlug === "hot") return hotList(products, products.length);
  return products.filter((product) => product.categorySlug === categorySlug);
}

/** Home page hot list, ordered by the rank the counter sets in the admin. */
export function hotList(
  products: CatalogProduct[],
  limit = 6,
): CatalogProduct[] {
  return products
    .filter(
      (product): product is CatalogProduct & { trendingRank: number } =>
        typeof product.trendingRank === "number",
    )
    .sort((left, right) => left.trendingRank - right.trendingRank)
    .slice(0, limit);
}

/** Home page board, ordered by the rank set in the admin. */
export function bestSellers(
  products: CatalogProduct[],
  limit = 4,
): CatalogProduct[] {
  return products
    .filter(
      (product): product is CatalogProduct & { bestSellerRank: number } =>
        typeof product.bestSellerRank === "number",
    )
    .sort((left, right) => left.bestSellerRank - right.bestSellerRank)
    .slice(0, limit);
}

/** Seasonal shelf, ordered by the counter's sort order. */
export function seasonalShelf(
  products: CatalogProduct[],
  limit = 3,
): CatalogProduct[] {
  return products
    .filter((product) => product.isSeasonal)
    .sort(
      (left, right) =>
        (left.sortOrder ?? 0) - (right.sortOrder ?? 0) ||
        left.name.localeCompare(right.name),
    )
    .slice(0, limit);
}
