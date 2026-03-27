import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Sparkles } from "lucide-react";
import { PortfolioSite } from "@/components/portfolio/portfolio-site";
import { getTemplateById } from "@/lib/templates/catalog";
import { buildTemplatePreviewBundle, buildTemplatePreviewCard } from "@/lib/templates/mock";

type PageProps = {
  params: Promise<{ siteName: string }>;
  searchParams: Promise<{ template?: string }>;
};

export default async function PreviewSitePage({ params, searchParams }: PageProps) {
  const { siteName } = await params;
  const { template: templateId } = await searchParams;

  if (!templateId) {
    notFound();
  }

  const template = getTemplateById(templateId);

  if (!template || template.id !== templateId) {
    notFound();
  }

  const previewBundle = buildTemplatePreviewBundle(template);
  const previewCard = buildTemplatePreviewCard(template);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#F3F3F1_0%,#F8F8F6_42%,#F3F3F1_100%)]">
      <div className="sticky top-0 z-30 border-b border-[color:rgba(21,27,34,0.06)] bg-[color:rgba(243,243,241,0.92)] px-4 py-4 backdrop-blur sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
              Preview Website
            </p>
            <h1 className="mt-2 text-xl font-semibold text-slate-950 sm:text-2xl">
              {siteName}.lotus.my.id
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Preview dummy untuk {previewCard.name}, {previewCard.profession}. URL ini aman untuk
              demo sebelum website benar-benar dipublish.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)] px-4 py-2 text-sm font-medium text-[var(--portoku-steel)]">
              <Sparkles className="size-4" />
              Preview mode
            </div>
            <Link
              href={`/register?template=${template.id}`}
              className="portoku-btn-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition"
            >
              Pakai tampilan ini
            </Link>
            <Link
              href="/templates"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              <ArrowLeft className="size-4" />
              Kembali ke pilihan tampilan
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1600px] px-4 py-6 sm:px-6">
        <PortfolioSite portfolio={previewBundle} framed={false} />
      </div>
    </div>
  );
}
