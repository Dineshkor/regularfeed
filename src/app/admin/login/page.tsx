import { ArrowLeft, ArrowUpRight, Database, KeyRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";

import { MountainMark } from "@/components/brand/MountainMark";
import { Wordmark } from "@/components/brand/Wordmark";
import { getAdminSession } from "@/lib/admin/auth";
import { isSupabaseConfigured } from "@/lib/env";

import { LoginForm } from "./LoginForm";

export const metadata: Metadata = {
  title: "Sign in",
};

const setupSteps = [
  {
    title: "Create the Supabase project",
    body: "Add the project URL and anon key to .env.local:",
    code: "NEXT_PUBLIC_SUPABASE_URL=…\nNEXT_PUBLIC_SUPABASE_ANON_KEY=…",
  },
  {
    title: "Run the schema",
    body: "In the Supabase SQL editor, run 0001_schema.sql through 0004_admin_catalog.sql, then seed.sql.",
    code: "supabase/migrations/0001_schema.sql\nsupabase/migrations/0004_admin_catalog.sql\nsupabase/seed.sql",
  },
  {
    title: "Create your login",
    body: "In Authentication → Users, add an email and password for the shop.",
    code: "Supabase → Authentication → Users → Add user",
  },
  {
    title: "Allowlist the account",
    body: "Copy the new user's id into the admin table. Only this list can open the ledger.",
    code: "insert into public.admins (user_id)\nvalues ('<auth user uuid>')\non conflict (user_id) do nothing;",
  },
] as const;

function SetupPanel() {
  return (
    <div>
      <p className="eyebrow flex items-center gap-3 text-terracotta-700">
        <span className="h-px w-9 bg-terracotta-500/60" />
        Admin setup
      </p>
      <h2 className="mt-5 font-serif text-4xl leading-[0.98] tracking-[-0.045em] text-forest-950 sm:text-5xl">
        Connect the shop{" "}
        <span className="italic text-terracotta-600">before signing in.</span>
      </h2>
      <p className="mt-5 max-w-lg text-[0.9rem] leading-7 text-stone-600">
        The ledger is powered by Supabase, and this copy of the site has no
        project keys yet. Nothing here is pre-filled with passwords or made-up
        credentials.
      </p>

      <ol className="mt-8 space-y-4">
        {setupSteps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-2xl border border-forest-900/12 bg-ivory-50 p-5"
          >
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-2xl leading-none text-terracotta-600">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="font-serif text-xl leading-none tracking-[-0.03em] text-forest-950">
                {step.title}
              </h3>
            </div>
            <p className="mt-3 text-[0.8rem] leading-6 text-stone-600">
              {step.body}
            </p>
            <pre className="mt-3 overflow-x-auto rounded-lg bg-forest-950 px-4 py-3 text-[0.7rem] leading-5 text-ivory-100/85">
              <code>{step.code}</code>
            </pre>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex items-start gap-3 rounded-2xl border border-saffron-500/30 bg-saffron-200/40 p-4 text-[0.78rem] leading-6 text-forest-900">
        <Database
          className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-700"
          strokeWidth={1.8}
          aria-hidden="true"
        />
        <p>
          Restart <code className="font-semibold">npm run dev</code> after
          adding the keys, then reload this page. The storefront keeps using its
          local catalog until the database is connected.
        </p>
      </div>

      <Link
        href="/"
        className="group mt-8 inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
      >
        <ArrowLeft
          className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1"
          strokeWidth={1.8}
          aria-hidden="true"
        />
        Back to the shop
      </Link>
    </div>
  );
}

async function LoginGate({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const session = await getAdminSession();

  if (session) {
    redirect("/admin");
  }

  const params = await searchParams;
  const requested = Array.isArray(params.next)
    ? params.next[0]
    : params.next;
  const next =
    requested &&
    requested.startsWith("/admin") &&
    !requested.startsWith("/admin/login")
      ? requested
      : "/admin";

  return <LoginForm next={next} />;
}

function LoginSkeleton() {
  return (
    <div aria-busy="true" aria-live="polite" className="max-w-md">
      <p className="eyebrow flex items-center gap-3 text-terracotta-700">
        <span className="h-px w-9 bg-terracotta-500/60" />
        Shop ledger
      </p>
      <h2 className="mt-5 font-serif text-4xl leading-[0.98] tracking-[-0.045em] text-forest-950">
        Opening the ledger…
      </h2>
      <div className="mt-8 h-40 animate-pulse rounded-2xl bg-forest-900/5" />
    </div>
  );
}

export default function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string | string[] }>;
}) {
  const configured = isSupabaseConfigured();

  return (
    <main className="min-h-dvh bg-ivory-100 text-forest-950">
      <div className="grid min-h-dvh lg:grid-cols-[1.02fr_0.98fr]">
        <aside className="relative isolate hidden overflow-hidden bg-forest-950 p-10 text-ivory-50 lg:flex lg:flex-col lg:justify-between xl:p-14">
          <div
            className="grain pointer-events-none absolute inset-0 opacity-[0.14]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-40 top-1/4 h-[32rem] w-[32rem] rounded-full bg-saffron-400/10 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            aria-hidden="true"
          >
            <div className="absolute -left-40 top-20 h-[34rem] w-[34rem] rounded-full border border-ivory-50/15" />
            <div className="absolute -left-20 top-40 h-[24rem] w-[24rem] rounded-full border border-ivory-50/10" />
          </div>

          <div className="relative">
            <Wordmark tone="light" size="md" />
          </div>

          <div className="relative max-w-md py-16">
            <p className="eyebrow flex items-center gap-3 text-saffron-300">
              <span className="h-px w-9 bg-saffron-400/70" />
              The shop ledger · Shama
            </p>
            <h1 className="mt-6 font-serif text-[clamp(3.2rem,4.6vw,4.6rem)] leading-[0.86] tracking-[-0.055em]">
              The shelves,
              <span className="block italic text-saffron-300">kept honest.</span>
            </h1>
            <p className="mt-7 text-[0.95rem] leading-8 text-ivory-100/70">
              Add provisions, set stock, hide a jar, or move something to the
              front of the shelf. What you save here reaches the storefront
              straight away.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ivory-50/15 pt-6 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-ivory-100/50">
              <span className="flex items-center gap-2">
                <MountainMark className="h-6 w-6" />
                Shama · Bageshwar
              </span>
              <span className="flex items-center gap-2">
                <KeyRound className="h-3.5 w-3.5 text-saffron-300" aria-hidden="true" />
                Admin only
              </span>
            </div>
          </div>

          <div className="relative flex items-center justify-between gap-4 border-t border-ivory-50/15 pt-6">
            <p className="text-[0.6rem] font-bold uppercase tracking-[0.18em] text-ivory-100/45">
              Himalaya Products
            </p>
            <Link
              href="/"
              className="group inline-flex items-center gap-1.5 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-saffron-300 transition-colors hover:text-saffron-200"
            >
              View the shop
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>
        </aside>

        <section className="relative flex items-center px-5 py-14 sm:px-10 lg:px-14 xl:px-20">
          <div
            className="grain pointer-events-none absolute inset-0 opacity-[0.12]"
            aria-hidden="true"
          />
          <div className="relative mx-auto w-full max-w-md">
            <div className="mb-10 flex items-center justify-between gap-4 lg:hidden">
              <Wordmark size="sm" />
              <Link
                href="/"
                className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-stone-500 transition-colors hover:text-terracotta-700"
              >
                View shop
              </Link>
            </div>

            {configured ? (
              <Suspense fallback={<LoginSkeleton />}>
                <LoginGate searchParams={searchParams} />
              </Suspense>
            ) : (
              <SetupPanel />
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
