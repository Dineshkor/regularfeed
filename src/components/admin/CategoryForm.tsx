"use client";

import { ArrowLeft, Loader2, Save, Sparkles } from "lucide-react";
import Link from "next/link";
import { useActionState, useState } from "react";

import { saveCategory } from "@/app/admin/actions";
import { buttonStyles } from "@/components/ui/Button";
import type { AdminActionState } from "@/lib/admin/types";

const initialState: AdminActionState = { status: "idle" };

const labelClass =
  "block text-[0.58rem] font-bold uppercase tracking-[0.18em] text-stone-500";

const inputClass =
  "mt-2 h-11 w-full rounded-xl border border-forest-900/15 bg-ivory-100 px-3.5 text-[0.88rem] text-forest-950 outline-none transition-colors placeholder:text-stone-400 focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25 aria-invalid:border-terracotta-600";

const textareaClass =
  "mt-2 w-full rounded-xl border border-forest-900/15 bg-ivory-100 px-3.5 py-3 text-[0.88rem] leading-6 text-forest-950 outline-none transition-colors placeholder:text-stone-400 focus:border-terracotta-600 focus:ring-2 focus:ring-terracotta-500/25 aria-invalid:border-terracotta-600";

const hintClass = "mt-1.5 text-[0.66rem] leading-5 text-stone-400";

const errorClass = "mt-1.5 text-[0.7rem] leading-5 text-terracotta-700";

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;

  return (
    <p id={id} className={errorClass}>
      {message}
    </p>
  );
}

export type CategoryFormValues = {
  id?: string;
  name: string;
  nameHi: string;
  slug: string;
  blurb: string;
  sortOrder: string;
};

export function CategoryForm({ initial }: { initial: CategoryFormValues }) {
  const [state, formAction, pending] = useActionState(
    saveCategory,
    initialState,
  );
  const [name, setName] = useState(initial.name);
  const [slug, setSlug] = useState(initial.slug);
  const [slugEdited, setSlugEdited] = useState(Boolean(initial.id));

  const errors = state.fieldErrors ?? {};
  const editing = Boolean(initial.id);

  function updateName(value: string) {
    setName(value);

    if (!slugEdited) {
      setSlug(toSlug(value));
    }
  }

  return (
    <form action={formAction} className="mt-8">
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}

      <section className="rounded-2xl border border-forest-900/10 bg-ivory-50 p-5 sm:p-6">
        <div className="border-b border-forest-900/10 pb-4">
          <p className="text-[0.56rem] font-bold uppercase tracking-[0.2em] text-terracotta-700">
            The shelf
          </p>
          <h2 className="mt-2 font-serif text-2xl leading-none tracking-[-0.03em] text-forest-950">
            Name the shelf.
          </h2>
          <p className="mt-2 max-w-xl text-[0.78rem] leading-6 text-stone-500">
            Shelves group provisions in the shop filter and on the home page
            pantry index.
          </p>
        </div>

        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="category-name" className={labelClass}>
              Name
            </label>
            <input
              id="category-name"
              name="name"
              value={name}
              onChange={(event) => updateName(event.target.value)}
              required
              maxLength={80}
              placeholder="Hill honey"
              aria-invalid={errors.name ? true : undefined}
              className={inputClass}
            />
            <FieldError id="category-name-error" message={errors.name} />
          </div>

          <div>
            <label htmlFor="category-name-hi" className={labelClass}>
              Hindi name <span className="normal-case text-stone-400">(optional)</span>
            </label>
            <input
              id="category-name-hi"
              name="nameHi"
              defaultValue={initial.nameHi}
              maxLength={80}
              placeholder="पहाड़ी शहद"
              className={`${inputClass} font-hindi`}
            />
            <FieldError id="category-name-hi-error" message={errors.nameHi} />
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-3">
              <label htmlFor="category-slug" className={labelClass}>
                Slug
              </label>
              <button
                type="button"
                onClick={() => {
                  setSlug(toSlug(name));
                  setSlugEdited(true);
                }}
                className="inline-flex items-center gap-1 text-[0.58rem] font-bold uppercase tracking-[0.12em] text-forest-800 transition-colors hover:text-terracotta-700"
              >
                <Sparkles className="h-3 w-3" strokeWidth={1.8} aria-hidden="true" />
                Use the name
              </button>
            </div>
            <input
              id="category-slug"
              name="slug"
              value={slug}
              onChange={(event) => {
                setSlug(event.target.value);
                setSlugEdited(true);
              }}
              required
              maxLength={80}
              placeholder="hill-honey"
              aria-invalid={errors.slug ? true : undefined}
              className={`${inputClass} font-mono text-[0.8rem]`}
            />
            {errors.slug ? (
              <FieldError id="category-slug-error" message={errors.slug} />
            ) : (
              <p className={hintClass}>
                Used in the shop filter address. Lowercase words and hyphens.
              </p>
            )}
          </div>

          <div>
            <label htmlFor="category-sort-order" className={labelClass}>
              Shelf order
            </label>
            <input
              id="category-sort-order"
              name="sortOrder"
              defaultValue={initial.sortOrder}
              type="number"
              step={1}
              placeholder="0"
              className={`${inputClass} tabular-nums`}
            />
            {errors.sortOrder ? (
              <FieldError id="category-sort-error" message={errors.sortOrder} />
            ) : (
              <p className={hintClass}>
                Lower numbers appear earlier in the shop and pantry index.
              </p>
            )}
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="category-blurb" className={labelClass}>
              Blurb <span className="normal-case text-stone-400">(optional)</span>
            </label>
            <textarea
              id="category-blurb"
              name="blurb"
              defaultValue={initial.blurb}
              rows={2}
              maxLength={240}
              placeholder="Forest and rhododendron honey, bottled raw."
              className={textareaClass}
            />
            <FieldError id="category-blurb-error" message={errors.blurb} />
          </div>
        </div>
      </section>

      <div className="sticky bottom-4 z-30 mt-6 flex flex-col gap-3 rounded-2xl border border-forest-900/12 bg-ivory-50/95 p-3.5 shadow-lift backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 px-1">
          {state.status === "error" && state.message ? (
            <p role="alert" className="text-[0.72rem] leading-5 text-terracotta-700">
              {state.message}
            </p>
          ) : (
            <p className="text-[0.66rem] leading-5 text-stone-500">
              {editing
                ? "Saving updates the shelf name across the shop."
                : "The shelf will appear in the shop filter once saved."}
            </p>
          )}
          {!state.message && Object.values(errors).some(Boolean) ? (
            <p role="alert" className="mt-1 text-[0.68rem] leading-5 text-terracotta-700">
              Check the highlighted fields above.
            </p>
          ) : null}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <Link
            href="/admin/categories"
            className={buttonStyles({ variant: "ghost", size: "md" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Link>
          <button
            type="submit"
            disabled={pending}
            className={buttonStyles({ variant: "primary", size: "md" })}
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            )}
            {pending ? "Saving…" : editing ? "Save the shelf" : "Add the shelf"}
          </button>
        </div>
      </div>
    </form>
  );
}
