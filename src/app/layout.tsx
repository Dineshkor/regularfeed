import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import {
  Fraunces,
  Manrope,
  Noto_Sans_Devanagari,
} from "next/font/google";

import { CartToast } from "@/components/cart/CartToast";
import { SkipLink } from "@/components/ui/SkipLink";
import { getSiteUrl } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";

import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const notoDevanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  variable: "--font-noto-devanagari",
  display: "swap",
  preload: false,
});

const siteTitle =
  "Regular Feed | Hill pantry & The Click Eatery, Shama";

const siteDescription =
  "Hill staples from Shama, Bageshwar — honey, millets, pulses, spices and pantry essentials — plus The Click Eatery, a small restaurant with a mountain view.";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: siteTitle,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteDescription,
  applicationName: siteConfig.name,
  keywords: [
    "Regular Feed",
    "The Click Eatery",
    "Shama",
    "Bageshwar",
    "Uttarakhand",
    "hill products",
    "hill honey",
    "millets",
    "pulses",
    "rajma",
    "timur",
    "spices",
    "restaurant",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: siteTitle,
    description: siteDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  category: "food",
};

export const viewport: Viewport = {
  themeColor: "#f7f1e5",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en-IN"
      // globals.css sets scroll-behavior: smooth. This makes Next switch it off
      // while changing pages, so every navigation lands at the top instantly
      // instead of gliding there and being cut off by the pinned eatery scenes.
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${manrope.variable} ${notoDevanagari.variable}`}
    >
      <body className="flex min-h-dvh flex-col bg-ivory-100">
        <SkipLink />
        {children}
        <CartToast />
      </body>
    </html>
  );
}
