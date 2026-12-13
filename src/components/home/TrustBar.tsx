import { MessageCircle, PackageCheck, QrCode, Truck } from "lucide-react";

import { Container } from "@/components/ui/Container";

const items = [
  { icon: PackageCheck, label: "Packed in Shama" },
  { icon: Truck, label: "Ships across India" },
  { icon: QrCode, label: "Pay by UPI" },
  { icon: MessageCircle, label: "Confirmed on WhatsApp" },
];

/** The four things a first-time buyer wants to know, right under the hero. */
export function TrustBar() {
  return (
    <section
      aria-label="Ordering at a glance"
      className="border-b border-forest-900/10 bg-ivory-50"
    >
      <Container>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-3 py-4 sm:grid-cols-4 sm:py-3.5">
          {items.map((item) => {
            const Icon = item.icon;
            return (
              <li
                key={item.label}
                className="flex items-center gap-2.5 text-[0.78rem] font-semibold text-forest-800"
              >
                <Icon
                  className="h-[1.1rem] w-[1.1rem] shrink-0 text-terracotta-600"
                  strokeWidth={1.7}
                  aria-hidden="true"
                />
                {item.label}
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
