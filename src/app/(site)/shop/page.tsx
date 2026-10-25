import { ComingSoon } from "@/components/layout/ComingSoon";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Shop");

export default function ShopPage() {
  return (
    <ComingSoon
      eyebrow="The pantry"
      title="Hill staples, packed for the journey."
      description="Honey, millets, pulses, spices, and pantry essentials from around Shama are being photographed and listed. The shop opens in the next build phase."
      secondary={{ href: "/restaurant", label: "Visit The Click Eatery" }}
    />
  );
}
