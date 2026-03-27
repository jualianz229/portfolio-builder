import { redirect } from "next/navigation";
import { AdminPaymentsTable } from "@/components/dashboard/admin-payments-table";
import { getAdminPayments } from "@/lib/domain/admin";
import { getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    redirect("/login");
  }

  if (!["admin", "super_admin"].includes(currentUser.role)) {
    redirect("/dashboard");
  }

  const payments = await getAdminPayments();

  return <AdminPaymentsTable payments={payments} />;
}
