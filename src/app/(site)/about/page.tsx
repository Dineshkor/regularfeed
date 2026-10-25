import { ComingSoon } from "@/components/layout/ComingSoon";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Our Story");

export default function AboutPage() {
  return (
    <ComingSoon
      eyebrow="Our story"
      title="The village, the pantry, the table."
      description="The story of Shama and the people behind Himalaya Products and The Click Eatery is being written. It will live here."
      secondary={{ href: "/contact", label: "Find us" }}
    />
  );
}
