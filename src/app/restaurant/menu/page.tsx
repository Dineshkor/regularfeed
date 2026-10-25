import { ArrowUpRight, Leaf } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { formatInr } from "@/lib/catalog";
import { eateryMenu } from "@/lib/eatery-menu";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Menu",
  description: `The menu at ${siteConfig.restaurantName}, Shama — parathas, momos, maggi, thalis and chai, with prices.`,
  alternates: { canonical: "/restaurant/menu" },
  openGraph: {
    title: `Menu · ${siteConfig.restaurantName}`,
    description:
      "A short menu cooked slow — parathas, momos, maggi, thalis and chai.",
    url: "/restaurant/menu",
    type: "website",
  },
};

/**
 * The practical menu: text-first, one lightweight page, quick to load and
 * read on a slow phone at the table. The immersive experience lives at
 * /restaurant.
 */
export default function RestaurantMenuPage() {
  return (
    <div className="bg-ivory-100 pb-24 text-forest-950">
      <Container className="max-w-3xl">
        <header className="pb-10 pt-32 sm:pt-40">
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            {siteConfig.restaurantName}
          </p>
          <h1 className="mt-5 font-serif text-5xl leading-[0.95] tracking-[-0.045em] sm:text-6xl">
            The menu.
          </h1>
          <p className="mt-5 max-w-lg text-[0.95rem] leading-8 text-stone-600">
            Everything is made fresh in our small kitchen. Prices in rupees,
            taxes included. Availability depends on the day&apos;s supply.
          </p>

          <nav aria-label="Menu sections" className="mt-8 flex flex-wrap gap-2">
            {eateryMenu.map((category) => (
              <a
                key={category.slug}
                href={`#${category.slug}`}
                className="rounded-full border border-forest-900/20 px-4 py-2 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-forest-950/75 transition-colors hover:border-forest-900 hover:text-forest-950"
              >
                {category.name}
              </a>
            ))}
          </nav>
        </header>

        {eateryMenu.map((category) => (
          <section
            key={category.slug}
            id={category.slug}
            aria-labelledby={`${category.slug}-heading`}
            className="scroll-mt-28 border-t border-forest-900/10 py-10"
          >
            <h2
              id={`${category.slug}-heading`}
              className="font-serif text-3xl tracking-[-0.03em]"
            >
              {category.name}
            </h2>

            <ul className="mt-6 divide-y divide-forest-900/10">
              {category.items.map((item) => (
                <li key={item.slug} className="flex items-baseline gap-4 py-4">
                  <span
                    role="img"
                    aria-label={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
                    className={cn(
                      "inline-flex h-4 w-4 shrink-0 translate-y-0.5 items-center justify-center rounded-[4px] border p-[2px]",
                      item.isVeg ? "border-forest-600" : "border-terracotta-700",
                    )}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        item.isVeg ? "bg-forest-600" : "bg-terracotta-700",
                      )}
                    />
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg leading-tight tracking-[-0.02em]">
                      {item.name}
                    </h3>
                    <p className="mt-1 text-[0.82rem] leading-6 text-stone-600">
                      {item.description}
                    </p>
                  </div>

                  <span className="shrink-0 font-serif text-lg text-terracotta-700">
                    {formatInr(item.priceInr)}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ))}

        <footer className="mt-12 border-t border-forest-900/10 pt-8">
          <p className="flex items-center gap-2 text-[0.78rem] leading-6 text-stone-500">
            <Leaf
              className="h-4 w-4 shrink-0 text-forest-600"
              strokeWidth={1.7}
              aria-hidden="true"
            />
            Green dot marks vegetarian dishes. The menu changes with the
            season.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/restaurant"
              className={buttonStyles({ variant: "primary", size: "lg" })}
            >
              Back to the eatery
              <ArrowUpRight
                className="h-4 w-4"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className={buttonStyles({ variant: "outline", size: "lg" })}
            >
              Visit us
            </Link>
          </div>
        </footer>
      </Container>
    </div>
  );
}
