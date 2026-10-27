import { ArrowRight, ArrowUpRight, Check, MessageCircle } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const POLICY_LAST_UPDATED = "27 October 2026";

export type PolicySection = {
  id: string;
  title: string;
  body: ReactNode;
};

export function PolicyLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      className="font-medium text-forest-800 underline decoration-terracotta-500/40 underline-offset-4 transition-colors hover:text-terracotta-700"
    >
      {children}
    </Link>
  );
}

export function PolicySheet({
  title,
  intro,
  summary,
  sections,
}: {
  title: string;
  intro: string;
  summary: string[];
  sections: PolicySection[];
}) {
  return (
    <>
      <header className="relative isolate overflow-hidden bg-forest-950 pb-14 pt-28 text-ivory-50 sm:pb-16 sm:pt-36">
        <div
          className="absolute inset-0 opacity-[0.32]"
          aria-hidden="true"
        >
          <div className="absolute -right-32 -top-40 h-[36rem] w-[36rem] rounded-full border border-saffron-300/20" />
          <div className="absolute -right-16 -top-24 h-[24rem] w-[24rem] rounded-full border border-ivory-100/12" />
          <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-terracotta-500/15 blur-3xl" />
        </div>
        <div
          className="grain pointer-events-none absolute inset-0 opacity-[0.14] mix-blend-overlay"
          aria-hidden="true"
        />

        <Container className="relative">
          <div className="max-w-3xl">
            <p className="hero-reveal eyebrow flex items-center gap-3 text-saffron-300">
              <span className="h-px w-10 bg-saffron-400/70" />
              The fine print, in plain language
            </p>
            <h1 className="hero-reveal mt-6 font-serif text-[clamp(3.2rem,6.4vw,5.4rem)] leading-[0.9] tracking-[-0.055em]">
              {title}
            </h1>
            <p
              className="hero-reveal mt-6 max-w-2xl text-base leading-8 text-ivory-100/70"
              style={{ animationDelay: "120ms" }}
            >
              {intro}
            </p>
            <p className="mt-7 text-[0.6rem] font-bold uppercase tracking-[0.2em] text-ivory-100/40">
              Last updated · {POLICY_LAST_UPDATED}
            </p>
          </div>
        </Container>
      </header>

      <div className="bg-ivory-100">
        <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[17rem_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-forest-900/10 bg-ivory-50 p-5">
              <p className="eyebrow text-terracotta-700">The short version</p>
              <ul className="mt-4 space-y-3.5">
                {summary.map((point) => (
                  <li key={point} className="flex gap-2.5">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-forest-900/20 bg-ivory-100 text-terracotta-700">
                      <Check className="h-3 w-3" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                    <span className="text-[0.78rem] leading-6 text-stone-600">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="On this page" className="mt-7 hidden lg:block">
              <p className="text-[0.58rem] font-bold uppercase tracking-[0.2em] text-stone-500">
                On this page
              </p>
              <ol className="mt-3 space-y-2.5">
                {sections.map((section, index) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-baseline gap-3 text-[0.78rem] leading-5 text-stone-600 transition-colors hover:text-terracotta-700"
                    >
                      <span className="text-[0.55rem] font-bold tracking-[0.12em] text-stone-400">
                        0{index + 1}
                      </span>
                      {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="relative mt-7 overflow-hidden rounded-2xl bg-forest-950 p-5 text-ivory-50">
              <div className="grain pointer-events-none absolute inset-0 opacity-[0.1]" aria-hidden="true" />
              <div className="relative">
                <MessageCircle className="h-5 w-5 text-saffron-300" strokeWidth={1.7} aria-hidden="true" />
                <p className="mt-3 font-serif text-xl leading-tight tracking-[-0.02em]">
                  Still unsure?
                </p>
                <p className="mt-2 text-[0.75rem] leading-5 text-ivory-200/65">
                  One family runs the shop and the kitchen. Ask before you
                  order — we would rather explain than surprise you.
                </p>
                <Link
                  href="/contact"
                  className="group mt-4 inline-flex items-center gap-1.5 text-[0.6rem] font-bold uppercase tracking-[0.16em] text-saffron-300 transition-colors hover:text-saffron-200"
                >
                  Get in touch
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </aside>

          <article>
            {sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className={
                  index === 0
                    ? "scroll-mt-28"
                    : "mt-10 scroll-mt-28 border-t border-forest-900/10 pt-10"
                }
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-serif text-2xl leading-none text-forest-900/20">
                    0{index + 1}
                  </span>
                  <h2
                    id={`${section.id}-title`}
                    className="font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950 sm:text-3xl"
                  >
                    {section.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 text-[0.92rem] leading-8 text-stone-600 sm:pl-[3.2rem]">
                  {section.body}
                </div>
              </section>
            ))}

            <div className="mt-12 rounded-2xl border border-forest-900/10 bg-ivory-50 p-6 sm:p-7">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="eyebrow text-terracotta-700">Questions</p>
                  <p className="mt-2 max-w-md font-serif text-2xl leading-tight tracking-[-0.03em] text-forest-950">
                    Talk to the people who packed it.
                  </p>
                </div>
                <Link
                  href="/contact"
                  className={buttonStyles({
                    variant: "primary",
                    className: "shrink-0",
                  })}
                >
                  Contact us
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        </Container>
      </div>
    </>
  );
}
