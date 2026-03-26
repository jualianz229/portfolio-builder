import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, Layers3, ShieldCheck } from "lucide-react";
import { MarketingShell } from "@/components/layout/marketing-shell";
import { SECTION_LABELS, TEMPLATE_LIBRARY } from "@/lib/templates/catalog";

const featureCards = [
  {
    title: "Edit tanpa coding",
    description:
      "Dashboard berbahasa Indonesia dengan autosave, live preview, dan struktur section yang mudah diatur.",
    icon: Layers3,
  },
  {
    title: "Publish dengan QRIS",
    description:
      "Integrasi Midtrans untuk alur pembayaran lokal yang familier bagi pengguna Indonesia.",
    icon: CheckCircle2,
  },
  {
    title: "Subdomain otomatis",
    description:
      "Setelah aktif, portfolio langsung tayang di format username.lotus.my.id lewat wildcard Cloudflare.",
    icon: Globe2,
  },
  {
    title: "Siap scale",
    description:
      "Supabase Auth, storage, multi-tenant routing, dan admin panel untuk operasional SaaS yang rapi.",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden border-b border-black/5 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.18),_transparent_30%),radial-gradient(circle_at_top_right,_rgba(245,158,11,0.18),_transparent_35%),linear-gradient(180deg,_#f8fff6_0%,_#fffdf6_45%,_#ffffff_100%)]">
        <div className="mx-auto grid w-full max-w-7xl gap-16 px-6 py-20 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="inline-flex rounded-full border border-emerald-300 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
              Portfolio SaaS untuk kreator dan profesional Indonesia
            </div>
            <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              Bangun portfolio cantik, bayar saat siap publish.
            </h1>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              LOTUS membantu pengguna memilih template, mengedit konten secara real-time,
              lalu menerbitkan website portfolio ke subdomain pribadi tanpa menyentuh kode.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                Mulai Gratis
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
              >
                Lihat Template
              </Link>
            </div>
            <p className="mt-6 text-sm font-medium text-slate-500">
              100 template one-page siap pakai dengan kombinasi layout dan tema berbeda.
            </p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-6 text-white shadow-2xl shadow-emerald-200/50">
            <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-6 backdrop-blur">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-emerald-300">
                <span>Live Preview</span>
                <span>wahyu.lotus.my.id</span>
              </div>
              <div className="mt-6 rounded-[1.5rem] bg-gradient-to-br from-emerald-400 via-emerald-300 to-amber-200 p-8 text-slate-950">
                <p className="text-sm font-medium uppercase tracking-[0.25em] text-slate-700">
                  UI Preview
                </p>
                <h2 className="mt-5 font-display text-4xl font-semibold">Wahyu Pratama</h2>
                <p className="mt-2 text-lg">Product Designer & Frontend Engineer</p>
                <p className="mt-5 max-w-md text-sm leading-7 text-slate-700">
                  Membantu startup membangun produk digital yang cepat, hangat, dan mudah
                  dipahami pengguna.
                </p>
              </div>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {Object.entries(SECTION_LABELS).map(([key, label]) => (
                  <div
                    key={key}
                    className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-200"
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Core Features
          </p>
          <h2 className="mt-4 font-display text-3xl font-semibold text-slate-950 sm:text-4xl">
            Dirancang untuk alur SaaS yang rapi sejak MVP.
          </h2>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-4">
          {featureCards.map(({ title, description, icon: Icon }) => (
            <article
              key={title}
              className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm shadow-slate-200/70"
            >
              <div className="inline-flex rounded-2xl bg-emerald-100 p-3 text-emerald-700">
                <Icon className="size-5" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-slate-50">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
                Template System
              </p>
              <h2 className="mt-4 font-display text-3xl font-semibold text-slate-950">
                JSON-driven, section-based, dan mudah diperluas.
              </h2>
            </div>
            <Link href="/templates" className="text-sm font-semibold text-slate-950">
              Buka katalog template
            </Link>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TEMPLATE_LIBRARY.slice(0, 6).map((template) => (
              <article
                key={template.id}
                className="rounded-[1.75rem] border border-slate-200 bg-white p-6"
              >
                <div
                  className="h-48 rounded-[1.25rem]"
                  style={{ background: template.previewGradient }}
                />
                <h3 className="mt-5 text-xl font-semibold text-slate-950">{template.name}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{template.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {template.sections.map((section) => (
                    <span
                      key={`${template.id}-${section.type}-${section.variant}`}
                      className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                    >
                      {SECTION_LABELS[section.type]}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
