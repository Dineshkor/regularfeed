import { ArrowUpRight, MapPin, Mountain } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

import { MenuExplorer } from "@/components/eatery/MenuExplorer";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { eateryMenu } from "@/lib/eatery-menu";
import { siteConfig } from "@/lib/site-config";

const dishCount = eateryMenu.reduce((total, category) => total + category.items.length, 0);

export const metadata: Metadata = {
  title: "Food & Beverage Menu",
  description: `Explore the complete menu at ${siteConfig.restaurantName}, Shama — snacks, momos, noodles, mains, desserts, tea, coffee, and cold beverages.`,
  alternates: { canonical: "/restaurant/menu" },
  openGraph: {
    title: `Food & Beverage Menu · ${siteConfig.restaurantName}`,
    description: "From a quick plate of momos to a slow mountain meal — explore the complete menu and prices.",
    url: "/restaurant/menu",
    type: "website",
  },
};

export default function RestaurantMenuPage() {
  return (
    <div className="bg-ivory-100 text-forest-950">
      <header className="relative overflow-hidden border-b border-forest-900/10 pb-16 pt-32 sm:pb-20 sm:pt-44">
        <div className="pointer-events-none absolute -right-24 top-16 h-80 w-80 rounded-full bg-saffron-300/25 blur-3xl" aria-hidden="true" />
        <Container className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow flex items-center gap-3 text-terracotta-700">
              <span className="h-px w-9 bg-terracotta-500/60" />
              {siteConfig.restaurantName} · Shama
            </p>
            <h1 className="mt-6 max-w-4xl font-serif text-[clamp(4rem,10vw,8.5rem)] leading-[0.78] tracking-[-0.065em]">
              The full
              <span className="block pl-[0.45em] italic text-terracotta-600">menu.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-stone-600">
              Road-trip classics, hill comfort food, and something warm for the view. {dishCount} dishes and drinks, all in one easy-to-search menu.
            </p>
          </div>
          <div className="max-w-xs border-l-2 border-saffron-500 pl-5 lg:mb-2">
            <Mountain className="h-6 w-6 text-forest-700" strokeWidth={1.3} aria-hidden="true" />
            <p className="mt-4 font-serif text-2xl leading-tight tracking-[-0.03em]">Good food. Great views. Better vibes.</p>
            <p className="mt-3 flex items-start gap-2 text-xs leading-6 text-stone-500">
              <MapPin className="mt-1 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Shama Leeti Road, Shama Kapkote, Bageshwar 263633
            </p>
          </div>
        </Container>
      </header>

      <MenuExplorer categories={eateryMenu} />

      <Container className="pb-24 pt-8">
        <footer className="flex flex-col gap-8 border-t border-forest-900/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-sm leading-7 text-stone-500">
            Availability can change with the day&apos;s supply. Ask the kitchen about today&apos;s preparation and ingredients.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/restaurant" className={buttonStyles({ variant: "primary", size: "lg" })}>
              Back to the eatery
              <ArrowUpRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
            <Link href="/contact" className={buttonStyles({ variant: "outline", size: "lg" })}>
              Plan your visit
            </Link>
          </div>
        </footer>
      </Container>
    </div>
  );
}
