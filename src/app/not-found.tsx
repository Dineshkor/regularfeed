import { ArrowLeft, Compass } from "lucide-react";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden pb-20 pt-32 sm:pt-40">
      <div
        className="grain pointer-events-none absolute inset-0 opacity-[0.18]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-saffron-300/25 blur-3xl"
        aria-hidden="true"
      />
      <Container className="relative max-w-3xl">
        <p className="eyebrow flex items-center gap-3 text-terracotta-700">
          <span className="h-px w-9 bg-terracotta-500/60" />
          404 · Off the trail
        </p>
        <h1 className="mt-6 font-serif text-6xl leading-[0.9] tracking-[-0.05em] text-forest-950 sm:text-8xl">
          This trail
          <br />
          <span className="italic text-terracotta-600">doesn&apos;t go anywhere.</span>
        </h1>
        <p className="mt-6 max-w-md text-base leading-8 text-stone-600">
          The page you were looking for is not here. The hills are still worth
          a look, though.
        </p>

        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/"
            className={buttonStyles({ variant: "primary", size: "lg" })}
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/shop"
            className={buttonStyles({ variant: "outline", size: "lg" })}
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Browse the shop
          </Link>
        </div>
      </Container>
    </section>
  );
}
