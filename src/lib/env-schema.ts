import { z } from "zod";

const optionalTrimmedString = z
  .string()
  .trim()
  .optional()
  .transform((value) => (value && value.length > 0 ? value : null));

export const supabasePublicEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().trim().min(1),
});

export const supabaseAdminEnvSchema = supabasePublicEnvSchema.extend({
  SUPABASE_SERVICE_ROLE_KEY: z.string().trim().min(1),
});

export const businessEnvSchema = z.object({
  WHATSAPP_NUMBER: optionalTrimmedString,
  BUSINESS_PHONE: optionalTrimmedString,
  UPI_ID: optionalTrimmedString,
  UPI_PAYEE_NAME: optionalTrimmedString,
  FSSAI_NUMBER: optionalTrimmedString,
  BUSINESS_ADDRESS: z
    .string()
    .trim()
    .optional()
    .transform((value) => value || "Shama, Bageshwar, Uttarakhand"),
  GOOGLE_MAPS_URL: z
    .string()
    .trim()
    .optional()
    .transform((value) => {
      if (!value) return null;

      const url = z.url().parse(value);

      if (!url.startsWith("https://")) {
        throw new Error("GOOGLE_MAPS_URL must use https");
      }

      return url;
    }),
});

/**
 * Normalise the public site URL used by metadata and absolute links.
 * Local development falls back to localhost; malformed values fail loudly.
 */
export function parseSiteUrl(value: string | undefined): string {
  const raw = value?.trim();

  if (!raw) {
    return "http://localhost:3000";
  }

  return z.url().parse(raw).replace(/\/+$/, "");
}
