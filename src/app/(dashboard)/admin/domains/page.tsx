import { redirect } from "next/navigation";
import { AdminDomainsTable } from "@/components/dashboard/admin-domains-table";
import { getAdminDomains } from "@/lib/domain/admin";
import { getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function AdminDomainsPage() {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    redirect("/login");
  }

  if (!["admin", "super_admin"].includes(currentUser.role)) {
    redirect("/dashboard");
  }

  const domains = await getAdminDomains();

  return <AdminDomainsTable domains={domains} />;
}
