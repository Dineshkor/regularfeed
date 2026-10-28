"use client";

import {
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useRef, useState } from "react";

import { buttonStyles } from "@/components/ui/Button";
import type { LoginState } from "@/lib/admin/login";

import { signInAdmin } from "./actions";

const initialState: LoginState = { status: "idle" };

const labelClass =
  "block text-[0.6rem] font-bold uppercase tracking-[0.18em] text-stone-500";

const fieldClass =
  "mt-2 h-12 w-full rounded-xl border border-forest-900/15 bg-ivory-50 px-4 text-[0.95rem] text-forest-950 shadow-[inset_0_1px_0_rgba(24,45,35,0.04)] outline-none transition-[border-color,box-shadow] placeholder:text-stone-400 focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25 aria-invalid:border-terracotta-600";

function FieldError({ id, children }: { id: string; children: string }) {
  return (
    <p id={id} className="mt-1.5 text-[0.72rem] leading-5 text-terracotta-700">
      {children}
    </p>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, formAction, pending] = useActionState(
    signInAdmin,
    initialState,
  );
  const [showPassword, setShowPassword] = useState(false);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const fieldErrors = state.fieldErrors ?? {};

  useEffect(() => {
    if (state.status !== "error") return;

    if (fieldErrors.email) {
      emailRef.current?.focus();
    } else if (fieldErrors.password) {
      passwordRef.current?.focus();
    }
  }, [state, fieldErrors.email, fieldErrors.password]);

  return (
    <div>
      <p className="eyebrow flex items-center gap-3 text-terracotta-700">
        <span className="h-px w-9 bg-terracotta-500/60" />
        Shop ledger
      </p>
      <h2 className="mt-5 font-serif text-4xl leading-[0.98] tracking-[-0.045em] text-forest-950 sm:text-5xl">
        Open the{" "}
        <span className="italic text-terracotta-600">ledger.</span>
      </h2>
      <p className="mt-5 max-w-sm text-[0.9rem] leading-7 text-stone-600">
        Sign in with the email and password saved in Supabase Auth. Only
        accounts on the shop&apos;s admin list can get in.
      </p>

      <form action={formAction} className="mt-8 space-y-5">
        <input type="hidden" name="next" value={next} />

        <div>
          <label htmlFor="admin-email" className={labelClass}>
            Email
          </label>
          <div className="relative">
            <Mail
              className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-stone-400"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <input
              ref={emailRef}
              id="admin-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              aria-invalid={fieldErrors.email ? true : undefined}
              aria-describedby={
                fieldErrors.email ? "admin-email-error" : undefined
              }
              className={`${fieldClass} pl-11`}
            />
          </div>
          {fieldErrors.email ? (
            <FieldError id="admin-email-error">{fieldErrors.email}</FieldError>
          ) : null}
        </div>

        <div>
          <label htmlFor="admin-password" className={labelClass}>
            Password
          </label>
          <div className="relative">
            <LockKeyhole
              className="pointer-events-none absolute left-4 top-1/2 mt-1 h-4 w-4 -translate-y-1/2 text-stone-400"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            <input
              ref={passwordRef}
              id="admin-password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              required
              placeholder="Your password"
              aria-invalid={fieldErrors.password ? true : undefined}
              aria-describedby={
                fieldErrors.password ? "admin-password-error" : undefined
              }
              className={`${fieldClass} pl-11 pr-12`}
            />
            <button
              type="button"
              onClick={() => setShowPassword((shown) => !shown)}
              aria-pressed={showPassword}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-2 top-1/2 mt-1 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-stone-500 transition-colors hover:bg-forest-900/5 hover:text-forest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta-500/40"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
              )}
            </button>
          </div>
          {fieldErrors.password ? (
            <FieldError id="admin-password-error">
              {fieldErrors.password}
            </FieldError>
          ) : null}
        </div>

        {state.status === "error" && state.message ? (
          <p
            role="alert"
            className="rounded-xl border border-terracotta-600/30 bg-terracotta-500/10 px-4 py-3 text-[0.78rem] leading-5 text-terracotta-700"
          >
            {state.message}
          </p>
        ) : null}

        <button
          type="submit"
          disabled={pending}
          className={buttonStyles({
            variant: "primary",
            size: "lg",
            className: "w-full",
          })}
        >
          {pending ? (
            <Loader2
              className="h-4 w-4 animate-spin"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          ) : (
            <ShieldCheck
              className="h-4 w-4"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          )}
          {pending ? "Checking the keys…" : "Sign in to the ledger"}
        </button>
      </form>

      <p className="mt-6 flex items-center justify-between gap-4 border-t border-forest-900/10 pt-5 text-[0.7rem] text-stone-500">
        <span>Not the shop? The storefront is public.</span>
        <Link
          href="/"
          className="group inline-flex items-center gap-1.5 font-bold uppercase tracking-[0.14em] text-forest-800 transition-colors hover:text-terracotta-700"
        >
          Shop
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </Link>
      </p>
    </div>
  );
}
