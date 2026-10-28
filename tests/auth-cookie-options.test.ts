import { afterEach, describe, expect, it, vi } from "vitest";

import { authCookieOptions } from "@/lib/supabase/cookie-options";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("admin auth cookie options", () => {
  it("keeps the session cookie away from client scripts", () => {
    const options = authCookieOptions();

    expect(options.httpOnly).toBe(true);
    expect(options.sameSite).toBe("lax");
    expect(options.path).toBe("/");
    expect(options.secure).toBe(false);
  });

  it("marks the cookie Secure when production is served over https", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://himalayaproducts.example");

    expect(authCookieOptions().secure).toBe(true);
  });

  it("does not set Secure for a local http production preview", () => {
    vi.stubEnv("NODE_ENV", "production");
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "http://localhost:3000");

    expect(authCookieOptions().secure).toBe(false);
  });
});
