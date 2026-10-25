import { describe, expect, it } from "vitest";

import {
  businessEnvSchema,
  parseSiteUrl,
  supabaseAdminEnvSchema,
  supabasePublicEnvSchema,
} from "@/lib/env-schema";

describe("supabase env validation", () => {
  it("rejects missing public Supabase configuration", () => {
    const result = supabasePublicEnvSchema.safeParse({});

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(JSON.stringify(result.error.flatten().fieldErrors)).toContain(
        "NEXT_PUBLIC_SUPABASE_URL",
      );
    }
  });

  it("accepts a complete public Supabase configuration", () => {
    const result = supabasePublicEnvSchema.safeParse({
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
    });

    expect(result.success).toBe(true);
  });

  it("keeps the service role key out of the public schema", () => {
    const parsed = supabasePublicEnvSchema.parse({
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
      SUPABASE_SERVICE_ROLE_KEY: "service-role-key",
    });

    expect(parsed).not.toHaveProperty("SUPABASE_SERVICE_ROLE_KEY");
  });

  it("requires the service role key for the admin schema", () => {
    const result = supabaseAdminEnvSchema.safeParse({
      NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
      NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
    });

    expect(result.success).toBe(false);
  });
});

describe("business env validation", () => {
  it("turns blank optional values into null", () => {
    const parsed = businessEnvSchema.parse({
      WHATSAPP_NUMBER: "  ",
      UPI_ID: "",
      UPI_PAYEE_NAME: "",
    });

    expect(parsed.WHATSAPP_NUMBER).toBeNull();
    expect(parsed.UPI_ID).toBeNull();
    expect(parsed.UPI_PAYEE_NAME).toBeNull();
  });

  it("provides a neutral address fallback", () => {
    const parsed = businessEnvSchema.parse({});

    expect(parsed.BUSINESS_ADDRESS).toBe("Shama, Bageshwar, Uttarakhand");
  });
});

describe("parseSiteUrl", () => {
  it("falls back to localhost during local development", () => {
    expect(parseSiteUrl(undefined)).toBe("http://localhost:3000");
  });

  it("removes a trailing slash", () => {
    expect(parseSiteUrl("https://himalaya.example/")).toBe(
      "https://himalaya.example",
    );
  });

  it("rejects a malformed site URL", () => {
    expect(() => parseSiteUrl("not-a-url")).toThrow();
  });
});
