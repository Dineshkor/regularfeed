import { ComingSoon } from "@/components/layout/ComingSoon";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Visit Us");

export default function ContactPage() {
  return (
    <ComingSoon
      eyebrow="Visit us"
      title="Find the hills. Find the table."
      description="Phone, WhatsApp, map directions, and an enquiry form will be added here once the business contact details are confirmed."
      secondary={{ href: "/restaurant", label: "See The Click Eatery" }}
    />
  );
}
