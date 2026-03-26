import { redirect } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function DashboardLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const appUser = await getCurrentAppUser();

  if (!appUser) {
    redirect("/login");
  }

  return <DashboardShell appUser={appUser}>{children}</DashboardShell>;
}
