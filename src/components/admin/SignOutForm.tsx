"use client";

import { Loader2, LogOut } from "lucide-react";
import { useFormStatus } from "react-dom";

import { signOutAdmin } from "@/app/admin/login/actions";
import { cn } from "@/lib/utils";

function SignOutSubmit({ compact }: { compact?: boolean }) {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      aria-label={compact ? "Sign out" : undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl text-[0.72rem] font-semibold transition-colors disabled:opacity-60",
        compact
          ? "h-9 w-9 text-stone-500 hover:bg-forest-900/5 hover:text-forest-950"
          : "w-full px-3 py-2.5 text-ivory-100/60 hover:bg-ivory-50/5 hover:text-ivory-50",
      )}
    >
      {pending ? (
        <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
      ) : (
        <LogOut className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
      )}
      {compact ? null : pending ? "Signing out…" : "Sign out"}
    </button>
  );
}

export function SignOutForm({ compact }: { compact?: boolean }) {
  return (
    <form action={signOutAdmin}>
      <SignOutSubmit compact={compact} />
    </form>
  );
}
