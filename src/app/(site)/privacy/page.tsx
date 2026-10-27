import type { Metadata } from "next";

import { PolicyLink, PolicySheet } from "@/components/policies/PolicySheet";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Himalaya Products stores, what stays in your browser, and how order details are used. The plain-language privacy policy for this site.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: "Privacy — Himalaya Products",
    description:
      "No account, no ad trackers, and a basket that stays on your device until you send an order.",
    url: "/privacy",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <PolicySheet
      title="Privacy."
      intro="No account, no ad trackers, and a basket that stays on your device until you send an order. Here is the plain-language version."
      summary={[
        "Your basket lives in your browser, not an account.",
        "No advertising trackers, and we don't sell your details.",
        "Order details and contact notes are used only to reply and support you.",
        "Ask us any time to see, correct, or delete your details.",
      ]}
      sections={[
        {
          id: "site",
          title: "What this site stores",
          body: (
            <>
              <p>
                This site doesn&apos;t ask you to create an account, and
                doesn&apos;t run advertising or third-party analytics scripts.
                Your basket is kept in your browser&apos;s local storage on your
                own device, so it is still there when you come back.
              </p>
              <p>
                Clearing your browser data clears the basket. We don&apos;t
                receive it until you choose to send an order.
              </p>
            </>
          ),
        },
        {
          id: "orders",
          title: "When you place an order",
          body: (
            <p>
              To pack and deliver an order we need your name, phone number,
              delivery address, and any notes you send. If you confirm an order
              over the phone or WhatsApp, those details stay in that
              conversation. If you use the site&apos;s checkout when it opens,
              the details go directly to the shop.
            </p>
          ),
        },
        {
          id: "notes",
          title: "When you send a note",
          body: (
            <p>
              If you use the message card on the{" "}
              <PolicyLink href="/contact">contact page</PolicyLink>, we store
              your name, phone number, and message so the family can reply. The
              note stays with the shop and is not added to any mailing list.
            </p>
          ),
        },
        {
          id: "sharing",
          title: "Who we share it with",
          body: (
            <p>
              We share your name, address, and phone number with the courier or
              post office delivering your order. We don&apos;t sell, rent, or
              trade your details. We may share information where Indian law
              requires it.
            </p>
          ),
        },
        {
          id: "payments",
          title: "Payments",
          body: (
            <p>
              Payments are made by UPI or another method we confirm with you. We
              don&apos;t store card numbers or UPI PINs. Your bank or payment app
              handles those under its own policies.
            </p>
          ),
        },
        {
          id: "records",
          title: "How long we keep records",
          body: (
            <p>
              Order records are kept as long as needed for accounts and Indian
              tax requirements. Conversations are kept only as long as needed to
              help with an order or a question.
            </p>
          ),
        },
        {
          id: "choices",
          title: "Your choices",
          body: (
            <p>
              You can ask what details we hold, correct them, or ask us to
              delete what we don&apos;t need to keep. Use the{" "}
              <PolicyLink href="/contact">contact page</PolicyLink> and we will
              respond as soon as we can.
            </p>
          ),
        },
        {
          id: "children",
          title: "Children",
          body: (
            <p>
              The site is intended for adults placing household orders. We
              don&apos;t knowingly collect details from children.
            </p>
          ),
        },
        {
          id: "changes",
          title: "Changes to this policy",
          body: (
            <p>
              If this policy changes, we update this page and the date above.
              The current version applies from the day it is published.
            </p>
          ),
        },
      ]}
    />
  );
}
