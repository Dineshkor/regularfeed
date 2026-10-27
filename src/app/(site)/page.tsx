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
import Image from "next/image";
import Link from "next/link";

import { CategoryMotif } from "@/components/home/CategoryMotif";
import { Reveal } from "@/components/home/Reveal";
import { ShopHero } from "@/components/home/ShopHero";
import { ProductCard } from "@/components/shop/ProductCard";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  catalogCategories,
  catalogProducts,
  featuredProductSlugs,
  marqueeWords,
  type CatalogCategory,
  type CatalogProduct,
} from "@/lib/catalog";
import { dayPhotos } from "@/lib/eatery-media";
import { cn } from "@/lib/utils";

const categoryTints: Record<string, string> = {
  "hill-honey": "bg-saffron-200/70",
  "millets-pulses": "bg-forest-100",
  "spices-masalas": "bg-terracotta-300/40",
  "teas-beverages": "bg-ivory-200",
};

const steps: { icon: LucideIcon; title: string; description: string }[] = [
  {
    icon: ShoppingBag,
    title: "Fill your basket",
    description: "Browse the shelves and add what you need. No account, no password—just a basket.",
  },
  {
    icon: PenLine,
    title: "Check out in a minute",
    description: "Your name, phone, and address. That is all we ask, and your details stay with us.",
  },
  {
    icon: QrCode,
    title: "Pay by UPI, confirm on WhatsApp",
    description: "Scan the QR or tap to pay, then send the order to us on WhatsApp. We confirm by hand.",
  },
];

const trustItems: { icon: LucideIcon; title: string; description: string }[] = [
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
    <div aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {marqueeWords.map((word) => (
        <span key={word.en} className="flex items-center gap-10 whitespace-nowrap">
          <span className="text-[0.65rem] font-bold uppercase tracking-[0.24em] text-stone-500">{word.en}</span>
          <span className="font-hindi text-base leading-none text-terracotta-700">{word.hi}</span>
          <span className="h-1.5 w-1.5 rotate-45 bg-saffron-500/70" aria-hidden="true" />
        </span>
      ))}
    </div>
  );

  return (
    <div className="overflow-hidden border-y border-forest-900/10 bg-ivory-50 py-4">
      <div className="marquee-track flex w-max">{row(false)}{row(true)}</div>
    </div>
  );
}

