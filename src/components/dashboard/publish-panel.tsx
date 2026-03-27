"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { canPublishFromDashboard } from "@/lib/domain/access";
import { getPublicPortfolioUrl } from "@/lib/utils/domain";
import { AppUser } from "@/types/domain";
import { StatusBadge } from "@/components/dashboard/status-badge";

export function PublishPanel({ appUser }: Readonly<{ appUser: AppUser }>) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const liveUrl = getPublicPortfolioUrl(appUser.username);
  const canCheckout = canPublishFromDashboard(appUser) && appUser.status !== "active";

  async function handleCheckout() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/midtrans/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: 149000 }),
      });

      const payload = (await response.json()) as {
        redirect_url?: string;
        error?: string;
      };

      if (!response.ok || !payload.redirect_url) {
        throw new Error(payload.error || "Redirect Midtrans tidak tersedia.");
      }

      window.location.href = payload.redirect_url;
    } catch (checkoutError) {
      setError(
        checkoutError instanceof Error
          ? checkoutError.message
          : "Gagal memulai proses publish.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_0.8fr]">
      <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm font-medium text-[var(--portoku-steel)]">Publish website</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950">
          Aktifkan portfolio Anda ke domain publik.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          Setelah pembayaran berhasil, webhook Midtrans akan mengubah status akun
          menjadi active dan situs Anda tayang di {liveUrl}.
        </p>
        <div className="mt-6 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
          <p className="text-sm font-semibold text-slate-950">Yang akan aktif setelah publish</p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-[1rem] bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
              URL publik: <span className="font-semibold text-slate-950">{liveUrl}</span>
            </div>
            <div className="rounded-[1rem] bg-white px-4 py-3 text-sm text-slate-600 shadow-sm">
              Status akun: <span className="font-semibold text-slate-950">active</span>
            </div>
          </div>
        </div>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleCheckout}
            disabled={loading || !canCheckout}
            className="portoku-btn-dark inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition disabled:opacity-60"
          >
            {loading ? <LoaderCircle className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}
            {appUser.status === "active"
              ? "Website sudah aktif"
              : appUser.membership === "paid"
                ? "Akun paid sudah aktif"
                : "Bayar dan Publish"}
          </button>
          <StatusBadge status={appUser.status} />
        </div>
        {!canCheckout ? (
          <p className="mt-4 text-sm text-slate-600">
            Akun ini tidak perlu checkout lagi. Gunakan editor, domain, dan website live yang sudah tersedia.
          </p>
        ) : null}
        {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}
      </section>

      <section className="portoku-dark-surface rounded-[2rem] border border-slate-200 p-8">
        <p className="portoku-dark-muted text-sm">Ringkasan paket</p>
        <div className="portoku-dark-pill mt-6 rounded-[1.5rem] p-6">
          <div className="flex items-end gap-2">
            <span className="portoku-dark-text font-display text-5xl font-semibold">Rp149k</span>
            <span className="portoku-dark-muted pb-2 text-sm">sekali publish</span>
          </div>
          <ul className="portoku-dark-muted mt-6 space-y-3 text-sm leading-7">
            <li>Subdomain portfolio siap tayang</li>
            <li>Template dan SEO metadata aktif</li>
            <li>Status akun berubah ke active</li>
            <li>Siap lanjut ke custom domain dari dashboard</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
