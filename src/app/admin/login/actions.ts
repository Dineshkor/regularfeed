"use server";

import { redirect } from "next/navigation";

import { safeAdminNext } from "@/lib/admin/auth";
import { loginSchema, type LoginState } from "@/lib/admin/login";
import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const notConnectedMessage =
  "Supabase is not connected yet. Follow the setup steps on this page, then restart the dev server.";

const failedMessage =
  "Sign-in failed just now. Check the connection and try again.";

export async function signInAdmin(
  _previousState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isSupabaseConfigured()) {
    return { status: "error", message: notConnectedMessage };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    const errors = parsed.error.flatten().fieldErrors;

    return {
      status: "error",
      fieldErrors: {
        email: errors.email?.[0],
        password: errors.password?.[0],
      },
    };
  }

  const supabase = await createServerSupabaseClient();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    if (error.message.toLowerCase().includes("invalid login credentials")) {
      return {
        status: "error",
        message:
          "That email and password did not match. Check the credentials saved in Supabase Auth.",
      };
    }

    console.error("Admin sign-in failed", error);

    return { status: "error", message: failedMessage };
  }

  const { data: isAdmin, error: allowlistError } = await supabase.rpc(
    "is_admin",
  );

  if (allowlistError) {
    console.error("Admin allowlist check failed", allowlistError);
    await supabase.auth.signOut();

    return { status: "error", message: failedMessage };
  }

  if (isAdmin !== true) {
    await supabase.auth.signOut();

    return {
      status: "error",
      message:
        "That account signed in but is not on the shop's admin list. Add its user id to public.admins.",
    };
  }

  redirect(safeAdminNext(formData.get("next")));
}

export async function signOutAdmin() {
  const supabase = await createServerSupabaseClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
