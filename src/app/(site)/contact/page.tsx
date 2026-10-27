import {
  ArrowRight,
  ArrowUpRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Mountain,
  Navigation,
  PackageCheck,
  Phone,
  ShoppingBag,
  Sun,
  Truck,
  Wind,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { ContactNoteForm } from "@/components/contact/ContactNoteForm";
import { RouteSketch } from "@/components/contact/RouteSketch";
import { Reveal } from "@/components/home/Reveal";
import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { formatInr, menuHighlights } from "@/lib/catalog";
import { dayPhotos } from "@/lib/eatery-media";
import { getBusinessEnv } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl, mapsSearchUrl } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Visit us",
  description:
    "Directions to The Click Eatery on Shama Leeti Road, Bageshwar — what to order first, how the family pantry ships provisions across India, and how to leave a note for the family.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Visit The Click Eatery — Shama, Bageshwar",
    description:
      "Find the deck above the Bageshwar valley, and the pantry that travels home with you.",
    url: "/contact",
    type: "website",
  },
};

const addressLines = [
  siteConfig.addressLine,
  `Bageshwar, Uttarakhand ${siteConfig.postalCode}`,
];
const mapsQuery = `${siteConfig.restaurantName}, ${siteConfig.addressLine}, Bageshwar, Uttarakhand ${siteConfig.postalCode}`;

const routeSteps = [
  {
    title: "Start in Bageshwar",
    description:
      "Take the Kapkote road out of town and follow the valley.",
  },
  {
    title: "Climb to Shama",
    description:
      "Turn onto the Shama Leeti road. The valley opens behind you as you climb.",
  },
  {
    title: "Ask for the deck",
    description:
      "Look for the marigolds and the sign; the entrance is off the road, with parking by the wall.",
  },
];

const visitNotes = [
  {
    icon: Sun,
    title: "Afternoon light",
    description:
      "The deck is at its best as the valley clears in the afternoon.",
  },
  {
    icon: Wind,
    title: "Carry a layer",
    description:
      "Shama sits high above the valley; the air cools quickly once the sun drops.",
  },
  {
    icon: Mountain,
    title: "Seats with a view",
    description:
      "Window and deck tables go first. Come early if the view is the point.",
  },
];

const orderSteps: {
  icon: typeof PackageCheck;
  title: string;
  description: string;
}[] = [
  {
    icon: PackageCheck,
    title: "Packed in Shama",
    description: "Small batches, labelled by hand.",
  },
  {
    icon: Truck,
    title: "Ships across India",
    description: "Courier and post, wherever the road ends.",
  },
  {
    icon: MessageCircle,
    title: "Confirmed by hand",
    description: "Stock and delivery checked before dispatch.",
  },
];

function VisitActions({
  mapsHref,
  whatsappHref,
  phoneHref,
}: {
  mapsHref: string;
  whatsappHref: string | null;
  phoneHref: string | null;
}): ReactNode {
  return (
    <div className="hero-reveal mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap" style={{ animationDelay: "200ms" }}>
      <a
        href={mapsHref}
        target="_blank"
        rel="noopener noreferrer"
        className={buttonStyles({ variant: "saffron", size: "lg" })}
      >
        <Navigation className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
        Get directions
      </a>
      {whatsappHref ? (
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles({
            variant: "outline",
            size: "lg",
            className:
              "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
          })}
        >
          <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          WhatsApp us
        </a>
      ) : null}
      {phoneHref ? (
        <a
          href={phoneHref}
          className={buttonStyles({
            variant: "outline",
            size: "lg",
            className:
              "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
          })}
        >
          <Phone className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          Call us
        </a>
      ) : null}
      <Link
        href="/restaurant/menu"
        className={buttonStyles({
          variant: "outline",
          size: "lg",
          className:
            "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
        })}
      >
        See the menu
      </Link>
    </div>
  );
}

