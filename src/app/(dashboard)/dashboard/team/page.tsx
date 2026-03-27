import { DashboardInfoCard, DashboardPageShell, DashboardStatCard } from "@/components/dashboard/dashboard-page-shell";
import { getCurrentAppUser } from "@/lib/domain/users";

export const dynamic = "force-dynamic";

export default async function DashboardTeamPage() {
  const appUser = await getCurrentAppUser();

  if (!appUser) {
    return null;
  }

  const canManage = appUser.role === "super_admin" || appUser.role === "admin";

  return (
    <DashboardPageShell
      eyebrow="Team"
      title="Kelola mode kerja tim dan akses kolaborasi."
      description="Untuk saat ini akun masih bekerja dalam model single workspace. Halaman ini disiapkan sebagai fondasi saat fitur kolaborasi tim mulai dibuka."
    >
      <section className="grid gap-6 lg:grid-cols-3">
        <DashboardStatCard
          label="Mode workspace"
          value="Single"
          hint="Satu akun saat ini mengelola satu workspace utama."
        />
        <DashboardStatCard
          label="Akses admin"
          value={canManage ? "Aktif" : "Tidak"}
          hint="Admin dan super admin nantinya dapat mengelola anggota workspace."
        />
        <DashboardStatCard
          label="Status kolaborasi"
          value="Coming"
          hint="Fitur invite, permission, dan shared access belum dibuka."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <DashboardInfoCard
          title="Yang akan dibuka di tahap berikutnya"
          description="Saat fitur team dirilis, halaman ini akan menjadi pusat pengelolaan anggota, hak akses, dan kepemilikan website."
        >
          <ul className="space-y-3 text-sm leading-7 text-slate-600">
            <li>Undang anggota tim dengan email.</li>
            <li>Bagi akses editor, billing, atau admin.</li>
            <li>Kelola lebih dari satu website dalam satu workspace.</li>
          </ul>
        </DashboardInfoCard>
        <DashboardInfoCard
          title="Status akun saat ini"
          description="Akun Anda sudah bisa memakai semua alur inti secara personal: edit, preview, publish, dan kelola domain."
        >
          <div className="rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-7 text-slate-600">
            Untuk kebutuhan tim, langkah paling masuk akal berikutnya adalah menambah layer workspace dan permission model.
          </div>
        </DashboardInfoCard>
      </section>
    </DashboardPageShell>
  );
}
