import { DashboardInfoCard, DashboardPageShell, DashboardStatCard } from "@/components/dashboard/dashboard-page-shell";
import { getCurrentPortfolioData } from "@/lib/domain/portfolio";
import { getCurrentUserAnalyticsSnapshot } from "@/lib/domain/member-dashboard";

export const dynamic = "force-dynamic";

export default async function DashboardAnalyticsPage() {
  const [snapshot, portfolio] = await Promise.all([
    getCurrentUserAnalyticsSnapshot(),
    getCurrentPortfolioData(),
  ]);

  if (!snapshot.currentUser) {
    return null;
  }

  return (
    <DashboardPageShell
      eyebrow="Analytics"
      title="Lihat kesehatan website dan kesiapan konten."
      description="Analitik awal ini fokus pada kesiapan konten dan status operasional website. Tracking traffic publik bisa ditambahkan di tahap berikutnya."
    >
      <section className="grid gap-6 lg:grid-cols-4">
        <DashboardStatCard
          label="Project"
          value={String(portfolio.projects.length)}
          hint="Jumlah project yang tampil di website."
        />
        <DashboardStatCard
          label="Pengalaman"
          value={String(portfolio.experiences.length)}
          hint="Jumlah blok pengalaman yang siap dipublikasikan."
        />
        <DashboardStatCard
          label="Domain terverifikasi"
          value={String(snapshot.verifiedDomainCount)}
          hint="Domain custom yang sudah siap dipakai."
        />
        <DashboardStatCard
          label="Pembayaran sukses"
          value={String(snapshot.paidPayments.length)}
          hint="Memberi sinyal apakah akun sudah pernah melalui proses publish."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <DashboardInfoCard
          title="Kesiapan konten"
          description="Kualitas portfolio bergantung pada kelengkapan isi. Gunakan ringkasan ini untuk melihat bagian mana yang masih tipis."
        >
          <div className="space-y-3 text-sm leading-7 text-slate-600">
            <div>Foto profil: {portfolio.profile.photoUrl ? "sudah ada" : "belum ada"}</div>
            <div>Bio profil: {portfolio.profile.bio ? "sudah diisi" : "belum diisi"}</div>
            <div>Kontak email: {portfolio.contact.email ? "tersedia" : "belum diisi"}</div>
            <div>Skill utama: {portfolio.skills.length > 0 ? "sudah ada" : "belum ada"}</div>
          </div>
        </DashboardInfoCard>
        <DashboardInfoCard
          title="Arah berikutnya"
          description="Analytics di tahap ini masih operasional. Untuk tracking pengunjung, klik, dan performa template, kita butuh layer analytics tambahan."
        >
          <ul className="space-y-3 text-sm leading-7 text-slate-600">
            <li>Tambahkan analytics traffic publik per halaman.</li>
            <li>Tambahkan klik CTA dan conversion per tampilan.</li>
            <li>Tambahkan laporan tampilan yang paling sering dipilih pengguna.</li>
          </ul>
        </DashboardInfoCard>
      </section>
    </DashboardPageShell>
  );
}
