import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Package,
  PenLine,
  QrCode,
  ShoppingBag,
  Truck,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";

import { CategoryMotif } from "@/components/home/CategoryMotif";
import { HeroSlider } from "@/components/home/HeroSlider";
import { ProductArt } from "@/components/home/ProductArt";
import { Reveal } from "@/components/home/Reveal";
import { QuickAddButton } from "@/components/shop/QuickAddButton";
import { Container } from "@/components/ui/Container";
import { buttonStyles } from "@/components/ui/Button";
import {
  catalogCategories,
  catalogProducts,
  defaultVariant,
  featuredProductSlugs,
  formatInr,
  marqueeWords,
  menuHighlights,
  stockLabel,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Card tints keyed by category slug — gives every shelf its own hue while
 * staying inside the palette.
 */
const categoryTints: Record<string, string> = {
  "hill-honey": "bg-saffron-200/60",
  "millets-pulses": "bg-forest-100",
  "spices-masalas": "bg-terracotta-300/40",
  "teas-beverages": "bg-ivory-200",
};

function productTint(categorySlug: string): string {
  return categoryTints[categorySlug] ?? "bg-ivory-200";
}

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShoppingBag,
    title: "Fill your basket",
    description:
      "Browse the shelves and add what you need. No account, no password — just a basket.",
  },
  {
    icon: PenLine,
    title: "Check out in a minute",
    description:
      "Your name, phone, and address. That is all we ask, and your details stay with us.",
  },
  {
    icon: QrCode,
    title: "Pay by UPI, confirm on WhatsApp",
    description:
      "Scan the QR or tap to pay, then send the order to us on WhatsApp. We confirm by hand.",
  },
];

const trustItems: {
  icon: LucideIcon;
  title: string;
  description: string;
}[] = [
  {
    icon: Package,
    title: "Packed in Shama",
    description: "Hill staples packed close to home before they travel.",
  },
  {
    icon: Truck,
    title: "Ships across India",
    description: "Delivery details are confirmed with you on WhatsApp.",
  },
  {
    icon: MessageCircle,
    title: "No account needed",
    description: "Guest checkout with UPI and a WhatsApp order summary.",
  },
];

