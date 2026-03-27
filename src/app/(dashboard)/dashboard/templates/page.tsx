import Link from "next/link";
import { DashboardInfoCard, DashboardPageShell, DashboardStatCard } from "@/components/dashboard/dashboard-page-shell";
import { getCurrentTemplate } from "@/lib/domain/portfolio";
import { SECTION_LABELS } from "@/lib/templates/catalog";

export const dynamic = "force-dynamic";

export default async function DashboardTemplatesPage() {
  const template = await getCurrentTemplate();

  return (
    <DashboardPageShell
      eyebrow="Tampilan"
      title="Lihat tampilan aktif dan arah visual website Anda."
      description="Tampilan aktif menentukan ritme halaman publik. Gunakan halaman ini untuk memahami komposisi yang sedang dipakai sebelum berpindah ke editor atau katalog."
      actions={
        <Link href="/templates" className="portoku-btn-dark inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold">
          Buka katalog tampilan
        </Link>
      }
    >
      <section className="grid gap-6 lg:grid-cols-3">
        <DashboardStatCard
          label="Tampilan aktif"
          value={template.name}
          hint="Dipakai langsung untuk website publik Anda saat ini."
        />
        <DashboardStatCard
          label="Kategori"
          value={template.category}
          hint="Kategori ini membantu menentukan gaya layout dan tone visual."
        />
        <DashboardStatCard
          label="Section"
          value={String(template.sections.length)}
          hint="Jumlah section yang sedang dirender di halaman portfolio."
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <DashboardInfoCard
          title="Ringkasan tampilan"
          description={template.description}
        >
          <div className="rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-7 text-slate-600">
            Layout style: {template.layoutStyle || "canvas"}
          </div>
        </DashboardInfoCard>
        <DashboardInfoCard
          title="Section yang dipakai"
          description="Daftar ini menunjukkan susunan komponen utama dari tampilan yang aktif."
        >
          <div className="flex flex-wrap gap-2">
            {template.sections.map((section, index) => (
              <span
                key={`${section.type}-${section.variant}-${index}`}
                className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700"
              >
                {SECTION_LABELS[section.type]} · {section.variant}
              </span>
            ))}
          </div>
        </DashboardInfoCard>
      </section>
    </DashboardPageShell>
  );
}
