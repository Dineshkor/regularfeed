import type { ReactNode } from "react";

import { RestaurantHeader } from "@/components/layout/RestaurantHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

/**
 * Layout for The Click Eatery section. Distinct header from the shop site;
 * the restaurant menu link lives here, not in the main navigation.
 */
export default function RestaurantLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <RestaurantHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <WhatsAppButton />
    </>
  );
}
