"use client";

import { ArrowLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { Wordmark } from "@/components/brand/Wordmark";
import { CartBadge } from "@/components/layout/CartBadge";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Shop-site header. Transparent with ivory text over the home hero; solid
 * ivory with a hairline border everywhere else (and once scrolled).
 */
export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  const overHero = (pathname === "/" || pathname === "/shop") && !scrolled;
  const tone = overHero ? "light" : "dark";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500",
        overHero
          ? "border-b border-transparent bg-transparent"
          : "border-b border-forest-900/10 bg-ivory-50/90 shadow-[0_1px_0_rgba(14,29,22,0.04),0_16px_40px_-32px_rgba(14,29,22,0.5)] backdrop-blur-md",
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4 md:h-[4.75rem]">
        <Wordmark size="sm" tone={tone} className="md:hidden" />
        <Wordmark size="md" tone={tone} className="hidden md:inline-flex" />

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 lg:flex"
        >
          {siteConfig.nav.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] transition-colors duration-200",
                  overHero
                    ? active
                      ? "text-saffron-300"
                      : "text-ivory-100/85 hover:text-saffron-300"
                    : active
                      ? "text-terracotta-700"
                      : "text-forest-950/80 hover:text-terracotta-700",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left transition-transform duration-300",
                    overHero ? "bg-saffron-300" : "bg-terracotta-500",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <p
            className={cn(
              "hidden text-[0.6rem] font-bold uppercase tracking-[0.22em] xl:block",
              overHero ? "text-ivory-100/60" : "text-stone-500",
            )}
          >
            Shama · Bageshwar
          </p>
          <CartBadge tone={tone} />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors lg:hidden",
              overHero
                ? "border-ivory-50/25 text-ivory-50 hover:bg-ivory-50/15"
                : "border-forest-900/15 text-forest-950 hover:bg-forest-900 hover:text-ivory-50",
            )}
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        id="mobile-menu"
        aria-labelledby="mobile-menu-title"
        onCancel={(event) => {
          event.preventDefault();
          setOpen(false);
        }}
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            setOpen(false);
          }
        }}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none bg-transparent p-0"
      >
        <div className="flex min-h-dvh flex-col bg-forest-950 px-5 pb-8 pt-4 text-ivory-50 sm:px-8">
          <div className="flex items-center justify-between">
            <Wordmark size="sm" tone="light" />
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/25 transition-colors hover:bg-ivory-50/15"
            >
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          <div className="mt-12 flex-1">
            <p
              id="mobile-menu-title"
              className="eyebrow text-saffron-300"
            >
              Menu
            </p>
            <nav aria-label="Mobile primary" className="mt-5">
              <ul className="divide-y divide-ivory-50/15 border-y border-ivory-50/15">
                {siteConfig.nav.map((item, index) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-[0.65rem] font-bold tracking-[0.18em] text-ivory-100/40">
                          0{index + 1}
                        </span>
                        <span className="font-serif text-3xl tracking-[-0.03em]">
                          {item.label}
                        </span>
                      </span>
                      <ArrowLeft
                        className="h-5 w-5 rotate-180 text-ivory-100/40 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-saffron-300"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="mt-8 rounded-2xl border border-ivory-50/15 bg-forest-900/60 p-5">
            <p className="eyebrow text-ivory-100/50">
              {siteConfig.location}
            </p>
            <p className="mt-2 font-serif text-2xl tracking-[-0.03em]">
              {siteConfig.restaurantName}
            </p>
            <p className="mt-2 text-sm leading-6 text-ivory-100/60">
              Simple food, mountain air, and a table with a view.
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
