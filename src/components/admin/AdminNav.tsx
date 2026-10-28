"use client";

import { LayoutDashboard, Layers3, Package } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

const items = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/products", label: "Provisions", icon: Package, exact: false },
  { href: "/admin/categories", label: "Shelves", icon: Layers3, exact: false },
] as const;

export function AdminNav({ tone = "sidebar" }: { tone?: "sidebar" | "topbar" }) {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Shop ledger"
      className={cn(
        tone === "sidebar"
          ? "flex flex-col gap-1"
          : "flex items-center gap-2 overflow-x-auto",
      )}
    >
      {items.map((item) => {
        const active = item.exact
          ? pathname === item.href
          : pathname.startsWith(item.href);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "group inline-flex shrink-0 items-center gap-3 rounded-xl text-sm font-semibold transition-colors",
              tone === "sidebar"
                ? "px-3 py-2.5"
                : "border px-3 py-2 text-[0.78rem]",
              active
                ? tone === "sidebar"
                  ? "bg-ivory-50/10 text-ivory-50"
                  : "border-forest-900/15 bg-forest-900 text-ivory-50"
                : tone === "sidebar"
                  ? "text-ivory-100/55 hover:bg-ivory-50/5 hover:text-ivory-50"
                  : "border-forest-900/10 bg-ivory-50 text-stone-600 hover:text-forest-950",
            )}
          >
            <Icon
              className={cn(
                "h-4 w-4",
                active
                  ? "text-saffron-300"
                  : tone === "sidebar"
                    ? "text-ivory-100/40"
                    : "text-stone-400",
              )}
              strokeWidth={1.7}
              aria-hidden="true"
            />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
