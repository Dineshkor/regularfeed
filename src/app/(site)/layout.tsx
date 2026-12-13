import { Suspense, type ReactNode } from "react";

import { BasketBarLoader } from "@/components/cart/BasketBarLoader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

/**
 * Layout for the shop side of the site. The restaurant section has its own
 * layout and header.
 */
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SiteFooter />
      <WhatsAppButton />
      <Suspense fallback={null}>
        <BasketBarLoader />
      </Suspense>
    </>
  );
}
