import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Wordmark } from "@/components/brand/Wordmark";

import { AdminNav } from "./AdminNav";
import { SignOutForm } from "./SignOutForm";

export function AdminShell({
  email,
  children,
}: {
  email: string | null;
  children: ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-ivory-100 text-forest-950 lg:grid lg:grid-cols-[16.5rem_1fr]">
      <aside className="sticky top-0 hidden h-dvh flex-col border-r border-ivory-50/10 bg-forest-950 px-5 py-6 lg:flex">
        <Wordmark tone="light" size="md" />
        <p className="mt-4 flex items-center gap-2 border-t border-ivory-50/10 pt-4 text-[0.58rem] font-bold uppercase tracking-[0.2em] text-ivory-100/40">
          <ShieldCheck className="h-3.5 w-3.5 text-saffron-300" strokeWidth={1.7} aria-hidden="true" />
          Shop ledger
        </p>

        <div className="mt-6">
          <AdminNav />
        </div>

        <div className="mt-auto space-y-4 border-t border-ivory-50/10 pt-5">
          <Link
            href="/"
            className="group inline-flex items-center gap-2 px-3 text-[0.68rem] font-bold uppercase tracking-[0.14em] text-ivory-100/50 transition-colors hover:text-saffron-300"
          >
            View the shop
            <ArrowUpRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>

          <div className="rounded-xl border border-ivory-50/10 bg-ivory-50/5 px-3 py-2.5">
            <p className="text-[0.55rem] font-bold uppercase tracking-[0.16em] text-ivory-100/35">
              Signed in as
            </p>
            <p className="mt-1 truncate text-[0.75rem] font-semibold text-ivory-100/80">
              {email ?? "Shop admin"}
            </p>
          </div>

          <SignOutForm />
        </div>
      </aside>

      <div className="min-w-0">
        <header className="sticky top-0 z-40 border-b border-forest-900/10 bg-ivory-50/90 backdrop-blur-md lg:hidden">
          <div className="flex h-14 items-center justify-between gap-3 px-4">
            <Wordmark size="sm" />
            <div className="flex items-center gap-1">
              <span className="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-stone-500">
                Ledger
              </span>
              <SignOutForm compact />
            </div>
          </div>
          <div className="px-4 pb-2.5">
            <AdminNav tone="topbar" />
          </div>
        </header>

        <main
          id="main-content"
          className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-10 lg:py-12"
        >
          {children}
        </main>
      </div>
    </div>
  );
}

export function AdminShellFallback() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-ivory-100 px-6">
      <div aria-busy="true" aria-live="polite" className="max-w-sm text-center">
        <p className="eyebrow text-terracotta-700">Shop ledger</p>
        <p className="mt-4 font-serif text-3xl leading-tight tracking-[-0.04em] text-forest-950">
          Opening the ledger…
        </p>
        <div className="mx-auto mt-8 h-1.5 w-24 overflow-hidden rounded-full bg-forest-900/10">
          <span className="block h-full w-1/2 animate-pulse rounded-full bg-terracotta-500/60" />
        </div>
      </div>
    </div>
  );
}
