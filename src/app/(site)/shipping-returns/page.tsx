import { ComingSoon } from "@/components/layout/ComingSoon";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Shipping & Returns");

export default function ShippingReturnsPage() {
  return (
    <ComingSoon
      eyebrow="Information"
      title="Shipping & returns."
      description="Delivery charges, timelines, and the returns policy will be published here. The final copy is being prepared with the business owner."
      secondary={{ href: "/shop", label: "Browse the pantry" }}
    />
  );
}
