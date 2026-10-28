import { connection } from "next/server";
import { Suspense, type ReactNode } from "react";

import { AdminShell, AdminShellFallback } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/admin/auth";

async function AuthorizedShell({ children }: { children: ReactNode }) {
  const session = await requireAdmin();

  return <AdminShell email={session.email}>{children}</AdminShell>;
}

/**
 * The ledger is request-time only. This marker tells the prerenderer the
 * admin segment intends to read URL data, so edit routes are not judged as
 * accidentally dynamic.
 */
async function RequestTimeMarker() {
  await connection();
  return null;
}

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Suspense fallback={<AdminShellFallback />}>
        <AuthorizedShell>{children}</AuthorizedShell>
      </Suspense>
      <Suspense fallback={null}>
        <RequestTimeMarker />
      </Suspense>
    </>
  );
}