function SectionHeader({ eyebrow, title, link }: { eyebrow: string; title: string; link?: { href: string; label: string } }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div className="max-w-2xl">
        <p className="eyebrow flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          {eyebrow}
        </p>
        <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl">{title}</h2>
      </div>
      {link ? (
        <Link href={link.href} className="group inline-flex items-center gap-2 pb-1 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700">
          {link.label}
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}

function CategoryCards() {
  return (
    <section id="pantry" aria-label="Shop by category" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader eyebrow="Four corners of the pantry" title="Choose how the hills come home." link={{ href: "/shop", label: "Browse all provisions" }} />
        </Reveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {catalogCategories.map((category: CatalogCategory, index) => {
            const count = catalogProducts.filter((product) => product.categorySlug === category.slug).length;
            return (
              <Reveal key={category.slug} delay={index * 0.06}>
                <Link href="/shop" className={cn("group relative flex h-full min-h-[21rem] flex-col justify-between overflow-hidden rounded-[1.6rem] border border-forest-900/10 p-6 transition-[transform,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-soft", categoryTints[category.slug])}>
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-forest-900/45">Shelf 0{index + 1}</span>
                    <CategoryMotif slug={category.slug} className="h-14 w-14 text-forest-800/65 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110" />
                  </div>
                  <div>
                    <p className="font-hindi text-sm text-terracotta-800">{category.nameHi}</p>
                    <h3 className="mt-1 font-serif text-[1.8rem] leading-[1.02] tracking-[-0.04em] text-forest-950">{category.name}</h3>
                    <p className="mt-3 text-[0.82rem] leading-6 text-stone-600">{category.blurb}</p>
                    <div className="mt-5 flex items-center justify-between border-t border-forest-900/15 pt-4">
                      <span className="text-[0.6rem] font-bold uppercase tracking-[0.16em] text-stone-500">{count} {count === 1 ? "provision" : "provisions"}</span>
                      <ArrowUpRight className="h-4 w-4 text-forest-800 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} aria-hidden="true" />
                    </div>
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

function FeaturedProducts() {
  const featured = featuredProductSlugs
    .map((slug) => catalogProducts.find((product) => product.slug === slug))
    .filter((product): product is CatalogProduct => Boolean(product));

  return (
    <section aria-label="Featured products" className="border-y border-forest-900/10 bg-ivory-50 py-20 sm:py-28">
      <Container>
        <Reveal>
          <SectionHeader eyebrow="This week's pantry" title="Picked for the journey home." link={{ href: "/shop", label: "Open the shop" }} />
        </Reveal>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((product, index) => (
            <Reveal key={product.slug} delay={(index % 4) * 0.06} className="h-full">
              <ProductCard product={product} index={index} />
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="mt-7 text-[0.78rem] leading-6 text-stone-500">Prices show the smallest pack. Stock and seasonal items change with the hills.</p>
        </Reveal>
      </Container>
    </section>
  );
}

function EateryInterlude() {
  return (
    <section aria-label="The Click Eatery" className="relative isolate flex min-h-[88svh] items-end overflow-hidden bg-forest-950 text-ivory-50">
      <Image src={dayPhotos.morning.src} alt={dayPhotos.morning.alt} fill sizes="100vw" quality={82} className="object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/55 to-forest-950/10" aria-hidden="true" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(14,29,22,0.55)_0%,transparent_65%)]" aria-hidden="true" />
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.15] mix-blend-overlay" aria-hidden="true" />

      <Container className="relative grid items-end gap-10 pb-16 pt-32 sm:pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:pb-24">
        <Reveal>
          <p className="eyebrow flex items-center gap-3 text-saffron-300">
            <span className="h-px w-9 bg-saffron-400/60" />
            Our table in the hills
          </p>
          <h2 className="mt-5 max-w-3xl font-serif text-[clamp(3.8rem,8vw,7rem)] leading-[0.84] tracking-[-0.06em]">
            The same hills.
            <span className="block pl-[0.42em] italic text-saffron-300">A table waiting.</span>
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-ivory-100/72">
            Good food. Great views. Better vibes. Stop for tandoori momos, a slow-cooked curry, and coffee with the valley in front of you.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/restaurant" className={buttonStyles({ variant: "saffron", size: "lg" })}>
              Step into the eatery
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href="/restaurant/menu" className={buttonStyles({ variant: "outline", size: "lg", className: "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950" })}>
              Explore the full menu
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="justify-self-start lg:justify-self-end">
          <div className="relative max-w-sm rounded-[1.5rem] border border-ivory-50/20 bg-forest-950/45 p-6 backdrop-blur-md sm:p-7">
            <div className="flex items-center justify-between">
              <p className="font-serif text-2xl italic tracking-[-0.03em]">The Click Eatery</p>
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-saffron-400/50">
                <span className="h-1.5 w-1.5 rounded-full bg-saffron-400" aria-hidden="true" />
              </span>
            </div>
            <p className="mt-3 text-[0.55rem] font-bold uppercase tracking-[0.22em] text-saffron-300">Shama Leeti Road · Bageshwar</p>
            <ul className="mt-5 divide-y divide-ivory-50/15 border-y border-ivory-50/15">
              {[
                ["Tandoori Momo", "Veg ₹130 · Chicken ₹170"],
                ["Burnt Chilli Garlic Noodles", "₹130"],
                ["Masala Chai", "₹50"],
              ].map(([name, price]) => (
                <li key={name} className="flex items-center justify-between gap-4 py-3 text-sm">
                  <span className="text-ivory-100/80">{name}</span>
                  <span className="shrink-0 font-serif text-saffron-300">{price}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-ivory-100/40">60+ dishes · searchable menu</p>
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
            Himalaya Products began as the family pantry in Shama—jars of honey for winter, mandua ground at the local chakki, rajma from fields we can point at from the road. Friends asked for a kilo here, a bottle there, and the post office did the rest.
          </p>
          <p className="mt-4 max-w-xl text-base leading-8 text-stone-600">
            Today the same kitchen packs your basket, and The Click Eatery feeds travellers who stop for the view. What reaches you is what we eat at home.
          </p>
          <Link href="/about" className="group mt-8 inline-flex items-center gap-2 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700">
            Read the whole story
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} aria-hidden="true" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-5 rounded-[2rem] border border-forest-900/10" aria-hidden="true" />
            <div className="rotate-2 rounded-3xl border border-dashed border-forest-900/25 bg-ivory-50 p-8 shadow-soft transition-transform duration-500 hover:rotate-0">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-serif text-2xl tracking-[-0.03em] text-forest-950">Himalaya Products</p>
                  <p className="mt-1 font-hindi text-sm text-terracotta-800">हिमालया प्रोडक्ट्स</p>
                </div>
                <span className="flex h-16 w-16 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-terracotta-600/50 text-terracotta-700" aria-hidden="true">
                  <span className="font-serif text-[0.65rem] font-bold uppercase tracking-[0.1em]">Shama</span>
                  <span className="text-[0.5rem] font-bold uppercase tracking-[0.14em]">Bageshwar</span>
                </span>
              </div>
              <div className="mt-6 space-y-2 border-t border-dashed border-forest-900/20 pt-5 text-[0.8rem] leading-6 text-stone-600">
                <p>Village post office · Shama</p>
                <p>District Bageshwar, Uttarakhand</p>
                <p className="text-stone-500">Packing days: mornings, after the mist lifts.</p>
              </div>
              <span className="absolute -right-3 -top-3 h-3 w-3 rounded-full bg-saffron-400" aria-hidden="true" />
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

function HowOrderingWorks() {
  return (
    <section aria-label="How ordering works" className="border-t border-forest-900/10 bg-ivory-50 py-20 sm:py-24">
      <Container>
        <Reveal><SectionHeader eyebrow="How ordering works" title="Three steps, no accounts." /></Reveal>
        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <li key={step.title} className="relative">
                <Reveal delay={index * 0.08}>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-6xl leading-none text-forest-900/15">0{index + 1}</span>
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-forest-900/15 bg-ivory-100 text-forest-800">
                      <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    {index < steps.length - 1 ? <span className="absolute right-0 top-7 hidden h-px w-[calc(100%-5rem)] border-t border-dashed border-forest-900/25 sm:block" aria-hidden="true" /> : null}
                  </div>
                  <h3 className="mt-5 font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950">{step.title}</h3>
                  <p className="mt-3 max-w-xs text-[0.88rem] leading-7 text-stone-600">{step.description}</p>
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
    <section aria-label="Why shop with us" className="relative overflow-hidden bg-forest-950 text-ivory-100">
      <div className="grain pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <Container className="relative py-10 sm:py-12">
        <h2 className="sr-only">Why shop with us</h2>
        <ul className="grid gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-ivory-50/10">
          {trustItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.title} className="flex gap-4 sm:px-8 sm:first:pl-0 sm:last:pr-0">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-saffron-400" strokeWidth={1.6} aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-ivory-50">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-6 text-ivory-200/60">{item.description}</p>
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
      <ShopHero />
      <MarqueeStrip />
      <CategoryCards />
      <FeaturedProducts />
      <EateryInterlude />
      <StorySection />
      <HowOrderingWorks />
      <TrustStrip />
    </>
  );
}
