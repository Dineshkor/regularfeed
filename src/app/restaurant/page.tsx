import type { Metadata } from "next";

import { AmbienceGallery } from "@/components/eatery/AmbienceGallery";
import { DayJourney } from "@/components/eatery/DayJourney";
import { EateryIntro } from "@/components/eatery/EateryIntro";
import { MenuPreview } from "@/components/eatery/MenuPreview";
import { ScrollProgress } from "@/components/eatery/ScrollProgress";
import { ValleyWindow } from "@/components/eatery/ValleyWindow";
import { VideoMoments } from "@/components/eatery/VideoMoments";
import { VisitSection } from "@/components/eatery/VisitSection";
import { getSiteUrl } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";

const title = `${siteConfig.restaurantName} — Good Food, Great Views`;
const description = `The Click Eatery in Shama, Bageshwar — tandoori momos, noodles, hearty mains, desserts, coffee, and tea, served with the long view of the valley. Part of ${siteConfig.name}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/restaurant" },
  openGraph: {
    title,
    description,
    url: "/restaurant",
    type: "website",
  },
};

/** Restaurant structured data; timings stay generic until the owner confirms. */
function RestaurantJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: siteConfig.restaurantName,
    description,
    servesCuisine: ["Indian", "Hill food", "Snacks", "Coffee"],
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.addressLine,
      addressLocality: "Bageshwar",
      addressRegion: "Uttarakhand",
      postalCode: siteConfig.postalCode,
      addressCountry: "IN",
    },
    url: `${getSiteUrl()}/restaurant`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export default function RestaurantPage() {
  return (
    <>
      <RestaurantJsonLd />
      <ScrollProgress />
      <EateryIntro />
      <ValleyWindow />
      <DayJourney />
      <MenuPreview />
      <VideoMoments />
      <AmbienceGallery />
      <VisitSection />
    </>
  );
}
