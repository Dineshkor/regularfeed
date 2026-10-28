import type { Metadata } from "next";
import type { ReactNode } from "react";

import { noIndexMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...noIndexMetadata("Shop ledger"),
  title: {
    default: "Shop ledger",
    template: "%s · Shop ledger",
  },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
