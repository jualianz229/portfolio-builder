import { DashboardInfoCard, DashboardPageShell, DashboardStatCard } from "@/components/dashboard/dashboard-page-shell";
import { getCurrentPortfolioData } from "@/lib/domain/portfolio";

export const dynamic = "force-dynamic";

export default async function DashboardMediaPage() {
  const portfolio = await getCurrentPortfolioData();
  const mediaCount = Number(Boolean(portfolio.profile.photoUrl)) + portfolio.projects.length;

  return (
    <DashboardPageShell
      eyebrow="Media"
      title="Kelola aset visual yang dipakai di website."
      description="Halaman ini merangkum gambar profil dan cover project yang sudah dipakai. Library media penuh bisa ditambah di tahap berikutnya."
    >
      <section className="grid gap-6 lg:grid-cols-3">
        <DashboardStatCard
          label="Aset terpakai"
          value={String(mediaCount)}
          hint="Menghitung foto profil dan seluruh gambar project yang aktif."
        />
        <DashboardStatCard
          label="Foto profil"
          value={portfolio.profile.photoUrl ? "1" : "0"}
          hint="Foto profil menjadi elemen paling penting di hero website."
        />
        <DashboardStatCard
          label="Cover project"
          value={String(portfolio.projects.length)}
          hint="Jumlah visual project yang ikut meramaikan portfolio."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <DashboardInfoCard
          title="Status media"
          description="Saat ini media mengikuti field gambar di editor portfolio. Tujuannya menjaga alur edit tetap sederhana."
        >
          <div className="rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-7 text-slate-600">
            Jika butuh media library terpisah, tahap berikutnya adalah menambah uploader, gallery internal, dan pemilih aset per section.
          </div>
        </DashboardInfoCard>
        <DashboardInfoCard
          title="Aset yang sedang aktif"
          description="Daftar ini membantu Anda memastikan gambar utama sudah konsisten dengan kualitas brand yang diinginkan."
        >
          <div className="space-y-3 text-sm leading-7 text-slate-600">
            <div>Foto profil: {portfolio.profile.photoUrl || "Belum diisi"}</div>
            {portfolio.projects.map((project) => (
              <div key={project.id}>
                {project.name}: {project.imageUrl || "Belum ada cover"}
              </div>
            ))}
          </div>
        </DashboardInfoCard>
      </section>
    </DashboardPageShell>
  );
}
