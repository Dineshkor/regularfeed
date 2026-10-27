import type { Metadata } from "next";

import { PolicyLink, PolicySheet } from "@/components/policies/PolicySheet";

export const metadata: Metadata = {
  title: "Terms",
  description:
    "The plain-language terms for using the Himalaya Products site, ordering from the Shama pantry, and visiting The Click Eatery.",
  alternates: { canonical: "/terms" },
  openGraph: {
    title: "Terms — Himalaya Products",
    description:
      "Prices, orders, delivery, the eatery, and your consumer rights — in plain language.",
    url: "/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <PolicySheet
      title="Terms."
      intro="The plain-language terms for using this site, ordering from the shop, and visiting the eatery."
      summary={[
        "Prices are in rupees; availability follows the season.",
        "Orders are confirmed by hand before dispatch.",
        "The eatery's menu can change with what is in the kitchen.",
        "Indian law applies; nothing here removes your consumer rights.",
      ]}
      sections={[
        {
          id: "who",
          title: "Who we are",
          body: (
            <p>
              Himalaya Products is a family pantry and shop in Shama,
              Bageshwar, Uttarakhand. The Click Eatery is the same family&apos;s
              restaurant. In these terms, &ldquo;we&rdquo; and &ldquo;us&rdquo;
              mean Himalaya Products.
            </p>
          ),
        },
        {
          id: "using",
          title: "Using this site",
          body: (
            <p>
              You are welcome to browse, share links, and order for personal
              use. Please don&apos;t scrape, copy, or resell the site, its
              photographs, or its text. Don&apos;t try to break, overload, or
              misuse it.
            </p>
          ),
        },
        {
          id: "products",
          title: "Products and availability",
          body: (
            <p>
              Everything is packed in small batches. Natural foods vary — honey
              can crystallise or change colour, and millet and pulses change
              with the harvest. Product illustrations are indicative until
              photographs replace them. Seasonal items last only while they
              last.
            </p>
          ),
        },
        {
          id: "prices",
          title: "Prices",
          body: (
            <p>
              Prices are shown in Indian rupees. Delivery charges, if any, are
              confirmed before dispatch. If a price is listed incorrectly, we
              tell you before packing and you can cancel.
            </p>
          ),
        },
        {
          id: "orders",
          title: "Orders",
          body: (
            <p>
              An order is accepted once we confirm it by phone, WhatsApp, or
              through the checkout when it opens. We may decline or cancel an
              order if stock is unavailable, an address cannot be reached, or
              the details are incomplete. Anything already paid for such an
              order is refunded.
            </p>
          ),
        },
        {
          id: "payment",
          title: "Payment",
          body: (
            <p>
              We confirm payment by UPI or another method agreed with you. We
              don&apos;t store card numbers or UPI PINs. Payment is complete
              when we confirm it.
            </p>
          ),
        },
        {
          id: "delivery",
          title: "Delivery",
          body: (
            <p>
              Delivery timelines are estimates, confirmed with your order. Risk
              passes to you on delivery. Damaged, spoiled, or wrong items are
              handled under the{" "}
              <PolicyLink href="/shipping-returns">
                shipping and returns policy
              </PolicyLink>
              .
            </p>
          ),
        },
        {
          id: "eatery",
          title: "The Click Eatery",
          body: (
            <>
              <p>
                Menu items and prices can change with the season and the
                kitchen; the menu on the site is the best guide. The site
                doesn&apos;t take table reservations.
              </p>
              <p>
                If you have an allergy, speak to the team before ordering — the
                kitchen cooks many things in the same space.
              </p>
            </>
          ),
        },
        {
          id: "photographs",
          title: "Photographs and words",
          body: (
            <p>
              The photographs, illustrations, and text on this site belong to
              Himalaya Products and the family. Please don&apos;t reuse them
              commercially without permission.
            </p>
          ),
        },
        {
          id: "liability",
          title: "Liability",
          body: (
            <p>
              We do our best to describe things accurately and pack them well.
              To the extent the law allows, we are not liable for indirect
              losses. Nothing in these terms limits rights you have under Indian
              consumer law.
            </p>
          ),
        },
        {
          id: "law",
          title: "Governing law",
          body: (
            <p>
              These terms are governed by the laws of India, and courts in
              Uttarakhand have jurisdiction.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to these terms",
          body: (
            <p>
              We update these terms on this page when they change. The date
              above shows the latest version.
            </p>
          ),
        },
      ]}
    />
  );
}