function MarqueeStrip() {
  const row = (hidden: boolean) => (
    <div
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center gap-10 pr-10"
    >
      {marqueeWords.map((word) => (
        <span
          key={word.en}
          className="flex items-center gap-10 whitespace-nowrap"
        >
          <span className="text-[0.68rem] font-bold uppercase tracking-[0.24em] text-stone-500">
            {word.en}
          </span>
          <span className="font-hindi text-base leading-none text-terracotta-700">
            {word.hi}
          </span>
          <span
            className="h-1.5 w-1.5 rotate-45 bg-saffron-500/70"
            aria-hidden="true"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-forest-900/10 bg-ivory-50 py-4">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  link,
}: {
  eyebrow: string;
  title: string;
  link?: { href: string; label: string };
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-xl">
        <p className="eyebrow flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl">
          {title}
        </h2>
      </div>
      {link ? (
        <Link
          href={link.href}
          className="group inline-flex items-center gap-2 pb-1 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
        >
          {link.label}
          <ArrowRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </Link>
      ) : null}
    </div>
  );
}

function CategoryCards() {
  return (
    <section aria-label="Shop by category" className="py-20 sm:py-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="The shelves"
            title="Shop the shelves, jar by jar."
            link={{ href: "/shop", label: "All products" }}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {catalogCategories.map((category: CatalogCategory, index) => {
            const count = catalogProducts.filter(
              (product) => product.categorySlug === category.slug,
            ).length;

            return (
              <Reveal key={category.slug} delay={index * 0.06}>
                <Link
                  href="/shop"
                  className={cn(
                    "group flex h-full flex-col justify-between gap-14 rounded-3xl border border-forest-900/10 p-6 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-soft",
                    productTint(category.slug),
                  )}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-forest-900/45">
                      0{index + 1}
                    </span>
                    <CategoryMotif
                      slug={category.slug}
                      className="h-12 w-12 text-forest-800/70 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950">
                      {category.name}
                    </h3>
                    <p className="mt-1 font-hindi text-sm text-terracotta-800">
                      {category.nameHi}
                    </p>
                    <p className="mt-3 text-[0.83rem] leading-6 text-stone-600">
                      {category.blurb}
                    </p>
                    <p className="mt-4 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-stone-500">
                      {count} {count === 1 ? "item" : "items"} · Browse
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ProductCard({
  product,
  index,
}: {
  product: CatalogProduct;
  index: number;
}) {
  const variant = defaultVariant(product);
  const soldOut = variant.stockStatus === "out_of_stock";

  return (
    <Reveal delay={(index % 4) * 0.06} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-forest-900/10 bg-ivory-50 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-lift">
        <div
          className={cn(
            "relative h-48 border-b border-forest-900/10 p-6",
            productTint(product.categorySlug),
          )}
        >
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            {product.isSeasonal ? (
              <span className="rounded-full bg-saffron-400 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-forest-950">
                Seasonal
              </span>
            ) : null}
            {variant.stockStatus === "low" ? (
              <span className="rounded-full border border-forest-900/20 bg-ivory-50/85 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-stone-600">
                Low stock
              </span>
            ) : null}
            {soldOut ? (
              <span className="rounded-full border border-forest-900/20 bg-ivory-50/85 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-stone-600">
                Sold out
              </span>
            ) : null}
          </div>
          <ProductArt
            slug={product.slug}
            name={product.name}
            className="mx-auto h-full w-auto max-w-[190px] transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-serif text-[1.35rem] leading-tight tracking-[-0.03em] text-forest-950">
            {product.name}
          </h3>
          <p className="mt-0.5 font-hindi text-[0.8rem] text-stone-500">
            {product.nameHi}
          </p>
          <p className="mt-2.5 text-[0.83rem] leading-6 text-stone-600">
            {product.tagline}
          </p>

          <div className="mt-auto flex items-end justify-between gap-3 pt-5">
            <div>
              <p className="font-serif text-xl tracking-[-0.02em] text-forest-950">
                {formatInr(variant.priceInr)}
              </p>
              <p className="mt-0.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                {soldOut ? stockLabel(variant.stockStatus) : variant.label}
              </p>
            </div>
            <QuickAddButton
              variantId={variant.id}
              productName={product.name}
              stockStatus={variant.stockStatus}
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function FeaturedProducts() {
  const featured = featuredProductSlugs
    .map((slug) => catalogProducts.find((p) => p.slug === slug))
    .filter((product): product is CatalogProduct => Boolean(product));

  return (
    <section aria-label="Featured products" className="pb-20 sm:pb-24">
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="This week's pantry"
            title="Picked from the shelves."
            link={{ href: "/shop", label: "Open the shop" }}
          />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-[0.8rem] leading-6 text-stone-500">
            Prices shown are for the smallest pack. Stock and seasonal items
            change with the hills.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}

function RestaurantTeaser() {
  return (
    <section
      aria-label="The Click Eatery"
      className="relative isolate overflow-hidden bg-forest-950 text-ivory-100"
    >
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.1]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 h-96 w-96 rounded-full bg-saffron-500/15 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-saffron-300">
            <span className="h-px w-9 bg-saffron-400/60" />
            {siteConfig.restaurantName}
          </p>
          <h2 className="mt-5 font-serif text-5xl leading-[0.96] tracking-[-0.045em] text-ivory-50 sm:text-6xl">
            A short menu.
            <br />
            <span className="italic text-saffron-300">A long view.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-ivory-200/70">
            Our kitchen keeps it simple: parathas in the morning, momos when
            the road is busy, a thali that tastes like home. Eat slow, watch
            the valley, and take a jar of honey along.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/restaurant/menu"
              className={buttonStyles({ variant: "saffron", size: "lg" })}
            >
              See the full menu
              <ArrowUpRight
                className="h-4 w-4"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact"
              className={buttonStyles({
                variant: "outline",
                size: "lg",
                className:
                  "border-ivory-50/30 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
              })}
            >
              Plan a visit
            </Link>
          </div>

          <p className="mt-8 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ivory-200/45">
            Timings and directions on the visit page
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-3xl border border-ivory-50/10 bg-ivory-50 p-6 text-forest-950 shadow-lift sm:p-8">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow text-terracotta-700">Today at the table</p>
              <span className="rounded-full border border-forest-900/15 px-3 py-1 text-[0.6rem] font-bold uppercase tracking-[0.14em] text-stone-500">
                Sample menu
              </span>
            </div>
            <ul className="mt-6 divide-y divide-forest-900/10">
              {menuHighlights.map((item) => (
                <li key={item.name} className="flex items-baseline gap-3 py-4">
                  <span
                    className={
                      item.isVeg
                        ? "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-forest-600"
                        : "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border border-terracotta-700"
                    }
                    role="img"
                    aria-label={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
                  >
                    <span
                      className={cn(
                        "h-1.5 w-1.5 rounded-full",
                        item.isVeg ? "bg-forest-600" : "bg-terracotta-700",
                      )}
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="font-serif text-lg leading-tight tracking-[-0.02em]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[0.78rem] leading-5 text-stone-500">
                      {item.note}
                    </p>
                  </div>
                  <span
                    className="ml-auto shrink-0 font-serif text-lg text-terracotta-700"
                    aria-label={`Price ${formatInr(item.priceInr)}`}
                  >
                    {formatInr(item.priceInr)}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href="/restaurant/menu"
              className="group mt-2 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
            >
              Full menu
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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

function StorySection() {
  return (
    <section aria-label="Our story" className="py-20 sm:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-terracotta-700">
            <span className="h-px w-9 bg-terracotta-500/60" />
            From our village
          </p>
          <h2 className="mt-5 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl">
            A family shop, a hillside kitchen, and food that{" "}
            <span className="italic text-terracotta-600">travelled well.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-stone-600">
            Himalaya Products began as the family pantry in Shama — jars of
            honey for winter, mandua ground at the local chakki, rajma from
            fields we can point at from the road. Friends asked for a kilo
            here, a bottle there, and the post office did the rest.
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-stone-600">
            Today the same kitchen packs your basket, and The Click Eatery
            feeds travellers who stop for the view. What reaches you is what we
            eat at home.
          </p>
          <Link
            href="/about"
            className="group mt-8 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
          >
            Read the whole story
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-sm">
            <div className="rotate-2 rounded-3xl border border-dashed border-forest-900/25 bg-ivory-50 p-8 shadow-soft transition-transform duration-300 hover:rotate-0">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-serif text-2xl tracking-[-0.03em] text-forest-950">
                    Himalaya Products
                  </p>
                  <p className="mt-1 font-hindi text-sm text-terracotta-800">
                    हिमालया प्रोडक्ट्स
                  </p>
                </div>
                <span
                  className="flex h-16 w-16 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-terracotta-600/50 text-terracotta-700"
                  aria-hidden="true"
                >
                  <span className="font-serif text-[0.65rem] font-bold uppercase tracking-[0.1em]">
                    Shama
                  </span>
                  <span className="text-[0.5rem] font-bold uppercase tracking-[0.14em]">
                    Bageshwar
                  </span>
                </span>
              </div>
              <div className="mt-6 space-y-2 border-t border-dashed border-forest-900/20 pt-5 text-[0.8rem] leading-6 text-stone-600">
                <p>Village post office · Shama</p>
                <p>District Bageshwar, Uttarakhand</p>
                <p className="text-stone-500">
                  Packing days: mornings, after the mist lifts.
                </p>
              </div>
              <span
                className="absolute -right-3 -top-3 h-3 w-3 rounded-full bg-saffron-400"
                aria-hidden="true"
              />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function HowOrderingWorks() {
  return (
    <section
      aria-label="How ordering works"
      className="border-t border-forest-900/10 bg-ivory-50 py-20 sm:py-24"
    >
      <Container>
        <Reveal>
          <SectionHeader
            eyebrow="How ordering works"
            title="Three steps, no accounts."
          />
        </Reveal>

        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <li key={step.title} className="relative">
                <Reveal delay={index * 0.08}>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-6xl leading-none text-forest-900/15">
                      0{index + 1}
                    </span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-forest-900/15 bg-ivory-100 text-forest-800">
                      <Icon
                        className="h-5 w-5"
                        strokeWidth={1.7}
                        aria-hidden="true"
                      />
                    </span>
                    {index < steps.length - 1 ? (
                      <span
                        className="absolute right-0 top-7 hidden h-px w-[calc(100%-5rem)] border-t border-dashed border-forest-900/25 sm:block"
                        aria-hidden="true"
                      />
                    ) : null}
                  </div>
                  <h3 className="mt-5 font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xs text-[0.88rem] leading-7 text-stone-600">
                    {step.description}
                  </p>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}

function TrustStrip() {
  return (
    <section
      aria-label="Why shop with us"
      className="relative overflow-hidden bg-forest-950 text-ivory-100"
    >
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
      />
      <Container className="relative py-10 sm:py-12">
        <h2 className="sr-only">Why shop with us</h2>
        <ul className="grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ivory-50/10">
          {trustItems.map((item) => {
            const Icon = item.icon;

            return (
              <li
                key={item.title}
                className="flex gap-4 sm:px-8 sm:first:pl-0 sm:last:pr-0"
              >
                <Icon
                  className="mt-0.5 h-5 w-5 shrink-0 text-saffron-400"
                  strokeWidth={1.6}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-ivory-50">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-6 text-ivory-200/60">
                    {item.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <MarqueeStrip />
      <CategoryCards />
      <FeaturedProducts />
      <RestaurantTeaser />
      <StorySection />
      <HowOrderingWorks />
      <TrustStrip />
    </>
  );
}
