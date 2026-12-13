"use client";

import { ArrowLeft, Minus, PackageCheck, Plus, ShoppingBag, Trash2 } from "lucide-react";
import Link from "next/link";

import { ProductArt } from "@/components/home/ProductArt";
import { buttonStyles } from "@/components/ui/Button";
import { formatInr, type CatalogProduct } from "@/lib/catalog";
import { cartSubtotal, resolveCartLines } from "@/lib/cart-lines";
import { useCart } from "@/lib/store/cart";
import { useHydrated } from "@/lib/use-hydrated";

function EmptyBasket() {
  return (
    <>
      <p className="eyebrow flex items-center gap-3 text-terracotta-700">
        <span className="h-px w-9 bg-terracotta-500/60" />
        Your basket
      </p>
      <h1 className="mt-6 font-serif text-5xl leading-[0.94] tracking-[-0.045em] text-forest-950 sm:text-6xl">
        Nothing packed yet.
      </h1>
      <p className="mt-6 max-w-lg text-base leading-8 text-stone-600">
        Hill honey, mandua, rajma, timur, and mountain tea are waiting in the
        pantry. Add a few jars and they will keep here on this device.
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link href="/shop" className={buttonStyles({ variant: "primary", size: "lg" })}>
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          Browse the shop
        </Link>
        <Link href="/" className={buttonStyles({ variant: "outline", size: "lg" })}>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back home
        </Link>
      </div>

      <div className="mt-16 rounded-3xl border border-forest-900/10 bg-ivory-50 p-6 sm:p-8">
        <p className="eyebrow text-stone-500">How it will work</p>
        <ol className="mt-5 space-y-4 text-sm leading-7 text-stone-600">
          <li className="flex gap-4">
            <span className="font-serif text-xl leading-none text-terracotta-600">01</span>
            Add hill staples to your basket.
          </li>
          <li className="flex gap-4">
            <span className="font-serif text-xl leading-none text-terracotta-600">02</span>
            Check out as a guest with your delivery details.
          </li>
          <li className="flex gap-4">
            <span className="font-serif text-xl leading-none text-terracotta-600">03</span>
            Pay by UPI and send the order summary on WhatsApp.
          </li>
        </ol>
      </div>
    </>
  );
}

export function CartView({ products }: { products: CatalogProduct[] }) {
  const hydrated = useHydrated();
  const items = useCart((state) => state.items);
  const setQty = useCart((state) => state.setQty);
  const removeItem = useCart((state) => state.removeItem);
  const lines = resolveCartLines(items, products);
  const subtotal = cartSubtotal(lines);

  if (!hydrated) {
    return (
      <div aria-busy="true" aria-live="polite">
        <p className="eyebrow flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          Your basket
        </p>
        <h1 className="mt-6 font-serif text-5xl leading-[0.94] tracking-[-0.045em] text-forest-950 sm:text-6xl">
          Opening the basket…
        </h1>
        <div className="mt-12 h-40 animate-pulse rounded-3xl bg-forest-900/5" />
      </div>
    );
  }

  if (!lines.length) return <EmptyBasket />;

  const itemCount = lines.reduce((total, line) => total + line.qty, 0);

  return (
    <>
      <div className="flex flex-col justify-between gap-6 border-b border-forest-900/10 pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            Your basket · {itemCount} {itemCount === 1 ? "pack" : "packs"}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[0.94] tracking-[-0.045em] text-forest-950 sm:text-6xl">
            Packed for the hills.
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-7 text-stone-600">
            Saved on this device. Prices and stock are confirmed with you
            before anything is packed.
          </p>
        </div>
        <Link
          href="/shop"
          className="flex shrink-0 items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-terracotta-700 transition-colors hover:text-forest-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Keep browsing
        </Link>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[1.45fr_0.85fr] lg:gap-16">
        <ul className="border-t border-forest-900/10">
          {lines.map((line) => (
            <li key={line.variantId} className="flex gap-5 border-b border-forest-900/10 py-6">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-forest-100/60 sm:h-28 sm:w-28">
                <ProductArt
                  slug={line.product.slug}
                  name={line.product.name}
                  image={line.product.image}
                  className="h-full w-auto py-3"
                />
              </div>

              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h2 className="font-serif text-xl leading-tight tracking-[-0.03em] text-forest-950">
                      {line.product.name}
                    </h2>
                    <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                      {line.variant.label} · {line.product.origin.split(",")[0]}
                    </p>
                  </div>
                  <p className="shrink-0 font-serif text-lg font-semibold text-terracotta-700">
                    {formatInr(line.lineTotalInr)}
                  </p>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
                  <div className="inline-flex items-center rounded-full border border-forest-900/20">
                    <button
                      type="button"
                      onClick={() => setQty(line.variantId, line.qty - 1)}
                      aria-label={`Decrease ${line.product.name} quantity`}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-forest-950 transition-colors hover:bg-forest-900 hover:text-ivory-50"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-8 text-center text-sm font-semibold tabular-nums" aria-label={`${line.qty} in basket`}>
                      {line.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty(line.variantId, line.qty + 1)}
                      aria-label={`Increase ${line.product.name} quantity`}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-forest-950 transition-colors hover:bg-forest-900 hover:text-ivory-50"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4">
                    <span className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-stone-500">
                      {formatInr(line.variant.priceInr)} each
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(line.variantId)}
                      aria-label={`Remove ${line.product.name} from basket`}
                      className="flex min-h-11 cursor-pointer items-center gap-1.5 px-1 text-[0.68rem] font-bold uppercase tracking-[0.12em] text-stone-500 transition-colors hover:text-terracotta-700"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl border border-forest-900/10 bg-ivory-50 p-6 sm:p-7">
            <p className="eyebrow text-stone-500">Summary</p>
            <dl className="mt-5 space-y-3 text-sm text-stone-600">
              <div className="flex items-center justify-between gap-4">
                <dt>Subtotal</dt>
                <dd className="font-serif text-base font-semibold text-forest-950">{formatInr(subtotal)}</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt>Delivery</dt>
                <dd className="text-right text-xs">Confirmed by hand</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-t border-forest-900/10 pt-3">
                <dt className="font-semibold text-forest-950">Total so far</dt>
                <dd className="font-serif text-xl font-semibold text-terracotta-700">{formatInr(subtotal)}</dd>
              </div>
            </dl>

            <button
              type="button"
              disabled
              className="mt-6 flex h-12 w-full cursor-not-allowed items-center justify-center gap-2 rounded-full bg-forest-900/15 text-sm font-semibold text-stone-500"
            >
              Checkout opens soon
            </button>
            <p className="mt-3 text-xs leading-6 text-stone-500">
              Online checkout is being connected. For now, write to us from the
              visit page and we will confirm stock, delivery, and UPI.
            </p>
            <Link
              href="/contact"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
                className: "mt-4 w-full justify-center",
              })}
            >
              Ask about this basket
            </Link>
          </div>

          <div className="mt-5 flex items-center gap-2 px-1 text-[0.62rem] font-bold uppercase tracking-[0.13em] text-stone-500">
            <PackageCheck className="h-4 w-4 text-forest-700" aria-hidden="true" />
            Packed in Shama · Ships across India
          </div>
        </aside>
      </div>
    </>
  );
}