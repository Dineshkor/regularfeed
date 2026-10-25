import { ComingSoon } from "@/components/layout/ComingSoon";
import { noIndexMetadata } from "@/lib/metadata";

export const metadata = noIndexMetadata("Privacy");

export default function PrivacyPage() {
  return (
    <ComingSoon
      eyebrow="Information"
      title="Privacy."
      description="The privacy policy is being prepared. It will explain what is stored when you place a guest order or send an enquiry."
      secondary={{ href: "/contact", label: "Contact us" }}
    />
  );
}
