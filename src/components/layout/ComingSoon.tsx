import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";

export function ComingSoon({
  eyebrow,
  title,
  description,
  secondary,
}: {
  eyebrow: string;
  title: string;
  description: string;
  secondary?: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden pb-24 pt-32 sm:pt-40">
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.2]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-28 top-20 h-80 w-80 rounded-full bg-saffron-300/25 blur-3xl"
        aria-hidden="true"
      />

      <Container className="relative max-w-3xl">
        <p className="eyebrow flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          {eyebrow}
        </p>
        <h1 className="mt-6 font-serif text-5xl leading-[0.94] tracking-[-0.045em] text-forest-950 sm:text-6xl">
          {title}
        </h1>
        <p className="mt-6 max-w-xl text-base leading-8 text-stone-600">
          {description}
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
          {secondary ? (
            <Link
              href={secondary.href}
              className={buttonStyles({ variant: "outline", size: "lg" })}
            >
              {secondary.label}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <div className="mt-16 overflow-hidden rounded-3xl border border-forest-900/10 bg-ivory-50">
          <div className="flex flex-col gap-6 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8">
            <div>
              <p className="eyebrow text-stone-500">In the meantime</p>
              <p className="mt-2 max-w-md font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950">
                The hills are still here. So is{" "}
                <span className="italic text-terracotta-600">
                  {siteConfig.restaurantName}
                </span>
                .
              </p>
            </div>
            <p className="text-xs leading-6 text-stone-500">
              {siteConfig.location}
              <br />
              Simple food, mountain air.
            </p>
          </div>
          <div className="relative h-28 overflow-hidden bg-forest-900" aria-hidden="true">
            <svg
              viewBox="0 0 800 120"
              preserveAspectRatio="none"
              className="h-full w-full"
            >
              <path
                d="M0 120 110 46l70 42 90-64 100 74 82-50 98 58 90-46 80 60v0Z"
                fill="#427057"
              />
              <path
                d="M0 120 92 72l88 38 100-52 94 58 96-40 90 50 88-34 72 28v0Z"
                fill="#182d23"
              />
              <circle cx="660" cy="34" r="16" fill="#e4b763" />
            </svg>
          </div>
        </div>
      </Container>
    </section>
  );
}
