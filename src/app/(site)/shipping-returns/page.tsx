import type { Metadata } from "next";

import { PolicyLink, PolicySheet } from "@/components/policies/PolicySheet";

export const metadata: Metadata = {
  title: "Shipping & returns",
  description:
    "How Himalaya Products packs and ships orders from Shama, Bageshwar — delivery confirmation, charges, and what to do if something arrives wrong.",
  alternates: { canonical: "/shipping-returns" },
  openGraph: {
    title: "Shipping & returns — Himalaya Products",
    description:
      "Packed in Shama, shipped across India. Delivery confirmation, seasonal stock, and returns in plain language.",
    url: "/shipping-returns",
    type: "website",
  },
};

export default function ShippingReturnsPage() {
  return (
    <PolicySheet
      title="Shipping & returns."
      intro="From the packing table in Shama to your kitchen — how delivery works, and what happens if something isn't right."
      summary={[
        "Packed in Shama and shipped across India.",
        "Stock, delivery charge, and timing are confirmed with you before dispatch.",
        "Damaged or wrong? Tell us within 48 hours of delivery.",
        "Opened food can't be returned, but quality problems are always ours to fix.",
      ]}
      sections={[
        {
          id: "ordering",
          title: "Ordering from the shop",
          body: (
            <>
              <p>
                We confirm every order by hand before anything is packed. That
                means checking stock, the delivery charge, and the timing with
                you first. Nothing is charged automatically, and nothing leaves
                Shama until we have spoken.
              </p>
              <p>
                We pack in small batches, so confirmation matters more than
                speed. If an item runs out between your order and packing, we
                tell you before dispatch and adjust or refund it.
              </p>
            </>
          ),
        },
        {
          id: "delivery",
          title: "Delivery",
          body: (
            <>
              <p>
                We ship across India with courier partners and the post,
                including hill routes where only the post reaches. Timelines
                depend on distance, weather, and road closures. We share an
                estimate when we confirm your order and keep you updated if a
                route is delayed.
              </p>
              <p>
                Deliveries go to the address you give us. Please check the pin
                code and a nearby landmark — hill addresses often need one.
              </p>
            </>
          ),
        },
        {
          id: "charges",
          title: "Delivery charges",
          body: (
            <p>
              Delivery is calculated per order, based on weight, pack size, and
              destination. We confirm the charge before dispatch. If it turns
              out different from what you expected, we check with you before
              packing.
            </p>
          ),
        },
        {
          id: "seasonal",
          title: "Seasonal and small-batch items",
          body: (
            <p>
              Some things only exist for part of the year — buransh squash while
              the rhododendron blooms, honey after the harvest. If something is
              unavailable, we tell you, suggest an alternative, or refund that
              item. We don&apos;t substitute quietly.
            </p>
          ),
        },
        {
          id: "wrong",
          title: "If something arrives wrong",
          body: (
            <>
              <p>
                Tell us within 48 hours of delivery with a photo of the item and
                the packaging, and your order details. If it arrived damaged,
                spoiled, or is not what you ordered, we replace it or refund it.
              </p>
              <p>
                Keep the outer packaging until it is sorted — couriers often ask
                for it. A photo helps us claim the damage and fix things faster.
              </p>
            </>
          ),
        },
        {
          id: "opened",
          title: "Food that has been opened",
          body: (
            <p>
              For food safety, we can&apos;t take back opened or partly used
              food unless there is a quality problem. If something tastes or
              looks wrong, message us anyway — we would rather know, and we will
              make it right.
            </p>
          ),
        },
        {
          id: "cancellations",
          title: "Changing or cancelling an order",
          body: (
            <p>
              Before we pack, we can usually change a size or quantity, or
              correct an address. Once an order is dispatched it can&apos;t be
              cancelled, but we will help trace it. Tell us as early as you can.
            </p>
          ),
        },
        {
          id: "questions",
          title: "Questions",
          body: (
            <p>
              One family runs the shop and the kitchen, so you are talking to
              the people who packed your order. Reach us through the{" "}
              <PolicyLink href="/contact">contact page</PolicyLink>.
            </p>
          ),
        },
      ]}
    />
  );
}
