import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { SeasonFieldNotes } from "@/components/about/SeasonFieldNotes";
import { Reveal } from "@/components/home/Reveal";
import { ProductArt } from "@/components/home/ProductArt";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import {
  defaultVariant,
  formatInr,
  type CatalogProduct,
} from "@/lib/catalog";
import { getCatalog } from "@/lib/catalog-source";
import { dayPhotos, galleryPhotos } from "@/lib/eatery-media";

export const metadata: Metadata = {
  title: "Our story",
  description:
    "The village, the pantry, and the table: how Himalaya Products and The Click Eatery grew from one family pantry in Shama, Bageshwar.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Our story — the village, the pantry, the table",
    description:
      "One family pantry in Shama, Bageshwar: hill provisions packed by hand, and a small eatery with the valley in front of it.",
    url: "/about",
    type: "website",
  },
};

const heroPhoto = galleryPhotos.find((photo) =>
  photo.src.endsWith("photo-03.jpg"),
);
const villagePhoto = galleryPhotos.find((photo) =>
  photo.src.endsWith("photo-11.jpg"),
);

const waypoints = [
  { href: "#village", label: "The village", note: "Shama, above Bageshwar" },
  { href: "#pantry", label: "The pantry", note: "Honey, mandua, rajma, timur" },
  { href: "#table", label: "The table", note: "The Click Eatery" },
];

const shelfSlugs = ["wild-forest-honey", "pahadi-rajma", "timur-pepper"];

function pickShelfProducts(products: CatalogProduct[]): CatalogProduct[] {
  const preferred = shelfSlugs
    .map((slug) => products.find((product) => product.slug === slug))
    .filter((product): product is CatalogProduct => product !== undefined);

  if (preferred.length >= 3) return preferred.slice(0, 3);

  const fillers = products.filter(
    (product) => !preferred.some((picked) => picked.id === product.id),
  );

  return [...preferred, ...fillers].slice(0, 3);
}

const packingRows = [
  ["Small batches", "Packed by hand, around the season"],
  ["Hill origin", "Honey, millets, pulses, spices, tea"],
  ["One kitchen", "The shop and The Click Eatery"],
  ["Confirmed by hand", "Stock and delivery before dispatch"],
];

const promises = [
  {
    title: "Small batches",
    description: "Packed by hand, around the season.",
  },
  {
    title: "Hill origin",
    description: "Honey, millets, pulses, spices, and tea.",
  },
  {
    title: "One kitchen",
    description: "The shop and The Click Eatery share it.",
  },
  {
    title: "Confirmed by hand",
    description: "Stock and delivery before dispatch.",
  },
];

