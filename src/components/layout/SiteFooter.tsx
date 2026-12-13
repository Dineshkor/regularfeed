import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import Link from "next/link";

import { Wordmark } from "@/components/brand/Wordmark";
import { Container } from "@/components/ui/Container";
import { CurrentYear } from "@/components/ui/CurrentYear";
import { getBusinessEnv } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";
import { buildWhatsAppUrl } from "@/lib/utils";

export function SiteFooter() {
  const business = getBusinessEnv();
  const whatsappUrl = buildWhatsAppUrl(
    business.WHATSAPP_NUMBER,
    "Hello Regular Feed, I have a question.",
  );
  const phoneHref = business.BUSINESS_PHONE
    ? `tel:${business.BUSINESS_PHONE.replace(/[^\d+]/g, "")}`
    : null;

  return (
    <footer className="relative overflow-hidden bg-forest-950 text-ivory-100 max-sm:pb-24">
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.08]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[15vw] leading-none text-ivory-50/[0.035]"
        aria-hidden="true"
      >
        Regular <span className="italic">Feed</span>
      </div>

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_0.7fr_0.7fr_1fr]">
          <div>
            <Wordmark tone="light" size="md" />
            <p className="mt-6 max-w-sm text-sm leading-7 text-ivory-200/70">
              {siteConfig.description}
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-ivory-200/70">
              <span className="font-serif text-lg italic text-saffron-300">
                {siteConfig.restaurantName}
              </span>
              <br />
              Simple food, mountain air, and a table with a view.
            </p>
          </div>

          <div>
            <h2 className="eyebrow text-saffron-300">Explore</h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory-200/75">
              {siteConfig.footer.shopLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="underline-grow transition-colors hover:text-ivory-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-saffron-300">Information</h2>
            <ul className="mt-5 space-y-3 text-sm text-ivory-200/75">
              {siteConfig.footer.policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="underline-grow transition-colors hover:text-ivory-50"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  className="underline-grow transition-colors hover:text-ivory-50"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="eyebrow text-saffron-300">Visit</h2>
            <address className="mt-5 space-y-3 text-sm not-italic leading-6 text-ivory-200/75">
              <p className="flex gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                <span>{business.BUSINESS_ADDRESS}</span>
              </p>
              {phoneHref ? (
                <a
                  href={phoneHref}
                  className="flex gap-2.5 transition-colors hover:text-ivory-50"
                >
                  <Phone
                    className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <span>{business.BUSINESS_PHONE}</span>
                </a>
              ) : null}
              {whatsappUrl ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-2.5 transition-colors hover:text-ivory-50"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-saffron-400"
                    strokeWidth={1.7}
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              ) : null}
              {business.GOOGLE_MAPS_URL ? (
                <a
                  href={business.GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-saffron-300 transition-colors hover:text-saffron-200"
                >
                  Open in Maps
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </address>
            {business.FSSAI_NUMBER ? (
              <p className="mt-5 text-[0.65rem] uppercase tracking-[0.18em] text-ivory-200/40">
                FSSAI: {business.FSSAI_NUMBER}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-ivory-50/10 pt-6 text-xs text-ivory-200/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-saffron-400" />
            {siteConfig.location}
          </p>
        </div>
      </Container>
    </footer>
  );
}
