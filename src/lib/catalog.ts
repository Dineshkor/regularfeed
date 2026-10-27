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

export type StockStatus = "in_stock" | "low" | "out_of_stock";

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
  variants: CatalogVariant[];
};

export const catalogCategories: CatalogCategory[] = [
  {
    id: "11111111-1111-4111-8111-111111111111",
    slug: "hill-honey",
    name: "Hill Honey",
    nameHi: "पहाड़ी शहद",
    blurb: "Small-batch honey from the forest ridges around Bageshwar.",
  },
  {
    id: "22222222-2222-4222-8222-222222222222",
    slug: "millets-pulses",
    name: "Millets & Pulses",
    nameHi: "मिलेट्स और दालें",
    blurb: "Mandua, millets, and hill rajma from Kumaon field rows.",
  },
  {
    id: "33333333-3333-4333-8333-333333333333",
    slug: "spices-masalas",
    name: "Spices & Masalas",
    nameHi: "मसाले",
    blurb: "Timur and hill spices, sun-dried and ground in small lots.",
  },
  {
    id: "44444444-4444-4444-8444-444444444444",
    slug: "teas-beverages",
    name: "Teas & Beverages",
    nameHi: "चाय और पेय",
    blurb: "Mountain tea blends and seasonal buransh squash.",
  },
];

export const catalogProducts: CatalogProduct[] = [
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
    id: "10000000-0000-4000-8000-000000000002",
    slug: "himalayan-millet-mix",
    name: "Himalayan Millet Mix",
    nameHi: "हिमालयी मिलेट मिक्स",
    tagline: "Ready to cook — porridge, rotis, or a simple khichdi.",
    categorySlug: "millets-pulses",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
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
    categorySlug: "millets-pulses",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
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
    id: "10000000-0000-4000-8000-000000000004",
    slug: "pahadi-rajma",
    name: "Pahadi Rajma",
    nameHi: "पहाड़ी राजमा",
    tagline: "Plump red beans grown in hill fields. Slow-cook them.",
    categorySlug: "millets-pulses",
    origin: "Bageshwar, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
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
    id: "10000000-0000-4000-8000-000000000005",
    slug: "timur-pepper",
    name: "Timur Pepper",
    nameHi: "तिमूर",
    tagline: "Citrus-forward Sichuan pepper, sun-dried. Use sparingly.",
    categorySlug: "spices-masalas",
    origin: "Kumaon, Uttarakhand",
    isSeasonal: false,
    seasonNote: null,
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
    id: "10000000-0000-4000-8000-000000000006",
    slug: "buransh-squash",
    name: "Buransh Squash",
    nameHi: "बुरांश शरबत",
    tagline: "Tangy rhododendron squash. Dilute with chilled water.",
    categorySlug: "teas-beverages",
    origin: "Bageshwar, Uttarakhand",
    isSeasonal: true,
    seasonNote: "Made while the rhododendron season lasts.",
    variants: [
      {
        id: "11000000-0000-4000-8000-000000000011",
        label: "500 ml",
        priceInr: 249,
        stockStatus: "low",
      },
      {
        id: "11000000-0000-4000-8000-000000000012",
        label: "750 ml",
        priceInr: 349,
        stockStatus: "out_of_stock",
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

/** Slugs featured on the home page, in display order. */
export const featuredProductSlugs = [
  "wild-forest-honey",
  "pahadi-rajma",
  "timur-pepper",
  "buransh-squash",
] as const;

/** Restaurant menu highlights shown in the home page teaser. Mirrors seed.sql. */
export const menuHighlights = [
  { name: "Aloo Paratha", note: "With curd and pickle", priceInr: 90, isVeg: true },
  { name: "Pahadi Thali", note: "Rajma, sabzi, rice, roti", priceInr: 220, isVeg: true },
  { name: "Chicken Steam Momos", note: "Minced chicken and herbs", priceInr: 140, isVeg: false },
  { name: "Masala Chai", note: "Ginger and cardamom", priceInr: 30, isVeg: true },
] as const;

/** English + Hindi word pairs for the home page marquee. */
export const marqueeWords = [
  { en: "Hill honey", hi: "शहद" },
  { en: "Mandua flour", hi: "मंडुआ" },
  { en: "Timur pepper", hi: "तिमूर" },
  { en: "Pahadi rajma", hi: "राजमा" },
  { en: "Buransh squash", hi: "बुरांश" },
  { en: "Masala chai", hi: "चाय" },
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
  const inStock = product.variants.find(
    (variant) => variant.stockStatus !== "out_of_stock",
  );
  return inStock ?? product.variants[0];
}

export function filterCatalog(
  products: CatalogProduct[],
  categorySlug: string,
): CatalogProduct[] {
  return categorySlug === "all"
    ? products
    : products.filter((product) => product.categorySlug === categorySlug);
}

export function stockLabel(status: StockStatus): string {
  switch (status) {
    case "in_stock":
      return "In stock";
    case "low":
      return "Low stock";
    case "out_of_stock":
      return "Sold out";
  }
}
