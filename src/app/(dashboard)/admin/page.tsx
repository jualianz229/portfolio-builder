import { redirect } from "next/navigation";
import { AdminUsersTable } from "@/components/dashboard/admin-users-table";
import { getAdminUsers, getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const currentUser = await getCurrentAppUser();

  if (!currentUser) {
    redirect("/login");
  }

  if (!["admin", "super_admin"].includes(currentUser.role)) {
    redirect("/dashboard");
  }

  const users = await getAdminUsers();

  return <AdminUsersTable users={users} currentUser={currentUser} />;
}
