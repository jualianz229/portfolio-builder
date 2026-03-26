"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle } from "lucide-react";
import { getPublicPortfolioUrl } from "@/lib/utils/domain";
import { AppUser } from "@/types/domain";
import { StatusBadge } from "@/components/dashboard/status-badge";

export function PublishPanel({ appUser }: Readonly<{ appUser: AppUser }>) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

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
        <p className="text-sm font-medium text-emerald-600">Publish website</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950">
          Aktifkan portfolio Anda ke domain publik.
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
          Setelah pembayaran berhasil, webhook Midtrans akan mengubah status akun
          menjadi active dan situs Anda tayang di {getPublicPortfolioUrl(appUser.username)}.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={handleCheckout}
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 disabled:opacity-60"
          >
            {loading ? <LoaderCircle className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}
            Bayar dan Publish
          </button>
          <StatusBadge status={appUser.status} />
        </div>
        {error ? <p className="mt-4 text-sm text-rose-600">{error}</p> : null}
      </section>

      <section className="rounded-[2rem] border border-slate-200 bg-slate-950 p-8 text-white">
        <p className="text-sm text-slate-300">Ringkasan paket</p>
        <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-6">
          <div className="flex items-end gap-2">
            <span className="font-display text-5xl font-semibold">Rp149k</span>
            <span className="pb-2 text-sm text-slate-300">sekali publish</span>
          </div>
          <ul className="mt-6 space-y-3 text-sm leading-7 text-slate-200">
            <li>Subdomain portfolio siap tayang</li>
            <li>Template dan SEO metadata aktif</li>
            <li>Status akun berubah ke active</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
