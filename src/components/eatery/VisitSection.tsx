import { ArrowUpRight, MapPin, MessageCircle, Phone, ShoppingBag } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/home/Reveal";
import { buttonStyles } from "@/components/ui/Button";
import { getBusinessEnv } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

/**
 * Visit block. Directions, call, and WhatsApp actions render only when the
 * matching env value is set, so the page never ships dead buttons.
 */
export function VisitSection() {
  const { WHATSAPP_NUMBER, BUSINESS_PHONE, GOOGLE_MAPS_URL, BUSINESS_ADDRESS } =
    getBusinessEnv();

  const whatsappHref = buildWhatsAppUrl(
    WHATSAPP_NUMBER,
    "Hello! I would like to book a table at The Click Eatery.",
  );

  const address = BUSINESS_ADDRESS ?? siteConfig.location;

  return (
    <section
      aria-label="Visit The Click Eatery"
      className="relative overflow-hidden bg-forest-950 py-24 text-ivory-50 sm:py-32"
    >
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-saffron-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow flex items-center gap-3 text-saffron-300">
              <span className="h-px w-9 bg-saffron-400/60" />
              Visit us
            </p>
            <h2 className="mt-4 font-serif text-4xl leading-[1.02] tracking-[-0.04em] sm:text-5xl">
              The kettle is on.
              <br />
              <span className="italic text-saffron-300">Come up the hill.</span>
            </h2>

            <dl className="mt-8 space-y-5 text-[0.95rem]">
              <div className="flex gap-4">
                <MapPin
                  className="mt-1 h-5 w-5 shrink-0 text-saffron-400"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ivory-100/45">
                    Where
                  </dt>
                  <dd className="mt-1 leading-7 text-ivory-100/80">{address}</dd>
                </div>
              </div>
              <div className="flex gap-4">
                <MessageCircle
                  className="mt-1 h-5 w-5 shrink-0 text-saffron-400"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <div>
                  <dt className="text-[0.62rem] font-bold uppercase tracking-[0.2em] text-ivory-100/45">
                    Timings
                  </dt>
                  <dd className="mt-1 leading-7 text-ivory-100/80">
                    Open daily through the day. Hours are confirmed on WhatsApp
                    before you travel.
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({ variant: "saffron", size: "lg" })}
                >
                  <MessageCircle className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  Book a table on WhatsApp
                </a>
              ) : null}
              {BUSINESS_PHONE ? (
                <a
                  href={`tel:+91${BUSINESS_PHONE.replace(/\D/g, "").slice(-10)}`}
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
              {GOOGLE_MAPS_URL ? (
                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonStyles({
                    variant: "outline",
                    size: "lg",
                    className:
                      "border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
                  })}
                >
                  <MapPin className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                  Get directions
                </a>
              ) : null}
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-3xl border border-ivory-50/12 bg-forest-900/70 p-8 sm:p-10">
              <div
                className="grain pointer-events-none absolute inset-0 opacity-[0.12]"
                aria-hidden="true"
              />
              <div className="relative">
                <p className="text-[0.62rem] font-bold uppercase tracking-[0.22em] text-ivory-100/45">
                  Before you drive down
                </p>
                <p className="mt-4 font-serif text-3xl leading-[1.1] tracking-[-0.03em] text-ivory-50 sm:text-4xl">
                  Carry a jar of the hill pantry{" "}
                  <span className="italic text-saffron-300">back home.</span>
                </p>
                <p className="mt-4 max-w-sm text-[0.9rem] leading-7 text-ivory-100/70">
                  Honey, mandua, rajma and timur — packed at the same family
                  shop that runs this kitchen.
                </p>
              </div>
              <Link
                href="/shop"
                className={buttonStyles({
                  variant: "outline",
                  size: "lg",
                  className:
                    "group relative mt-8 w-fit border-ivory-50/35 text-ivory-50 hover:border-ivory-50 hover:bg-ivory-50 hover:text-forest-950",
                })}
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
                Browse the shop
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
