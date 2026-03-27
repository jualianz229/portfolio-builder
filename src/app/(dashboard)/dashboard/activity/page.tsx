import { DashboardInfoCard, DashboardPageShell, DashboardStatCard } from "@/components/dashboard/dashboard-page-shell";
import { getCurrentTemplate } from "@/lib/domain/portfolio";
import { getCurrentUserAnalyticsSnapshot } from "@/lib/domain/member-dashboard";

export const dynamic = "force-dynamic";

export default async function DashboardActivityPage() {
  const [snapshot, template] = await Promise.all([
    getCurrentUserAnalyticsSnapshot(),
    getCurrentTemplate(),
  ]);

  if (!snapshot.currentUser) {
    return null;
  }

  const lastPayment = snapshot.payments[0];
  const lastDomain = snapshot.domains[0];

  return (
    <DashboardPageShell
      eyebrow="Activity"
      title="Lihat ringkasan aktivitas akun dan website."
      description="Activity dipakai sebagai log sederhana agar Anda tahu apa yang sudah aktif, apa yang masih pending, dan apa langkah berikutnya."
    >
      <section className="grid gap-6 lg:grid-cols-3">
        <DashboardStatCard
          label="Status akun"
          value={snapshot.currentUser.status}
          hint="Menentukan apakah website masih draft atau sudah live."
        />
        <DashboardStatCard
          label="Domain terakhir"
          value={lastDomain?.status || "Belum ada"}
          hint="Status domain custom terakhir yang pernah diproses."
        />
        <DashboardStatCard
          label="Payment terakhir"
          value={lastPayment?.status || "Belum ada"}
          hint="Status pembayaran terbaru di akun ini."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <DashboardInfoCard
          title="Aktivitas terbaru"
          description="Ringkasan ini ditarik dari state akun saat ini. Event log detail bisa ditambah di tahap berikutnya."
        >
          <div className="space-y-4 text-sm leading-7 text-slate-600">
            <div>Template aktif: {template.name}</div>
            <div>Membership: {snapshot.currentUser.membership}</div>
            <div>Domain terakhir: {lastDomain?.domain || "Belum ada domain custom"}</div>
            <div>Order terakhir: {lastPayment?.order_id || "Belum ada pembayaran"}</div>
          </div>
        </DashboardInfoCard>
        <DashboardInfoCard
          title="Tindak lanjut"
          description="Gunakan rekomendasi ini untuk menjaga progres website tetap bergerak."
        >
          <ul className="space-y-3 text-sm leading-7 text-slate-600">
            <li>Lengkapi editor jika konten masih tipis.</li>
            <li>Publish jika status masih draft.</li>
            <li>Verifikasi custom domain jika domain masih pending.</li>
          </ul>
        </DashboardInfoCard>
      </section>
    </DashboardPageShell>
  );
}
