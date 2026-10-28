import "server-only";

import type { ZodError } from "zod";

import {
  businessEnvSchema,
  parseSiteUrl,
  supabaseAdminEnvSchema,
  supabasePublicEnvSchema,
} from "./env-schema";

function describeIssues(error: ZodError): string {
  return error.issues
    .map((issue) => `${issue.path.join(".") || "env"}: ${issue.message}`)
    .join("; ");
}

/** True when the storefront can reach a Supabase project. */
export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim(),
  );
}

/**
 * Public Supabase configuration. Safe to use in server components.
 * Never include the service role key here.
 */
export function getSupabasePublicEnv() {
  const result = supabasePublicEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });

  if (!result.success) {
    throw new Error(
      `Supabase is not configured. ${describeIssues(result.error)}. Add the missing values to .env.local.`,
    );
  }

  return result.data;
}

/**
 * Server-only Supabase configuration. This must only be called from route
 * handlers, server actions, or other server-only modules.
 */
export function getSupabaseAdminEnv() {
  const result = supabaseAdminEnvSchema.safeParse({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    SUPABASE_SERVICE_ROLE_KEY: process.env.SUPABASE_SERVICE_ROLE_KEY,
  });

  if (!result.success) {
    throw new Error(
      `Supabase admin access is not configured. ${describeIssues(result.error)}. Add the missing values to .env.local.`,
    );
  }

  return result.data;
}

/**
 * Business contact and payment details. Blank values are normalised to null so
 * the UI can hide actions that are not configured yet.
 */
export function getBusinessEnv() {
  return businessEnvSchema.parse({
    WHATSAPP_NUMBER: process.env.WHATSAPP_NUMBER,
    BUSINESS_PHONE: process.env.BUSINESS_PHONE,
    UPI_ID: process.env.UPI_ID,
    UPI_PAYEE_NAME: process.env.UPI_PAYEE_NAME,
    FSSAI_NUMBER: process.env.FSSAI_NUMBER,
    BUSINESS_ADDRESS: process.env.BUSINESS_ADDRESS,
    GOOGLE_MAPS_URL: process.env.GOOGLE_MAPS_URL,
  });
}

export function getSiteUrl(): string {
  return parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
}
