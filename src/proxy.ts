import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import { authCookieOptions } from "@/lib/supabase/cookie-options";

const loginPath = "/admin/login";

const noStore = "private, no-store, max-age=0, must-revalidate";

export async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    // Nothing to authenticate against yet; the login page explains setup.
    const setupResponse = NextResponse.next();
    setupResponse.headers.set("Cache-Control", noStore);
    return setupResponse;
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, anonKey, {
    cookieOptions: authCookieOptions(),
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet, headers) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          response.cookies.set(name, value, options);
        });
        Object.entries(headers).forEach(([name, value]) => {
          response.headers.set(name, value);
        });
      },
    },
  });

  // getUser() revalidates the session with Supabase Auth, unlike getSession().
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { pathname } = request.nextUrl;

  if (!user && pathname !== loginPath) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = loginPath;
    redirectUrl.search = "";
    if (pathname !== "/admin") {
      redirectUrl.searchParams.set("next", pathname);
    }
    const redirectResponse = NextResponse.redirect(redirectUrl);
    redirectResponse.headers.set("Cache-Control", noStore);
    return redirectResponse;
  }

  // Auth responses must never be cached by a CDN or shared proxy.
  response.headers.set("Cache-Control", noStore);

  return response;
}

export const config = {
  matcher: ["/admin/:path*"],
};
