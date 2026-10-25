import type { Metadata } from "next";

import { AmbienceGallery } from "@/components/eatery/AmbienceGallery";
import { DayJourney } from "@/components/eatery/DayJourney";
import { EateryIntro } from "@/components/eatery/EateryIntro";
import { MenuPreview } from "@/components/eatery/MenuPreview";
import { VideoMoments } from "@/components/eatery/VideoMoments";
import { VisitSection } from "@/components/eatery/VisitSection";
import { getSiteUrl } from "@/lib/env";
import { siteConfig } from "@/lib/site-config";

const title = `${siteConfig.restaurantName} — A Table With a View`;
const description = `A small hill kitchen in Shama, Bageshwar. Parathas, momos, maggi and thalis, served with the long view of the valley. Part of ${siteConfig.name}.`;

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
    servesCuisine: ["Indian", "Hill food", "Snacks"],
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Shama, Bageshwar",
      addressRegion: "Uttarakhand",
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
      <EateryIntro />
      <DayJourney />
      <MenuPreview />
      <VideoMoments />
      <AmbienceGallery />
      <VisitSection />
    </>
  );
}
