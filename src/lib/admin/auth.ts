import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";

import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export type AdminSession = {
  userId: string;
  email: string | null;
};

/**
 * Returns the signed-in admin, or null when Supabase is unconfigured, nobody is
 * signed in, or the account is missing from public.admins.
 */
export const getAdminSession = cache(
  async (): Promise<AdminSession | null> => {
    if (!isSupabaseConfigured()) {
      return null;
    }

    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      return null;
    }

    const { data: isAdmin, error: allowlistError } = await supabase.rpc(
      "is_admin",
    );

    if (allowlistError || isAdmin !== true) {
      return null;
    }

    return { userId: user.id, email: user.email ?? null };
  },
);

/** Server-side gate for admin pages and mutations. */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getAdminSession();

  if (!session) {
    redirect("/admin/login");
  }

  return session;
}

/** Only allow post-login redirects back into the admin area. */
export function safeAdminNext(value: FormDataEntryValue | null): string {
  if (
    typeof value === "string" &&
    value.startsWith("/admin") &&
    !value.startsWith("/admin/login")
  ) {
    return value;
  }

  return "/admin";
}