export default function ContactPage() {
  const business = getBusinessEnv();
  const whatsappHref = buildWhatsAppUrl(
    business.WHATSAPP_NUMBER,
    "Hello! I would like to visit The Click Eatery. Could you share today's timings and whether the deck is open?",
  );
  const phoneHref = business.BUSINESS_PHONE
    ? `tel:${business.BUSINESS_PHONE.replace(/[^\d+]/g, "")}`
    : null;
  const mapsHref = business.GOOGLE_MAPS_URL ?? mapsSearchUrl(mapsQuery);

  return (
    <div className="bg-ivory-100 text-forest-950">
      <header className="relative isolate overflow-hidden bg-forest-950 pb-16 pt-28 text-ivory-50 sm:pb-24 sm:pt-36">
        <div className="absolute inset-0 opacity-[0.32]" aria-hidden="true">
          <div className="absolute -left-[25%] top-[10%] h-[42rem] w-[42rem] rounded-full border border-saffron-300/25" />
          <div className="absolute -left-[12%] top-[22%] h-[30rem] w-[30rem] rounded-full border border-ivory-100/15" />
          <div className="absolute -right-40 -top-48 h-[42rem] w-[42rem] rounded-full bg-terracotta-500/25 blur-3xl" />
        </div>
        <div
          className="grain pointer-events-none absolute inset-0 opacity-[0.16] mix-blend-overlay"
          aria-hidden="true"
        />

        <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="hero-reveal eyebrow flex items-center gap-3 text-saffron-300">
              <span className="h-px w-10 bg-saffron-400/70" />
              Visit · Shama, Bageshwar
            </p>
            <h1 className="hero-reveal mt-7 font-serif text-[clamp(4rem,9vw,7.5rem)] leading-[0.8] tracking-[-0.06em]">
              Come up
              <span className="block pl-[0.45em] italic text-saffron-300">
                the hill.
              </span>
            </h1>
            <p
              className="hero-reveal mt-8 max-w-lg text-base leading-8 text-ivory-100/75"
              style={{ animationDelay: "120ms" }}
            >
              The Click Eatery sits on Shama Leeti Road, above the Bageshwar
              valley. Momos, thalis, noodles, chai — and a deck with the long
              view.
            </p>

            <VisitActions
              mapsHref={mapsHref}
              whatsappHref={whatsappHref}
              phoneHref={phoneHref}
            />

            <div className="hero-reveal mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ivory-50/15 pt-5 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-ivory-100/55">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-saffron-300" strokeWidth={1.7} aria-hidden="true" />
                Open daily through the day
              </span>
              <span className="hidden h-1 w-1 rounded-full bg-ivory-100/30 sm:block" aria-hidden="true" />
              <span>Hours confirmed before you travel</span>
            </div>

            {!whatsappHref && !phoneHref ? (
              <p className="hero-reveal mt-5 max-w-md text-[0.72rem] leading-5 text-ivory-100/45" style={{ animationDelay: "280ms" }}>
                Our phone and WhatsApp lines are being confirmed. Until then,{" "}
                <a
                  href="#write"
                  className="text-ivory-100/75 underline decoration-saffron-400/40 underline-offset-2 transition-colors hover:text-ivory-50"
                >
                  leave a note
                </a>{" "}
                or let Maps bring you to the door.
              </p>
            ) : null}
          </div>

          <div className="hero-reveal relative mx-auto w-full max-w-sm" style={{ animationDelay: "160ms" }}>
            <div
              className="absolute -inset-4 rounded-[2rem] border border-ivory-50/15"
              aria-hidden="true"
            />
            <span className="absolute -right-3 -top-4 z-10 rotate-3 rounded-full bg-saffron-400 px-4 py-2 font-serif text-sm italic text-forest-950 shadow-lift">
              Ask for the deck.
            </span>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.8rem] border border-ivory-50/15 shadow-lift">
              <Image
                src={dayPhotos.evening.src}
                alt={dayPhotos.evening.alt}
                fill
                loading="eager"
                sizes="(min-width: 1024px) 24rem, 90vw"
                quality={82}
                className="object-cover object-[50%_45%]"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/10 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-xl border border-ivory-50/20 bg-forest-950/55 p-4 backdrop-blur-sm">
                <p className="font-serif text-lg leading-none tracking-[-0.02em]">
                  The Click Eatery
                </p>
                <p className="mt-1.5 text-[0.55rem] font-bold uppercase tracking-[0.18em] text-saffron-300">
                  A Himalaya Products table
                </p>
                <p className="mt-2 text-[0.7rem] leading-5 text-ivory-100/65">
                  {addressLines[0]}
                  <br />
                  {addressLines[1]}
                </p>
              </div>
            </div>
          </div>
        </Container>
      </header>

      <section id="directions" className="scroll-mt-24 py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                <span className="h-px w-9 bg-terracotta-500/60" />
                Getting here
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-5xl">
                The road{" "}
                <span className="italic text-terracotta-600">up.</span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-8 text-stone-600">
                From Bageshwar, follow the valley to Kapkote, turn off for
                Shama Leeti, and climb. The eatery is the building with the
                deck, the marigolds, and the long view.
              </p>

              <ol className="mt-9 space-y-6">
                {routeSteps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-forest-900/20 bg-ivory-50 font-serif text-sm text-forest-800">
                      0{index + 1}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-forest-950">
                        {step.title}
                      </h3>
                      <p className="mt-1 max-w-sm text-[0.83rem] leading-6 text-stone-500">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="mt-9 rounded-2xl border border-forest-900/10 bg-ivory-50 p-5">
                <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-stone-500">
                  The address
                </p>
                <address className="mt-2 not-italic">
                  <p className="font-serif text-lg leading-tight tracking-[-0.02em] text-forest-950">
                    The Click Eatery
                  </p>
                  <p className="mt-1.5 text-[0.82rem] leading-6 text-stone-600">
                    {addressLines[0]}
                    <br />
                    {addressLines[1]}
                  </p>
                </address>
                <a
                  href={mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-4 inline-flex items-center gap-1.5 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
                >
                  Open in Google Maps
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <RouteSketch />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-forest-900/10 bg-ivory-50 py-16 sm:py-20">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-5">
              <div>
                <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                  <span className="h-px w-9 bg-terracotta-500/60" />
                  A few notes
                </p>
                <h2 className="mt-4 font-serif text-3xl leading-[1.04] tracking-[-0.04em] text-forest-950 sm:text-4xl">
                  Before you come.
                </h2>
              </div>
              <p className="max-w-xs text-[0.8rem] leading-6 text-stone-500">
                No tickets, no booking app. Just the road, the kitchen, and
                whatever the weather is doing.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {visitNotes.map((note, index) => {
              const Icon = note.icon;

              return (
                <Reveal key={note.title} delay={index * 0.06}>
                  <div className="h-full rounded-2xl border border-forest-900/10 bg-ivory-100 p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-forest-900/15 bg-ivory-50 text-terracotta-700">
                      <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-xl leading-tight tracking-[-0.02em] text-forest-950">
                      {note.title}
                    </h3>
                    <p className="mt-2 text-[0.82rem] leading-6 text-stone-600">
                      {note.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </section>

      <section
        id="write"
        className="relative scroll-mt-24 overflow-clip bg-forest-950 py-20 text-ivory-50 sm:py-28"
      >
        <div
          className="grain pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-saffron-500/10 blur-3xl"
          aria-hidden="true"
        />

        <Container className="relative grid items-start gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div className="lg:sticky lg:top-28">
            <Reveal>
              <p className="eyebrow flex items-center gap-3 text-saffron-300">
                <span className="h-px w-9 bg-saffron-400/60" />
                A note for the family
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-[0.98] tracking-[-0.045em] sm:text-5xl">
                Write up
                <span className="block italic text-saffron-300">the hill.</span>
              </h2>
              <p className="mt-5 max-w-md text-base leading-8 text-ivory-100/70">
                Stock questions, delivery notes, or something about a visit —
                write it here and it reaches the family in Shama.
              </p>

              <ul className="mt-8 space-y-5 border-t border-ivory-50/15 pt-6">
                <li className="flex gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory-50/15 bg-forest-900/60 text-saffron-300">
                    <Phone className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ivory-50">
                      We reply by phone.
                    </p>
                    <p className="mt-0.5 text-[0.78rem] leading-5 text-ivory-200/60">
                      Leave a number that reaches you in the hills.
                    </p>
                  </div>
                </li>
                <li className="flex gap-3.5">
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory-50/15 bg-forest-900/60 text-saffron-300">
                    <Mail className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ivory-50">
                      No account, no list.
                    </p>
                    <p className="mt-0.5 text-[0.78rem] leading-5 text-ivory-200/60">
                      The note goes to the shop counter; nothing is added to a
                      newsletter.
                    </p>
                  </div>
                </li>
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <ContactNoteForm />
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <div className="flex h-full flex-col rounded-[1.8rem] border border-forest-900/10 bg-ivory-50 p-7 sm:p-9">
              <p className="eyebrow flex items-center gap-3 text-terracotta-700">
                <span className="h-px w-9 bg-terracotta-500/60" />
                First visit
              </p>
              <h2 className="mt-4 font-serif text-3xl leading-[1.02] tracking-[-0.04em] text-forest-950 sm:text-4xl">
                Order this{" "}
                <span className="italic text-terracotta-600">first.</span>
              </h2>
              <p className="mt-3 max-w-md text-[0.85rem] leading-6 text-stone-600">
                If it is your first time on the deck, start with the things
                the kitchen is known for.
              </p>

              <ul className="mt-6 divide-y divide-forest-900/10 border-y border-forest-900/10">
                {menuHighlights.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        role="img"
                        aria-label={item.isVeg ? "Vegetarian" : "Non-vegetarian"}
                        className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-[2px] border ${
                          item.isVeg
                            ? "border-forest-600 bg-forest-600"
                            : "border-terracotta-700 bg-terracotta-700"
                        }`}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-forest-950">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[0.72rem] text-stone-500">
                          {item.note}
                        </p>
                      </div>
                    </div>
                    <span className="shrink-0 font-serif text-base text-terracotta-700">
                      {formatInr(item.priceInr)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-3 pt-7">
                <Link
                  href="/restaurant/menu"
                  className={buttonStyles({ variant: "primary" })}
                >
                  The full menu
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/restaurant"
                  className={buttonStyles({ variant: "outline" })}
                >
                  About the eatery
                </Link>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="h-full">
            <div className="relative flex h-full flex-col overflow-hidden rounded-[1.8rem] bg-forest-950 p-7 text-ivory-50 sm:p-9">
              <div className="grain pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden="true" />
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-saffron-500/10 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative flex h-full flex-col">
                <p className="eyebrow flex items-center gap-3 text-saffron-300">
                  <span className="h-px w-9 bg-saffron-400/60" />
                  Shopping from home
                </p>
                <h2 className="mt-4 font-serif text-3xl leading-[1.02] tracking-[-0.04em] sm:text-4xl">
                  The pantry{" "}
                  <span className="italic text-saffron-300">travels.</span>
                </h2>
                <p className="mt-3 max-w-md text-[0.85rem] leading-6 text-ivory-100/65">
                  The shop and the kitchen run from the same table in Shama.
                  Everything is packed by hand and sent where the road allows.
                </p>

                <ul className="mt-6 space-y-4 border-t border-ivory-50/12 pt-6">
                  {orderSteps.map((step) => {
                    const Icon = step.icon;

                    return (
                      <li key={step.title} className="flex gap-3.5">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ivory-50/15 bg-forest-900/60 text-saffron-300">
                          <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden="true" />
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-ivory-50">
                            {step.title}
                          </p>
                          <p className="mt-0.5 text-[0.75rem] leading-5 text-ivory-200/60">
                            {step.description}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-auto flex flex-wrap gap-3 pt-7">
                  <Link
                    href="/shop"
                    className={buttonStyles({ variant: "saffron" })}
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Browse the shop
                  </Link>
                  <Link
                    href="/shipping-returns"
                    className={buttonStyles({
                      variant: "outline",
                      className:
                        "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
                    })}
                  >
                    Shipping & returns
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-forest-900/10 bg-ivory-50 py-10">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="flex items-start gap-2.5 text-[0.8rem] leading-6 text-stone-500">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-terracotta-600" strokeWidth={1.7} aria-hidden="true" />
            The shop and the kitchen are the same family place. If you are
            nearby, ask for both.
          </p>
          <Link
            href="/about"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.66rem] font-bold uppercase tracking-[0.16em] text-forest-800 transition-colors hover:text-terracotta-700"
          >
            Read our story
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </Container>
      </section>
    </div>
  );
}
