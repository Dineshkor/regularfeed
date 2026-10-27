"use client";

import { ArrowLeft, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import { CartBadge } from "@/components/layout/CartBadge";
import { MountainMark } from "@/components/brand/MountainMark";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

/**
 * Header for the Click Eatery section. Deliberately distinct from the shop
 * header: a solid forest bar with its own wordmark, and Menu lives here
 * instead of in the main site navigation.
 */
export function RestaurantHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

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

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ivory-50/12 bg-forest-950/95 text-ivory-50 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-[4.75rem]">
        <div className="flex min-w-0 items-center gap-5">
          <Link
            href="/"
            className="group hidden shrink-0 items-center gap-2 text-[0.62rem] font-bold uppercase tracking-[0.18em] text-ivory-100/55 transition-colors hover:text-saffron-300 sm:inline-flex"
          >
            <ArrowLeft
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
            Shop
          </Link>

          <Link
            href="/restaurant"
            aria-label="The Click Eatery — section home"
            className="group inline-flex items-center gap-3"
          >
            <MountainMark className="h-10 w-10 shrink-0 text-saffron-300 transition-transform duration-300 group-hover:-rotate-3" />
            <span className="flex flex-col">
              <span className="font-serif text-xl leading-none tracking-[-0.03em] text-ivory-50">
                The Click Eatery
              </span>
              <span className="mt-1 text-[0.5rem] font-bold uppercase leading-none tracking-[0.28em] text-saffron-300">
                A Himalaya Products table
              </span>
            </span>
          </Link>
        </div>

        <nav
          aria-label="Restaurant"
          className="hidden items-center gap-8 lg:flex"
        >
          {siteConfig.restaurantNav.map((item) => {
            const active =
              item.href === "/restaurant"
                ? pathname === "/restaurant"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-2 text-[0.7rem] font-bold uppercase tracking-[0.2em] transition-colors duration-200",
                  active
                    ? "text-saffron-300"
                    : "text-ivory-100/85 hover:text-saffron-300",
                )}
              >
                {item.label}
                <span
                  className={cn(
                    "absolute inset-x-0 -bottom-0.5 h-px origin-left bg-saffron-300 transition-transform duration-300",
                    active ? "scale-x-100" : "scale-x-0",
                  )}
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <CartBadge tone="light" />
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="restaurant-mobile-menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory-50/25 text-ivory-50 transition-colors hover:bg-ivory-50/15 lg:hidden"
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </Container>

      <dialog
        ref={dialogRef}
        id="restaurant-mobile-menu"
        aria-labelledby="restaurant-mobile-menu-title"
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
            <span className="flex items-center gap-3">
              <MountainMark className="h-9 w-9 text-saffron-300" />
              <span className="flex flex-col">
                <span className="font-serif text-xl leading-none">The Click Eatery</span>
                <span className="mt-1 text-[0.5rem] font-bold uppercase leading-none tracking-[0.28em] text-saffron-300">
                  A Himalaya Products table
                </span>
              </span>
            </span>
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
              id="restaurant-mobile-menu-title"
              className="eyebrow text-saffron-300"
            >
              The Eatery
            </p>
            <nav aria-label="Restaurant mobile" className="mt-5">
              <ul className="divide-y divide-ivory-50/15 border-y border-ivory-50/15">
                {siteConfig.restaurantNav.map((item, index) => (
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
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="group mt-8 inline-flex items-center gap-2 text-[0.68rem] font-bold uppercase tracking-[0.18em] text-ivory-100/60 transition-colors hover:text-saffron-300"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5"
                strokeWidth={2}
                aria-hidden="true"
              />
              Back to the shop
            </Link>
          </div>

          <div className="mt-8 rounded-2xl border border-ivory-50/15 bg-forest-900/60 p-5">
            <p className="eyebrow text-ivory-100/50">
              {siteConfig.location}
            </p>
            <p className="mt-2 font-serif text-2xl tracking-[-0.03em]">
              Simple food, mountain air.
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
