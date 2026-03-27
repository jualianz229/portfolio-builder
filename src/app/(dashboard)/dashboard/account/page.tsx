import { AccountSecurityPanel } from "@/components/dashboard/account-security-panel";
import {
  DashboardInfoCard,
  DashboardPageShell,
  DashboardStatCard,
} from "@/components/dashboard/dashboard-page-shell";
import { getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function DashboardAccountPage() {
  const appUser = await getCurrentAppUser();

  if (!appUser) {
    return null;
  }

  return (
    <DashboardPageShell
      eyebrow="Akun"
      title="Kelola identitas akun dan keamanan akses."
      description="Semua informasi dasar akun, level akses, dan keamanan login dikelola dari sini."
    >
      <section className="grid gap-6 lg:grid-cols-3">
        <DashboardStatCard
          label="Role"
          value={
            appUser.role === "super_admin"
              ? "Super Admin"
              : appUser.role === "admin"
                ? "Admin"
                : "Member"
          }
          hint="Role aplikasi dibaca langsung dari database pengguna."
        />
        <DashboardStatCard
          label="Membership"
          value={appUser.membership === "paid" ? "Paid" : "Free"}
          hint="Membership menentukan akses fitur publish dan layanan premium."
        />
        <DashboardStatCard
          label="Status"
          value={appUser.status}
          hint="Status publish aktif, draft, atau expired untuk website Anda."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <AccountSecurityPanel appUser={appUser} />
        <DashboardInfoCard
          title="Ringkasan akun"
          description="Gunakan halaman ini untuk menjaga akses akun tetap aman dan memastikan level akun sudah sesuai kebutuhan operasional Anda."
        >
          <div className="space-y-4 rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-7 text-slate-600">
            <div>
              <div className="font-semibold text-slate-950">Email login</div>
              <div className="mt-1 break-all">{appUser.email}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-950">Username publik</div>
              <div className="mt-1">@{appUser.username}</div>
            </div>
            <div>
              <div className="font-semibold text-slate-950">Arah berikutnya</div>
              <div className="mt-1">
                Jika akun sudah siap untuk publish, lanjutkan ke Billing dan Publish untuk
                mengaktifkan website secara penuh.
              </div>
            </div>
          </div>
        </DashboardInfoCard>
      </section>
    </DashboardPageShell>
  );
}
