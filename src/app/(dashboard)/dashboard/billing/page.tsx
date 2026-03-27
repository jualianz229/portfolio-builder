import Link from "next/link";
import { DashboardInfoCard, DashboardPageShell, DashboardStatCard } from "@/components/dashboard/dashboard-page-shell";
import { getCurrentUserAnalyticsSnapshot } from "@/lib/domain/member-dashboard";

export const dynamic = "force-dynamic";

export default async function DashboardBillingPage() {
  const snapshot = await getCurrentUserAnalyticsSnapshot();
  const appUser = snapshot.currentUser;

  if (!appUser) {
    return null;
  }

  const lastPayment = snapshot.payments[0];

  return (
    <DashboardPageShell
      eyebrow="Billing"
      title="Pantau membership, pembayaran, dan kesiapan publish."
      description="Billing dipakai untuk melihat level akun saat ini, riwayat pembayaran, dan langkah menuju website yang aktif."
      actions={
        <Link href="/dashboard/publish" className="portoku-btn-dark inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold">
          Buka halaman publish
        </Link>
      }
    >
      <section className="grid gap-6 lg:grid-cols-3">
        <DashboardStatCard
          label="Membership aktif"
          value={appUser.membership === "paid" ? "Paid Member" : "Free Member"}
          hint="Membership gratis dipakai untuk edit draft. Membership berbayar membuka publish dan layanan lanjutan."
          dark
        />
        <DashboardStatCard
          label="Pembayaran sukses"
          value={String(snapshot.paidPayments.length)}
          hint="Menghitung transaksi dengan status paid, settlement, atau capture."
        />
        <DashboardStatCard
          label="Status akun"
          value={appUser.status}
          hint="Status aktif berarti website sudah bisa diakses publik."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <DashboardInfoCard
          title="Ringkasan langganan"
          description="Untuk saat ini produk memakai model sederhana: akun gratis untuk membangun draft dan akun berbayar untuk publish website."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-[1.25rem] border border-slate-200 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Free Member
              </div>
              <div className="mt-3 text-sm leading-7 text-slate-600">
                Edit konten, pilih tampilan, dan siapkan struktur website sebelum siap tayang.
              </div>
            </div>
            <div className="rounded-[1.25rem] border border-slate-200 p-4">
              <div className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Paid Member
              </div>
              <div className="mt-3 text-sm leading-7 text-slate-600">
                Publish ke subdomain publik, lanjut ke custom domain, dan jalankan website secara live.
              </div>
            </div>
          </div>
        </DashboardInfoCard>
        <DashboardInfoCard
          title="Riwayat terakhir"
          description="Pembayaran terakhir ditampilkan di sini agar tim Anda mudah mengecek status terkini."
        >
          {lastPayment ? (
            <div className="rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-7 text-slate-600">
              <div className="font-semibold text-slate-950">{lastPayment.order_id}</div>
              <div className="mt-2">Provider: {lastPayment.provider}</div>
              <div>Status: {lastPayment.status}</div>
              <div>Nominal: Rp{Number(lastPayment.amount).toLocaleString("id-ID")}</div>
            </div>
          ) : (
            <div className="rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-7 text-slate-600">
              Belum ada transaksi. Saat siap live, gunakan halaman Publish untuk memulai pembayaran.
            </div>
          )}
        </DashboardInfoCard>
      </section>
    </DashboardPageShell>
  );
}
