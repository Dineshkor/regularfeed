import type { CookieOptions } from "@supabase/ssr";

/**
 * Admin sessions are only read on the server (server actions, RSC, proxy), so
 * the auth cookies can stay out of reach of JavaScript. `Secure` is enabled
 * once the site is served from an https origin.
 */
export function authCookieOptions(): CookieOptions {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const isHttpsSite = siteUrl ? siteUrl.startsWith("https://") : true;

  return {
    path: "/",
    sameSite: "lax",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production" && isHttpsSite,
  };
}
