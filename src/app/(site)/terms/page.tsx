import { ComingSoon } from "@/components/layout/ComingSoon";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Terms");

export default function TermsPage() {
  return (
    <ComingSoon
      eyebrow="Information"
      title="Terms of use."
      description="The terms for ordering, payment, and delivery will be published here. The final copy is being prepared with the business owner."
      secondary={{ href: "/shop", label: "Browse the pantry" }}
    />
  );
}
