import { z } from "zod";

import { stockStatusValues } from "@/lib/stock";

const optionalText = (max: number) =>
  z.preprocess(
    (value) => {
      if (typeof value !== "string") return null;
      const trimmed = value.trim();
      return trimmed.length > 0 ? trimmed : null;
    },
    z.string().max(max).nullable(),
  );

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, "Give the slug at least two characters.")
  .max(80, "Keep the slug under 80 characters.")
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    "Use lowercase letters, numbers, and single hyphens.",
  );

const rupees = (label: string) =>
  z.preprocess(
    (value) => {
      if (typeof value === "string") {
        const cleaned = value.replace(/[,\s₹]/g, "");
        return cleaned === "" ? Number.NaN : Number(cleaned);
      }
      return value;
    },
    z
      .number({ error: `Enter ${label}.` })
      .int(`Enter ${label} in whole rupees.`)
      .min(1, `Enter ${label}.`)
      .max(1_000_000, "That price is too high."),
  );

const wholeNumber = (
  fallback: number,
  min: number,
  max: number,
  message: string,
) =>
  z.preprocess(
    (value) => {
      if (value === undefined || value === null || value === "") return fallback;
      if (typeof value === "string") return Number(value.replace(/[,\s]/g, ""));
      return value;
    },
    z.number().int(message).min(min, message).max(max, message),
  );

const checkbox = z.preprocess(
  (value) => value === "on" || value === "true" || value === true,
  z.boolean(),
);

const optionalRank = z.preprocess(
  (value) => {
    if (value === undefined || value === null || value === "") return null;
    if (typeof value === "string") return Number(value.replace(/[,\s]/g, ""));
    return value;
  },
  z
    .number()
    .int("Use a whole number for the rank.")
    .min(1, "Rank 1 is the front of the shelf.")
    .max(999, "Keep the rank under 1,000.")
    .nullable(),
);

const imagesSchema = z.string().transform((value, ctx) => {
  const urls = value
    .split(/[\n,]+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (urls.length > 6) {
    ctx.addIssue({
      code: "custom",
      message: "Keep up to six image URLs for one provision.",
    });
    return z.NEVER;
  }

  for (const url of urls) {
    const local = url.startsWith("/") && !url.startsWith("//") && !/\s/.test(url);

    if (local) {
      continue;
    }

    let parsed: URL | null = null;

    try {
      parsed = new URL(url);
    } catch {
      parsed = null;
    }

    if (
      !parsed ||
      parsed.protocol !== "https:" ||
      !parsed.hostname.endsWith(".supabase.co") ||
      !parsed.pathname.startsWith("/storage/v1/object/public/")
    ) {
      ctx.addIssue({
        code: "custom",
        message: `“${url}” must be a /path on this site or a public Supabase Storage URL.`,
      });
      return z.NEVER;
    }
  }

  return urls;
});

export const variantSchema = z.object({
  id: z.uuid().optional(),
  label: z
    .string()
    .trim()
    .min(1, "Give each size or pack a label.")
    .max(80, "Keep the label under 80 characters."),
  priceInr: rupees("a price"),
  stockStatus: z.enum(stockStatusValues, {
    error: "Choose a stock state.",
  }),
});

export const productSchema = z.object({
  id: z.uuid().optional(),
  name: z
    .string()
    .trim()
    .min(2, "Give the provision a name.")
    .max(120, "Keep the name under 120 characters."),
  nameHi: optionalText(120),
  slug: slugSchema,
  categoryId: z.uuid("Choose a shelf for this provision."),
  description: z
    .string()
    .trim()
    .min(10, "Write a short description for the shop card.")
    .max(2000, "Keep the description under 2,000 characters."),
  images: imagesSchema,
  origin: optionalText(120),
  shelfLife: optionalText(120),
  storageTips: optionalText(500),
  seasonNote: optionalText(240),
  isActive: checkbox,
  isSeasonal: checkbox,
  bestSellerRank: optionalRank,
  trendingRank: optionalRank,
  sortOrder: wholeNumber(0, -9999, 9999, "Use a whole number for the order."),
  variants: z
    .array(variantSchema)
    .min(1, "Add at least one size or pack.")
    .max(20, "Keep it to twenty variants at most.")
    .superRefine((variants, ctx) => {
      const seen = new Set<string>();

      variants.forEach((variant, index) => {
        const key = variant.label.toLowerCase();

        if (seen.has(key)) {
          ctx.addIssue({
            code: "custom",
            path: [index, "label"],
            message: "Two variants cannot share a label.",
          });
        }

        seen.add(key);
      });
    }),
});

export const categorySchema = z.object({
  id: z.uuid().optional(),
  name: z
    .string()
    .trim()
    .min(2, "Give the shelf a name.")
    .max(80, "Keep the name under 80 characters."),
  nameHi: optionalText(80),
  slug: slugSchema,
  blurb: optionalText(240),
  sortOrder: wholeNumber(
    0,
    -9999,
    9999,
    "Use a whole number for the shelf order.",
  ),
});

export type ProductInput = z.infer<typeof productSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