function WaypointStrip() {
  return (
    <nav
      aria-label="Story chapters"
      className="border-y border-forest-900/10 bg-ivory-50"
    >
      <Container>
        <ol className="grid divide-y divide-forest-900/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {waypoints.map((waypoint, index) => (
            <li key={waypoint.href}>
              <Link
                href={waypoint.href}
                className="group flex items-start gap-4 py-5 sm:px-6 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="font-serif text-2xl leading-none text-forest-900/25">
                  0{index + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-serif text-xl leading-none tracking-[-0.03em] text-forest-950">
                    {waypoint.label}
                  </span>
                  <span className="mt-2 block text-[0.72rem] leading-5 text-stone-500">
                    {waypoint.note}
                  </span>
                </span>
                <ArrowDown
                  className="mt-1 h-4 w-4 text-forest-800/40 transition-all duration-200 group-hover:translate-y-0.5 group-hover:text-terracotta-700 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-visible:opacity-100"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ol>
      </Container>
    </nav>
  );
}

function Chapter({
  id,
  number,
  kicker,
  title,
  copy,
  children,
}: {
  id: string;
  number: string;
  kicker: string;
  title: string;
  copy: string;
  children: ReactNode;
}) {
  return (
    <article id={id} className="scroll-mt-28">
      <div className="flex items-center gap-4">
        <span className="font-serif text-5xl leading-none text-forest-900/15">
          {number}
        </span>
        <p className="eyebrow text-terracotta-700">{kicker}</p>
        <span className="h-px flex-1 bg-forest-900/10" aria-hidden="true" />
      </div>
      <h3 className="mt-5 font-serif text-3xl leading-[1.04] tracking-[-0.04em] text-forest-950 sm:text-4xl">
        {title}
      </h3>
      <p className="mt-4 max-w-xl text-[0.95rem] leading-8 text-stone-600">
        {copy}
      </p>
      <div className="mt-7">{children}</div>
    </article>
  );
}

function PantryShelf({ products }: { products: CatalogProduct[] }) {
  if (!products.length) return null;

  return (
    <div className="rounded-[1.6rem] border border-forest-900/10 bg-ivory-50 p-5 sm:p-6">
      <div className="flex items-center justify-between gap-4">
        <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-stone-500">
          From the shelf · Himalaya Products
        </p>
        <span className="h-1.5 w-1.5 rounded-full bg-saffron-400" aria-hidden="true" />
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3">
        {products.map((product, index) => {
          const tint = ["bg-saffron-200/70", "bg-terracotta-300/40", "bg-forest-100"][index];
          const variant = defaultVariant(product);

          return (
            <Link
              key={product.slug}
              href="/shop"
              className={`group flex flex-col rounded-xl border border-forest-900/10 ${tint} p-3 transition-transform duration-300 hover:-translate-y-1`}
            >
              <span className="flex h-20 items-center justify-center sm:h-24">
                <ProductArt
                  slug={product.slug}
                  name={product.name}
                  className="h-full w-auto py-2"
                />
              </span>
              <span className="mt-2 font-serif text-[0.9rem] leading-tight tracking-[-0.02em] text-forest-950">
                {product.name}
              </span>
              <span className="mt-0.5 font-hindi text-[0.6rem] text-terracotta-800">
                {product.nameHi}
              </span>
              <span className="mt-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-stone-500">
                {variant.label} · {formatInr(variant.priceInr)}
              </span>
            </Link>
          );
        })}
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 border-t border-forest-900/15 pt-4">
        <span className="text-[0.6rem] font-bold uppercase tracking-[0.14em] text-stone-500">
          Small batches, packed in Shama
        </span>
        <Link
          href="/shop"
          className="group inline-flex items-center gap-1.5 text-[0.65rem] font-bold uppercase tracking-[0.14em] text-forest-800 transition-colors hover:text-terracotta-700"
        >
          Open the shop
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}

export default async function AboutPage() {
  const { products } = await getCatalog();
  const shelfProducts = pickShelfProducts(products);

  return (
    <div className="bg-ivory-100 text-forest-950">
      <header className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-20 sm:pt-36">
        <div
          className="grain pointer-events-none absolute inset-0 opacity-[0.14]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-32 -top-24 h-[34rem] w-[34rem] rounded-full bg-saffron-300/25 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          aria-hidden="true"
        >
          <div className="absolute -left-[18%] top-[18%] h-[34rem] w-[34rem] rounded-full border border-forest-900/10" />
          <div className="absolute -left-[10%] top-[30%] h-[22rem] w-[22rem] rounded-full border border-forest-900/10" />
        </div>

        <Container className="relative grid items-end gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div className="pb-2">
            <p className="hero-reveal eyebrow flex items-center gap-3 text-terracotta-700">
              <span className="h-px w-9 bg-terracotta-500/60" />
              Our story · Shama, Bageshwar
            </p>
            <h1 className="hero-reveal mt-6 font-serif text-[clamp(3.6rem,7.6vw,6.4rem)] leading-[0.85] tracking-[-0.055em] text-forest-950">
              The village,
              <span className="block">the pantry,</span>
              <span className="block pl-[0.35em] italic text-terracotta-600">
                the table.
              </span>
            </h1>
            <p className="hero-reveal mt-7 max-w-lg text-base leading-8 text-stone-600">
              Himalaya Products began as the family pantry in Shama. The Click
              Eatery is the same kitchen with the door open and the valley in
              front of it. One family, three places to meet us.
            </p>
            <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="#village"
                className={buttonStyles({ variant: "primary", size: "lg" })}
              >
                Read the story
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                className={buttonStyles({ variant: "outline", size: "lg" })}
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                Shop the pantry
              </Link>
            </div>
            <p className="hero-reveal mt-10 flex items-center gap-2.5 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-stone-500">
              <MapPin className="h-4 w-4 text-terracotta-600" strokeWidth={1.7} aria-hidden="true" />
              Shama · Bageshwar · Uttarakhand
            </p>
          </div>

          <div
            className="hero-reveal relative mx-auto w-full max-w-sm"
            style={{ animationDelay: "140ms" }}
          >
            <div
              className="absolute -inset-4 rounded-[2rem] border border-forest-900/10"
              aria-hidden="true"
            />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] border border-forest-900/10 shadow-lift">
              {heroPhoto ? (
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 26rem, 90vw"
                  quality={82}
                  className="object-cover object-[50%_44%]"
                />
              ) : null}
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-950/80 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute inset-x-5 bottom-4 flex items-center justify-between gap-3 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-ivory-100/80">
                <span>The eatery above the clouds</span>
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-saffron-400" aria-hidden="true" />
              </p>
            </div>
            <span className="absolute -left-4 top-6 -rotate-6 rounded-full border-2 border-terracotta-600/50 bg-ivory-50 px-4 py-2 font-serif text-sm italic text-terracotta-700 shadow-soft">
              शमा · 1,000 m
            </span>
          </div>
        </Container>
      </header>

      <WaypointStrip />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                <span className="h-px w-9 bg-terracotta-500/60" />
                Three addresses
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl">
                The same hills,{" "}
                <span className="italic text-terracotta-600">
                  told plainly.
                </span>
              </h2>
              <p className="mt-5 max-w-sm text-[0.9rem] leading-7 text-stone-600">
                No middlemen stories, no invented history. A village, a pantry
                table, and a kitchen with a view.
              </p>
              <div className="mt-8 flex items-center gap-3" aria-hidden="true">
                <span className="h-px w-12 bg-forest-900/20" />
                <span className="h-1.5 w-1.5 rotate-45 bg-terracotta-500/70" />
              </div>
            </Reveal>
          </div>

          <div className="space-y-16 sm:space-y-24">
            <Reveal>
              <Chapter
                id="village"
                number="01"
                kicker="The village"
                title="Shama, where the road bends."
                copy="Shama sits above the Bageshwar valley, where the road narrows and the air changes. Mornings come in as mist; by afternoon the far ridge pulls into focus. The family home, the packing table, and the kitchen are all here — along with the fields and forest that fill the pantry."
              >
                <div className="relative overflow-hidden rounded-3xl border border-forest-900/10">
                  {villagePhoto ? (
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={villagePhoto.src}
                        alt={villagePhoto.alt}
                        fill
                        sizes="(min-width: 1024px) 42rem, 100vw"
                        quality={82}
                        className="object-cover object-[50%_55%]"
                      />
                    </div>
                  ) : null}
                  <p className="absolute bottom-3 left-3 rounded-full border border-ivory-50/25 bg-forest-950/60 px-3.5 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-ivory-100 backdrop-blur-sm">
                    Marigolds by the deck
                  </p>
                </div>
              </Chapter>
            </Reveal>

            <Reveal>
              <Chapter
                id="pantry"
                number="02"
                kicker="The pantry"
                title="Honey, mandua, rajma, timur."
                copy="The shop began with the family pantry. Honey from the forest ridges, mandua ground at the local chakki, rajma from fields we can point at from the road. Friends asked for a kilo here and a bottle there, and the post office did the rest. Today the same table packs every order in small batches."
              >
                <PantryShelf products={shelfProducts} />
              </Chapter>
            </Reveal>

            <Reveal>
              <Chapter
                id="table"
                number="03"
                kicker="The table"
                title="Food with the valley in front of it."
                copy="The Click Eatery is that kitchen with the door open: momos, thalis, noodles, and chai, served at wooden tables with the valley in front of them. Travellers stop for the view and stay for lunch. Locals come for the same food we eat at home."
              >
                <div className="relative overflow-hidden rounded-3xl border border-forest-900/10">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src={dayPhotos.afternoon.src}
                      alt={dayPhotos.afternoon.alt}
                      fill
                      sizes="(min-width: 1024px) 42rem, 100vw"
                      quality={82}
                      className="object-cover object-[50%_58%]"
                    />
                  </div>
                  <p className="absolute bottom-3 left-3 rounded-full border border-ivory-50/25 bg-forest-950/60 px-3.5 py-1.5 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-ivory-100 backdrop-blur-sm">
                    Lunch, laid out on the long table
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
                  <Link
                    href="/restaurant"
                    className="group inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
                  >
                    <UtensilsCrossed className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    Meet the eatery
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                  <Link
                    href="/restaurant/menu"
                    className="group inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-stone-500 transition-colors hover:text-terracotta-700"
                  >
                    Read the menu
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} aria-hidden="true" />
                  </Link>
                </div>
              </Chapter>
            </Reveal>
          </div>
        </Container>
      </section>

      <section
        aria-label="What we eat at home"
        className="relative overflow-hidden bg-forest-950 py-20 text-ivory-50 sm:py-24"
      >
        <div
          className="grain pointer-events-none absolute inset-0 opacity-[0.1]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-saffron-500/10 blur-3xl"
          aria-hidden="true"
        />
        <Container className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <Reveal>
            <p className="font-serif text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.04] tracking-[-0.045em]">
              What reaches your kitchen is{" "}
              <span className="italic text-saffron-300">
                what we eat at home.
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.08} className="lg:justify-self-end">
            <p className="max-w-xs text-[0.9rem] leading-7 text-ivory-100/65">
              One family pantry in Shama, two ways to meet it: the shop, and
              the table with a view.
            </p>
            <Link
              href="/restaurant"
              className="group mt-5 inline-flex items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.18em] text-saffron-300 transition-colors hover:text-saffron-200"
            >
              Step into The Click Eatery
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </Link>
          </Reveal>
        </Container>
      </section>

      <SeasonFieldNotes />

      <section className="py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-terracotta-700">
              <span className="h-px w-9 bg-terracotta-500/60" />
              The packing table
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl">
              Packed the way we pack{" "}
              <span className="italic text-terracotta-600">for family.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-8 text-stone-600">
              Everything leaves from the same table in Shama, whether it is a
              jar of honey or a kilo of rajma. Small batches, seasonal stock,
              and a name on every order. When something runs out, we tell you —
              we don&apos;t substitute quietly.
            </p>
            <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {promises.map((promise) => (
                <li key={promise.title} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-forest-900/20 bg-ivory-50 text-terracotta-700">
                    <Check className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold text-forest-950">
                      {promise.title}
                    </span>
                    <span className="mt-0.5 block text-[0.78rem] leading-6 text-stone-500">
                      {promise.description}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              <Link
                href="/shop"
                className="group inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
              >
                Browse the pantry
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} aria-hidden="true" />
              </Link>
              <Link
                href="/shipping-returns"
                className="group inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.16em] text-stone-500 transition-colors hover:text-terracotta-700"
              >
                How delivery works
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.8} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative mx-auto max-w-md -rotate-1.5 rounded-[1.4rem] border border-forest-900/15 bg-ivory-50 p-6 shadow-soft sm:p-8">
              <div
                className="pointer-events-none absolute inset-3 rounded-xl border border-dashed border-forest-900/15"
                aria-hidden="true"
              />
              <div className="relative">
                <div className="flex items-start justify-between gap-4 border-b border-dashed border-forest-900/25 pb-4">
                  <div>
                    <p className="font-serif text-2xl leading-none tracking-[-0.03em] text-forest-950">
                      Himalaya Products
                    </p>
                    <p className="mt-1.5 text-[0.58rem] font-bold uppercase tracking-[0.18em] text-stone-500">
                      Packing slip · Shama
                    </p>
                  </div>
                  <span className="rounded-full border border-forest-900/20 px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.16em] text-stone-500">
                    No. 001
                  </span>
                </div>

                <dl className="mt-1 divide-y divide-dashed divide-forest-900/15">
                  {packingRows.map(([title, detail], index) => (
                    <div
                      key={title}
                      className="flex items-start justify-between gap-4 py-3.5"
                    >
                      <dt className="flex items-baseline gap-3 text-[0.82rem] font-semibold text-forest-950">
                        <span className="text-[0.58rem] font-bold tracking-[0.16em] text-stone-400">
                          0{index + 1}
                        </span>
                        {title}
                      </dt>
                      <dd className="max-w-[11rem] text-right text-[0.7rem] leading-5 text-stone-500">
                        {detail}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-4 flex items-end justify-between gap-4 border-t border-dashed border-forest-900/25 pt-4">
                  <div>
                    <p className="text-[0.55rem] font-bold uppercase tracking-[0.18em] text-stone-500">
                      Ships across India
                    </p>
                    <p className="mt-1 font-serif text-lg italic tracking-[-0.02em] text-forest-950">
                      Packed by hand in Shama.
                    </p>
                  </div>
                  <span className="flex h-16 w-16 shrink-0 -rotate-6 flex-col items-center justify-center rounded-full border-2 border-terracotta-600/50 text-terracotta-700">
                    <span className="font-serif text-[0.6rem] font-bold uppercase tracking-[0.08em]">
                      Shama
                    </span>
                    <span className="text-[0.45rem] font-bold uppercase tracking-[0.12em]">
                      Bageshwar
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-forest-900/10 bg-ivory-50 py-20 sm:py-24">
        <Container>
          <div className="relative overflow-hidden rounded-[2rem] bg-terracotta-700 px-7 py-12 text-ivory-50 sm:px-12 sm:py-16">
            <div className="grain absolute inset-0 opacity-[0.16]" aria-hidden="true" />
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <div>
                <p className="eyebrow text-saffron-200">Two doors</p>
                <h2 className="mt-4 max-w-2xl font-serif text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl">
                  Come for the pantry.{" "}
                  <span className="italic text-saffron-200">
                    Stay for the table.
                  </span>
                </h2>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Link
                  href="/shop"
                  className={buttonStyles({ variant: "saffron", size: "lg" })}
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Shop the pantry
                </Link>
                <Link
                  href="/restaurant"
                  className={buttonStyles({
                    variant: "outline",
                    size: "lg",
                    className:
                      "border-ivory-50/40 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
                  })}
                >
                  Visit the eatery
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
