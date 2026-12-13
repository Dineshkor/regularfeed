import { ArrowRight, MessageCircle, QrCode, Truck } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/home/Reveal";
import { ProductCard } from "@/components/shop/ProductCard";
import { Container } from "@/components/ui/Container";
import {
  bestSellers,
  hotList,
  type CatalogProduct,
} from "@/lib/catalog";

const reassurances = [
  { icon: QrCode, text: "UPI at checkout · no account needed" },
  { icon: Truck, text: "Delivery charge confirmed before dispatch" },
  { icon: MessageCircle, text: "Order confirmed with you on WhatsApp" },
];

export function PantryGrid({ products }: { products: CatalogProduct[] }) {
  const curatedIds = new Set(
    [...hotList(products, 6), ...bestSellers(products, 4)].map(
      (product) => product.id,
    ),
  );
  const rest = products.filter((product) => !curatedIds.has(product.id));
  const picks = [
    ...rest,
    ...products.filter((product) => curatedIds.has(product.id)),
  ].slice(0, 8);

  if (picks.length === 0) return null;

  return (
    <section
      id="shop-all"
      aria-labelledby="shop-all-heading"
      className="scroll-mt-20 border-t border-forest-900/10 py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                <span className="h-px w-9 bg-terracotta-500/60" />
                Shop the pantry
              </p>
              <h2
                id="shop-all-heading"
                className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl"
              >
                Everything on the shelf,{" "}
                <span className="italic text-terracotta-600">priced.</span>
              </h2>
              <p className="mt-4 max-w-lg text-[0.95rem] leading-7 text-stone-600">
                Beyond the counter&apos;s short list — the dals, flours, and
                jars we pack every week. Add to your basket as you read.
              </p>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-2 pb-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
            >
              View all {products.length} provisions
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
          {picks.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.06}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-forest-900/10 bg-ivory-50 px-6 py-5">
            <ul className="flex flex-wrap gap-x-8 gap-y-3">
              {reassurances.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.text}
                    className="flex items-center gap-2.5 text-[0.72rem] font-semibold text-forest-800"
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-terracotta-600"
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                    {item.text}
                  </li>
                );
              })}
            </ul>
            <Link
              href="/shipping-returns"
              className="group inline-flex shrink-0 items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.16em] text-stone-500 transition-colors hover:text-terracotta-700"
            >
              Shipping & returns
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
