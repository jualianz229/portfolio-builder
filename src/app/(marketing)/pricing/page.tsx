import { MarketingShell } from "@/components/layout/marketing-shell";

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="mx-auto w-full max-w-4xl px-6 py-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
          Harga
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-slate-950">
          Satu paket sederhana untuk validasi dan go-live.
        </h1>
        <div className="mt-10 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-medium text-slate-500">Publish sekali</p>
          <div className="mt-4 flex items-end gap-3">
            <span className="font-display text-6xl font-semibold text-slate-950">Rp149k</span>
            <span className="pb-3 text-slate-500">per aktivasi</span>
          </div>
          <ul className="mt-8 space-y-4 text-sm leading-7 text-slate-600">
            <li>Dashboard editor lengkap berbahasa Indonesia</li>
            <li>Hosting di Vercel dan subdomain `username.lotus.my.id`</li>
            <li>SEO metadata dinamis dan template siap pakai</li>
            <li>Integrasi pembayaran Midtrans QRIS</li>
          </ul>
        </div>
      </section>
    </MarketingShell>
  );
}
