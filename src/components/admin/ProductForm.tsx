"use client";

import {
  ArrowLeft,
  Check,
  Loader2,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";

import { saveProduct } from "@/app/admin/actions";
import { buttonStyles } from "@/components/ui/Button";
import type {
  AdminActionState,
  ProductFormValues,
  ProductFormVariant,
  StockStatus,
} from "@/lib/admin/types";
import { stockLabel, stockStatusValues } from "@/lib/stock";
import { cn } from "@/lib/utils";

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

function Section({
  kicker,
  title,
  description,
  children,
}: {
  kicker: string;
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-forest-900/10 bg-ivory-50 p-5 sm:p-6">
      <div className="border-b border-forest-900/10 pb-4">
        <p className="text-[0.56rem] font-bold uppercase tracking-[0.2em] text-terracotta-700">
          {kicker}
        </p>
        <h2 className="mt-2 font-serif text-2xl leading-none tracking-[-0.03em] text-forest-950">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 max-w-xl text-[0.78rem] leading-6 text-stone-500">
            {description}
          </p>
        ) : null}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function CheckboxCard({
  name,
  title,
  description,
  defaultChecked,
}: {
  name: string;
  title: string;
  description: string;
  defaultChecked: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-forest-900/12 bg-ivory-100/70 p-4 transition-colors hover:border-forest-900/25 has-checked:border-forest-800/30 has-checked:bg-forest-100/50">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="peer sr-only"
      />
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-forest-900/25 bg-ivory-50 text-transparent transition-colors peer-checked:border-forest-900 peer-checked:bg-forest-900 peer-checked:text-ivory-50 peer-focus-visible:ring-2 peer-focus-visible:ring-terracotta-500/40 peer-focus-visible:ring-offset-2">
        <Check className="h-3.5 w-3.5" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-[0.82rem] font-semibold text-forest-950">
          {title}
        </span>
        <span className="mt-0.5 block text-[0.68rem] leading-5 text-stone-500">
          {description}
        </span>
      </span>
    </label>
  );
}

export function ProductForm({
  initial,
  categories,
}: {
  initial: ProductFormValues;
  categories: { id: string; name: string }[];
}) {
  const [state, formAction, pending] = useActionState(
    saveProduct,
    initialState,
  );
  const [name, setName] = useState(initial.name);
  const [slug, setSlug] = useState(initial.slug);
  const [slugEdited, setSlugEdited] = useState(Boolean(initial.id));
  const [variants, setVariants] = useState<ProductFormVariant[]>(
    initial.variants,
  );

  const errors = state.fieldErrors ?? {};
  const editing = Boolean(initial.id);

  function updateName(value: string) {
    setName(value);

    if (!slugEdited) {
      setSlug(toSlug(value));
    }
  }

  function patchVariant(key: string, patch: Partial<ProductFormVariant>) {
    setVariants((current) =>
      current.map((variant) =>
        variant.key === key ? { ...variant, ...patch } : variant,
      ),
    );
  }

  function addVariant() {
    setVariants((current) => [
      ...current,
      {
        key: `new-${Date.now()}-${current.length}`,
        label: "",
        priceInr: "",
        stockStatus: "in_stock",
      },
    ]);
  }

  function removeVariant(key: string) {
    setVariants((current) =>
      current.length > 1
        ? current.filter((variant) => variant.key !== key)
        : current,
    );
  }

  return (
    <form action={formAction} className="mt-8">
      {initial.id ? <input type="hidden" name="id" value={initial.id} /> : null}

      <div className="space-y-5">
        <Section
          kicker="01 · The provision"
          title="Name it plainly."
          description="This is what the shop card and the home page will call it."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="product-name" className={labelClass}>
                Name
              </label>
              <input
                id="product-name"
                name="name"
                value={name}
                onChange={(event) => updateName(event.target.value)}
                required
                maxLength={120}
                placeholder="Wild forest honey"
                aria-invalid={errors.name ? true : undefined}
                aria-describedby={errors.name ? "product-name-error" : undefined}
                className={inputClass}
              />
              <FieldError id="product-name-error" message={errors.name} />
            </div>

            <div>
              <label htmlFor="product-name-hi" className={labelClass}>
                Hindi name <span className="normal-case text-stone-400">(optional)</span>
              </label>
              <input
                id="product-name-hi"
                name="nameHi"
                defaultValue={initial.nameHi}
                maxLength={120}
                placeholder="जंगली पहाड़ी शहद"
                className={`${inputClass} font-hindi`}
              />
              <FieldError id="product-name-hi-error" message={errors.nameHi} />
            </div>

            <div>
              <div className="flex items-baseline justify-between gap-3">
                <label htmlFor="product-slug" className={labelClass}>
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
                id="product-slug"
                name="slug"
                value={slug}
                onChange={(event) => {
                  setSlug(event.target.value);
                  setSlugEdited(true);
                }}
                required
                maxLength={80}
                placeholder="wild-forest-honey"
                aria-invalid={errors.slug ? true : undefined}
                aria-describedby="product-slug-hint"
                className={`${inputClass} font-mono text-[0.8rem]`}
              />
              {errors.slug ? (
                <FieldError id="product-slug-error" message={errors.slug} />
              ) : (
                <p id="product-slug-hint" className={hintClass}>
                  Used in the shop address. Lowercase words and hyphens.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="product-category" className={labelClass}>
                Shelf
              </label>
              <select
                id="product-category"
                name="categoryId"
                defaultValue={initial.categoryId}
                required
                aria-invalid={errors.categoryId ? true : undefined}
                className={inputClass}
              >
                <option value="" disabled>
                  Choose a shelf
                </option>
                {categories.map((category) => (
                  <option key={category.id} value={category.id}>
                    {category.name}
                  </option>
                ))}
              </select>
              <FieldError id="product-category-error" message={errors.categoryId} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="product-description" className={labelClass}>
                Description
              </label>
              <textarea
                id="product-description"
                name="description"
                defaultValue={initial.description}
                required
                rows={3}
                maxLength={2000}
                placeholder="A short, honest note about the provision."
                aria-invalid={errors.description ? true : undefined}
                className={textareaClass}
              />
              <FieldError
                id="product-description-error"
                message={errors.description}
              />
            </div>
          </div>
        </Section>

        <Section
          kicker="02 · Sizes & stock"
          title="The jars on the shelf."
          description="Each row becomes a size or pack. Stock states flow straight to the storefront: sold out and arriving soon cannot be added to a basket."
        >
          <div className="hidden gap-2.5 pb-2 text-[0.55rem] font-bold uppercase tracking-[0.14em] text-stone-400 sm:grid sm:grid-cols-[minmax(0,1fr)_7.5rem_10.5rem_2.25rem]">
            <span>Label</span>
            <span>Price (₹)</span>
            <span>Stock</span>
            <span className="sr-only">Remove</span>
          </div>

          <div className="space-y-2.5">
            {variants.map((variant) => (
              <div
                key={variant.key}
                className="grid gap-2.5 rounded-xl border border-forest-900/10 bg-ivory-100/60 p-3 sm:grid-cols-[minmax(0,1fr)_7.5rem_10.5rem_2.25rem] sm:items-center sm:border-0 sm:bg-transparent sm:p-0"
              >
                <input
                  type="hidden"
                  name="variantId"
                  value={variant.id ?? ""}
                />
                <input
                  name="variantLabel"
                  value={variant.label}
                  onChange={(event) =>
                    patchVariant(variant.key, { label: event.target.value })
                  }
                  required
                  maxLength={80}
                  placeholder="500 g / 1 kg / 250 ml"
                  aria-label="Variant label"
                  className={cn(inputClass, "mt-0 h-10")}
                />
                <input
                  name="variantPrice"
                  value={variant.priceInr}
                  onChange={(event) =>
                    patchVariant(variant.key, { priceInr: event.target.value })
                  }
                  required
                  type="number"
                  min={1}
                  step={1}
                  inputMode="numeric"
                  placeholder="420"
                  aria-label="Price in rupees"
                  className={cn(inputClass, "mt-0 h-10 tabular-nums")}
                />
                <select
                  name="variantStock"
                  value={variant.stockStatus}
                  onChange={(event) =>
                    patchVariant(variant.key, {
                      stockStatus: event.target.value as StockStatus,
                    })
                  }
                  aria-label="Stock state"
                  className={cn(inputClass, "mt-0 h-10")}
                >
                  {stockStatusValues.map((status) => (
                    <option key={status} value={status}>
                      {stockLabel(status)}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => removeVariant(variant.key)}
                  disabled={variants.length === 1}
                  aria-label={`Remove ${variant.label || "this variant"}`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-stone-400 transition-colors hover:bg-terracotta-500/10 hover:text-terracotta-700 disabled:pointer-events-none disabled:opacity-30"
                >
                  <Trash2 className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>

          <FieldError id="product-variants-error" message={errors.variants} />

          <button
            type="button"
            onClick={addVariant}
            disabled={variants.length >= 20}
            className={cn(
              buttonStyles({ variant: "outline", size: "sm" }),
              "mt-4",
            )}
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add a size
          </button>
        </Section>

        <Section
          kicker="03 · Placement"
          title="Where it sits in the shop."
          description="Order the shelves, set the best-seller board and the hot list, and mark what is in season."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="product-sort-order" className={labelClass}>
                Shelf order
              </label>
              <input
                id="product-sort-order"
                name="sortOrder"
                defaultValue={initial.sortOrder}
                type="number"
                step={1}
                placeholder="0"
                aria-invalid={errors.sortOrder ? true : undefined}
                className={`${inputClass} tabular-nums`}
              />
              {errors.sortOrder ? (
                <FieldError id="product-sort-error" message={errors.sortOrder} />
              ) : (
                <p className={hintClass}>
                  Lower numbers appear earlier within a shelf.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="product-best-seller" className={labelClass}>
                Best-seller rank
              </label>
              <input
                id="product-best-seller"
                name="bestSellerRank"
                defaultValue={initial.bestSellerRank}
                type="number"
                min={1}
                step={1}
                placeholder="Leave blank to stay off the board"
                aria-invalid={errors.bestSellerRank ? true : undefined}
                className={`${inputClass} tabular-nums`}
              />
              {errors.bestSellerRank ? (
                <FieldError
                  id="product-rank-error"
                  message={errors.bestSellerRank}
                />
              ) : (
                <p className={hintClass}>
                  Rank 1 sits first on the home page board.
                </p>
              )}
            </div>

            <div>
              <label htmlFor="product-trending" className={labelClass}>
                Hot list rank
              </label>
              <input
                id="product-trending"
                name="trendingRank"
                defaultValue={initial.trendingRank}
                type="number"
                min={1}
                step={1}
                placeholder="Leave blank to stay off the list"
                aria-invalid={errors.trendingRank ? true : undefined}
                className={`${inputClass} tabular-nums`}
              />
              {errors.trendingRank ? (
                <FieldError
                  id="product-trending-error"
                  message={errors.trendingRank}
                />
              ) : (
                <p className={hintClass}>
                  Ranks 1–6 appear on the home page hot list; lower is hotter.
                </p>
              )}
            </div>

            <CheckboxCard
              name="isActive"
              title="Live on the shop"
              description="Untick to hide this provision from the storefront without deleting it."
              defaultChecked={initial.isActive}
            />

            <CheckboxCard
              name="isSeasonal"
              title="In season now"
              description="Places it on the seasonal shelf. Use the note below to say why."
              defaultChecked={initial.isSeasonal}
            />

            <div className="sm:col-span-2">
              <label htmlFor="product-season-note" className={labelClass}>
                Season note <span className="normal-case text-stone-400">(optional)</span>
              </label>
              <input
                id="product-season-note"
                name="seasonNote"
                defaultValue={initial.seasonNote}
                maxLength={240}
                placeholder="Picked this fortnight from the ridge above Shama."
                className={inputClass}
              />
              <FieldError id="product-season-error" message={errors.seasonNote} />
            </div>
          </div>
        </Section>

        <Section
          kicker="04 · The label"
          title="Details and pictures."
          description="These notes appear on the shop card where the field is filled."
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="product-origin" className={labelClass}>
                Origin
              </label>
              <input
                id="product-origin"
                name="origin"
                defaultValue={initial.origin}
                maxLength={120}
                placeholder="Bageshwar hills, Uttarakhand"
                className={inputClass}
              />
              <FieldError id="product-origin-error" message={errors.origin} />
            </div>

            <div>
              <label htmlFor="product-shelf-life" className={labelClass}>
                Shelf life
              </label>
              <input
                id="product-shelf-life"
                name="shelfLife"
                defaultValue={initial.shelfLife}
                maxLength={120}
                placeholder="18 months from bottling"
                className={inputClass}
              />
              <FieldError id="product-life-error" message={errors.shelfLife} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="product-storage" className={labelClass}>
                Storage tips
              </label>
              <textarea
                id="product-storage"
                name="storageTips"
                defaultValue={initial.storageTips}
                rows={2}
                maxLength={500}
                placeholder="Store in a cool, dry place."
                className={textareaClass}
              />
              <FieldError id="product-storage-error" message={errors.storageTips} />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="product-images" className={labelClass}>
                Image paths
              </label>
              <textarea
                id="product-images"
                name="images"
                defaultValue={initial.images}
                rows={3}
                placeholder={"/products/wild-forest-honey.jpg\nhttps://your-project.supabase.co/storage/v1/object/public/media/products/…"}
                aria-invalid={errors.images ? true : undefined}
                aria-describedby="product-images-hint"
                className={`${textareaClass} font-mono text-[0.78rem]`}
              />
              {errors.images ? (
                <FieldError id="product-images-error" message={errors.images} />
              ) : (
                <p id="product-images-hint" className={hintClass}>
                  One path per line, up to six. Use a /path already in this site
                  or a public Supabase Storage URL. Leave blank for the house
                  illustration.
                </p>
              )}
            </div>
          </div>
        </Section>
      </div>

      <div className="sticky bottom-4 z-30 mt-6 flex flex-col gap-3 rounded-2xl border border-forest-900/12 bg-ivory-50/95 p-3.5 shadow-lift backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 px-1">
          {state.status === "error" && state.message ? (
            <p role="alert" className="text-[0.72rem] leading-5 text-terracotta-700">
              {state.message}
            </p>
          ) : (
            <p className="text-[0.66rem] leading-5 text-stone-500">
              {editing
                ? "Changes reach the storefront as soon as you save."
                : "The new provision will be live as soon as you save."}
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
            href="/admin/products"
            className={buttonStyles({ variant: "ghost", size: "md" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </Link>
          <button
            type="submit"
            disabled={pending || categories.length === 0}
            className={buttonStyles({ variant: "primary", size: "md" })}
          >
            {pending ? (
              <Loader2 className="h-4 w-4 animate-spin" strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            )}
            {pending
              ? "Saving…"
              : editing
                ? "Save the provision"
                : "Add to the pantry"}
          </button>
        </div>
      </div>
    </form>
  );
}
