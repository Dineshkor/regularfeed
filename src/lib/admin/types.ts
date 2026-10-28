import type { Database } from "@/lib/supabase/database.types";

export type StockStatus = Database["public"]["Enums"]["stock_status"];
export type CategoryRow = Database["public"]["Tables"]["categories"]["Row"];
export type ProductRow = Database["public"]["Tables"]["products"]["Row"];
export type VariantRow = Database["public"]["Tables"]["product_variants"]["Row"];

export type AdminProduct = ProductRow & {
  categoryName: string | null;
  categorySlug: string | null;
  variants: VariantRow[];
};

export type AdminCatalog = {
  categories: CategoryRow[];
  products: AdminProduct[];
};

export type AdminActionField =
  | "name"
  | "nameHi"
  | "slug"
  | "categoryId"
  | "description"
  | "images"
  | "bestSellerRank"
  | "trendingRank"
  | "sortOrder"
  | "seasonNote"
  | "shelfLife"
  | "storageTips"
  | "origin"
  | "variants"
  | "blurb";

export type AdminActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Partial<Record<AdminActionField, string>>;
};

export type QuickActionResult = {
  ok: boolean;
  message?: string;
};

export type ProductFormVariant = {
  key: string;
  id?: string;
  label: string;
  priceInr: string;
  stockStatus: StockStatus;
};

export type ProductFormValues = {
  id?: string;
  name: string;
  nameHi: string;
  slug: string;
  categoryId: string;
  description: string;
  images: string;
  origin: string;
  shelfLife: string;
  storageTips: string;
  seasonNote: string;
  isActive: boolean;
  isSeasonal: boolean;
  bestSellerRank: string;
  trendingRank: string;
  sortOrder: string;
  variants: ProductFormVariant[];
};
