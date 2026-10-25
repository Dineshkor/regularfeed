import { ArrowLeft, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Your Basket");

export default function CartPage() {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40">
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.18]"
        aria-hidden="true"
      />
      <Container className="relative max-w-3xl">
        <p className="eyebrow flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          Your basket
        </p>
        <h1 className="mt-6 font-serif text-5xl leading-[0.94] tracking-[-0.045em] text-forest-950 sm:text-6xl">
          Nothing packed yet.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-8 text-stone-600">
          Your basket is empty. The shop is being stocked now; once products
          are listed, this is where your hill pantry will wait.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/shop"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Browse the shop
          </Link>
          <Link
            href="/"
            className={buttonStyles({ variant: "outline", size: "lg" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
        </div>

        <div className="mt-16 rounded-3xl border border-forest-900/10 bg-ivory-50 p-6 sm:p-8">
          <p className="eyebrow text-stone-500">How it will work</p>
          <ol className="mt-5 space-y-4 text-sm leading-7 text-stone-600">
            <li className="flex gap-4">
              <span className="font-serif text-xl leading-none text-terracotta-600">
                01
              </span>
              Add hill staples to your basket.
            </li>
            <li className="flex gap-4">
              <span className="font-serif text-xl leading-none text-terracotta-600">
                02
              </span>
              Check out as a guest with your delivery details.
            </li>
            <li className="flex gap-4">
              <span className="font-serif text-xl leading-none text-terracotta-600">
                03
              </span>
              Pay by UPI and send the order summary on WhatsApp.
            </li>
          </ol>
        </div>
      </Container>
    </section>
  );
}
