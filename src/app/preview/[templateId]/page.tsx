import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Eye, Sparkles } from "lucide-react";
import { PortfolioSite } from "@/components/portfolio/portfolio-site";
import { buildTemplatePreviewBundle } from "@/lib/templates/mock";
import { getTemplateById, TEMPLATE_LIBRARY } from "@/lib/templates/catalog";

type PageProps = {
  params: Promise<{ templateId: string }>;
};

export async function generateStaticParams() {
  return TEMPLATE_LIBRARY.slice(0, 24).map((template) => ({
    templateId: template.id,
  }));
}

export default async function TemplatePreviewPage({ params }: PageProps) {
  const { templateId } = await params;
  const template = getTemplateById(templateId);

  if (!template || template.id !== templateId) {
    notFound();
  }

  const previewBundle = buildTemplatePreviewBundle(template);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F1_0%,#F8F8F6_48%,#F3F3F1_100%)]">
      <section className="border-b border-[color:rgba(21,27,34,0.08)] bg-[color:rgba(243,243,241,0.92)] backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 py-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)] px-4 py-2 text-sm font-semibold text-[var(--portoku-steel)]">
              <Sparkles className="size-4" />
              Preview template
            </div>
            <h1 className="mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl">
              {template.name}
            </h1>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Lihat struktur penuh template sebelum dipakai di editor. Halaman ini menampilkan
              contoh isi website dengan layout asli template.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={`/preview-site/${previewBundle.user.username}?template=${template.id}`}
              className="portoku-btn-dark inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition"
            >
              <Eye className="size-4" />
              Buka preview website
            </Link>
            <Link
              href={`/register?template=${template.id}`}
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
            >
              Pakai template ini
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6">
        <PortfolioSite portfolio={previewBundle} />
      </div>
    </div>
  );
}
