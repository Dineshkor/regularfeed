import "server-only";

import { createClient } from "@supabase/supabase-js";

import { getSupabaseAdminEnv } from "@/lib/env";

import type { Database } from "./database.types";

let adminClient: ReturnType<typeof createClient<Database>> | null = null;

/**
 * Service-role client. RLS is bypassed, so this must only be used in trusted
 * server code (order creation, protected admin mutations, server-side settings
 * reads). Never import this from a Client Component.
 */
export function createAdminSupabaseClient() {
  if (adminClient) {
    return adminClient;
  }

  const { NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } =
    getSupabaseAdminEnv();

  adminClient = createClient<Database>(
    NEXT_PUBLIC_SUPABASE_URL,
    SUPABASE_SERVICE_ROLE_KEY,
    {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
        detectSessionInUrl: false,
      },
    },
  );

  return adminClient;
}
