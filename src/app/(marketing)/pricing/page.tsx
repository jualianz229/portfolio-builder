import { MarketingShell } from "@/components/layout/marketing-shell";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";

const plans = [
  {
    name: "Starter",
    price: "Rp149k",
    note: "sekali publish",
    description: "Paling pas untuk personal portfolio yang ingin langsung online di subdomain Portoku.",
    features: [
      "Subdomain username.lotus.my.id",
      "1 website portfolio aktif",
      "Dashboard editor tanpa coding",
      "SEO dasar dan publish cepat",
    ],
    highlight: false,
  },
  {
    name: "Pro",
    price: "Rp299k",
    note: "untuk personal brand",
    description: "Untuk profile yang ingin terlihat lebih profesional dengan opsi custom domain onboarding.",
    features: [
      "Semua fitur Starter",
      "Bisa pakai custom domain",
      "Panduan setup DNS",
      "Prioritas aktivasi lebih cepat",
    ],
    highlight: true,
  },
  {
    name: "Studio",
    price: "Rp599k",
    note: "untuk agency kecil",
    description: "Cocok untuk studio atau tim kecil yang ingin website portfolio terasa lebih premium.",
    features: [
      "Semua fitur Pro",
      "Bantuan setup lebih intensif",
      "Cocok untuk client-facing profile",
      "Siap custom domain branding",
    ],
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F3F3F1_0%,#F8F8F6_48%,#F3F3F1_100%)]">
        <div className="absolute inset-0 opacity-70">
          <div className="lotus-hero-orb absolute -left-16 top-20 h-72 w-72 rounded-full bg-[color:rgba(32,39,52,0.12)] blur-3xl" />
          <div className="lotus-hero-orb-delay absolute right-0 top-12 h-80 w-80 rounded-full bg-[color:rgba(21,27,34,0.08)] blur-3xl" />
        </div>

        <div className="lotus-section relative mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--portoku-steel)]">
              Harga
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Paket publish yang sederhana, jelas, dan siap dipakai untuk go-live cepat.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Mulai dari subdomain Portoku, lalu naik ke paket yang mendukung custom domain saat
              personal brand atau bisnis kamu sudah siap tampil lebih serius.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-[2rem] border p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(15,23,42,0.12)] ${
                  plan.highlight
                    ? "portoku-dark-surface border-[var(--portoku-ink)] shadow-[0_24px_60px_rgba(21,27,34,0.18)]"
                    : "border-slate-200 bg-white text-slate-950"
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p
                      className={`text-sm font-semibold uppercase tracking-[0.24em] ${
                        plan.highlight ? "portoku-dark-text" : "text-[var(--portoku-steel)]"
                      }`}
                    >
                      {plan.name}
                    </p>
                    <div className="mt-4 flex items-end gap-2">
                      <span className={`font-display text-5xl font-semibold ${plan.highlight ? "portoku-dark-text" : ""}`}>
                        {plan.price}
                      </span>
                      <span className={plan.highlight ? "portoku-dark-muted pb-2 text-sm" : "pb-2 text-sm text-slate-500"}>
                        {plan.note}
                      </span>
                    </div>
                  </div>
                  {plan.highlight ? (
                    <span className="portoku-dark-pill rounded-full px-3 py-1 text-xs font-semibold">
                      Paling dicari
                    </span>
                  ) : null}
                </div>

                <p className={`mt-5 text-sm leading-7 ${plan.highlight ? "portoku-dark-muted" : "text-slate-600"}`}>
                  {plan.description}
                </p>

                <ul className={`mt-6 space-y-3 text-sm leading-7 ${plan.highlight ? "portoku-dark-muted" : "text-slate-700"}`}>
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckCircle2 className={`mt-1 size-4 shrink-0 ${plan.highlight ? "portoku-dark-text" : "text-[var(--portoku-steel)]"}`} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/register"
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                    plan.highlight
                      ? "portoku-btn-light"
                      : "portoku-btn-dark"
                  }`}
                >
                  Pilih Paket
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
