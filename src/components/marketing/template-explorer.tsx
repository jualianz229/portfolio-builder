"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Sparkles, X } from "lucide-react";
import { TemplateThumbnail } from "@/components/portfolio/template-thumbnail";
import { TemplateDefinition } from "@/types/domain";
import { cn } from "@/lib/utils/cn";
import { buildTemplatePreviewCard } from "@/lib/templates/mock";
import { SECTION_LABELS } from "@/lib/templates/catalog";

const categories = [
  "Semua",
  "Developer",
  "Designer",
  "Freelancer",
  "Agency",
  "Executive",
  "Minimal",
  "Dark",
] as const;

const ITEMS_PER_PAGE = 15;

export function TemplateExplorer({
  templates,
}: Readonly<{ templates: TemplateDefinition[] }>) {
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("Semua");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateDefinition | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const selectedPreviewCard = selectedTemplate
    ? buildTemplatePreviewCard(selectedTemplate)
    : null;

  const visibleTemplates = useMemo(() => {
    const filtered = templates.filter((template) => {
      if (activeCategory === "Semua") {
        return true;
      }

      return deriveTags(template).includes(activeCategory.toLowerCase());
    });

    return [...filtered].sort((a, b) => scoreTemplate(b) - scoreTemplate(a));
  }, [activeCategory, templates]);
  const accentGradients = useMemo(
    () => visibleTemplates.slice(0, 2).map((template) => template.previewGradient),
    [visibleTemplates],
  );

  const totalPages = Math.max(1, Math.ceil(visibleTemplates.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedTemplates = useMemo(() => {
    const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return visibleTemplates.slice(start, start + ITEMS_PER_PAGE);
  }, [safeCurrentPage, visibleTemplates]);

  function jumpToResults() {
    const target = document.getElementById("template-results");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-screen bg-[var(--portoku-paper)] text-slate-950">
      <section className="relative overflow-hidden border-b border-[color:rgba(21,27,34,0.08)] bg-[linear-gradient(180deg,#F3F3F1_0%,#F8F8F6_58%,#F3F3F1_100%)]">
        <div className="absolute inset-0 overflow-hidden opacity-70">
          <div className="lotus-hero-grid absolute inset-0" />
          <div
            className="portoku-creative-glow absolute -left-16 top-10 h-72 w-72 rounded-full blur-3xl"
            style={{ background: accentGradients[0] || "linear-gradient(135deg,#151B22,#202734)" }}
          />
          <div
            className="portoku-creative-glow-delay absolute right-0 top-16 h-80 w-80 rounded-full blur-3xl"
            style={{ background: accentGradients[1] || accentGradients[0] || "linear-gradient(135deg,#202734,#151B22)" }}
          />
        </div>

        <div className="lotus-section relative mx-auto w-full max-w-[1600px] px-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)] px-4 py-2 text-sm font-semibold text-[var(--portoku-steel)] shadow-[0_10px_25px_rgba(21,27,34,0.04)]">
          <Sparkles className="size-4" />
          Pilih gaya yang paling cocok
        </div>
        <h1 className="mt-6 font-display text-5xl font-semibold tracking-tight text-slate-950">
          Website yang siap membangun citra profesionalmu.
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          Jelajahi berbagai tampilan website modern untuk developer, designer, freelancer,
          agency, dan profesional digital. Pilih yang paling cocok, lalu mulai edit dalam
          hitungan menit.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => {
                setActiveCategory(category);
                setCurrentPage(1);
                jumpToResults();
              }}
              className={cn(
                "rounded-full px-5 py-3 text-sm font-medium transition",
                activeCategory === category
                  ? "bg-[var(--portoku-ink)] text-white shadow-[0_14px_28px_rgba(23,37,42,0.12)]"
                  : "bg-white text-[var(--portoku-steel)] shadow-sm hover:-translate-y-0.5 hover:bg-[var(--portoku-paper)] hover:shadow-[0_14px_28px_rgba(21,27,34,0.08)]",
              )}
            >
              {category}
            </button>
          ))}
        </div>
        </div>
      </section>

      <section className="mx-auto mt-8 w-full max-w-[1600px] px-6 pb-16">
        <div className="grid gap-8 xl:grid-cols-[280px_minmax(0,1fr)]">
          <aside className="xl:sticky xl:top-28 xl:self-start">
            <div className="rounded-[2rem] border border-[color:rgba(21,27,34,0.08)] bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--portoku-steel)]">
                Ringkasan
              </p>
              <h2 className="mt-4 text-2xl font-semibold text-slate-950">
                Jelajahi tampilan yang benar-benar siap dipakai.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Katalog ini dibatasi 20 item per render supaya tetap ringan, tapi kualitas preview
                dan detail tiap tampilan tetap utuh.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-[1.25rem] bg-slate-50 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Total
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-slate-950">{visibleTemplates.length}</div>
                </div>
                <div className="rounded-[1.25rem] bg-slate-50 p-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Per halaman
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-slate-950">{ITEMS_PER_PAGE}</div>
                </div>
              </div>

              <div className="mt-6">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Kategori aktif
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={`sidebar-${category}`}
                      type="button"
                      onClick={() => {
                        setActiveCategory(category);
                        setCurrentPage(1);
                        jumpToResults();
                      }}
                      className={cn(
                        "rounded-full px-3 py-2 text-xs font-semibold transition",
                        activeCategory === category
                          ? "bg-[var(--portoku-ink)] text-white"
                          : "bg-slate-100 text-slate-700",
                      )}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 rounded-[1.4rem] border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Fokus katalog
                </div>
                <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
                  <li>Preview lokal yang lebih stabil.</li>
                  <li>Layout niche yang tidak lagi hanya beda warna.</li>
                  <li>Masuk ke editor langsung setelah daftar.</li>
                </ul>
              </div>
            </div>
          </aside>

          <div>
        <div
          id="template-results"
          className="grid scroll-mt-24 items-stretch gap-8 md:grid-cols-2 2xl:grid-cols-3"
        >
          {paginatedTemplates.map((template, index) => {
            const absoluteIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE + index;
            const stats = getMockStats(template, absoluteIndex);
            const tags = deriveTags(template).slice(0, 3);
            const previewCard = buildTemplatePreviewCard(template);
            const previewHref = `/preview-site/${previewCard.slug}?template=${template.id}`;

            return (
              <article
                key={template.id}
                className="group flex h-full min-h-[31rem] flex-col rounded-[1.9rem] border border-[color:rgba(21,27,34,0.08)] bg-white p-5 shadow-[0_12px_32px_rgba(21,27,34,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_48px_rgba(21,27,34,0.1)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedTemplate(template)}
                  className="block text-left"
                >
                <div
                  className="relative aspect-[4/3] overflow-hidden rounded-[1.6rem] border border-[color:rgba(21,27,34,0.1)] shadow-[0_14px_36px_rgba(21,27,34,0.08),inset_0_0_0_1px_rgba(255,255,255,0.4)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_22px_56px_rgba(21,27,34,0.14)]"
                  style={{ background: template.theme.pageBackground }}
                >
                  <div className="absolute inset-0 p-4">
                    <div className="h-full rounded-[1.3rem] border border-[color:rgba(21,27,34,0.1)] bg-[color:rgba(243,243,241,0.98)] p-3 shadow-[0_10px_22px_rgba(21,27,34,0.06)]">
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                        <span>{template.theme.label}</span>
                        <span>{template.sections[0]?.variant}</span>
                      </div>
                      <div className="mt-3 overflow-hidden rounded-[1.1rem]">
                        <TemplateThumbnail template={template} className="bg-white" />
                      </div>
                      <div className="mt-3 grid grid-cols-3 gap-2.5">
                        <div className="rounded-[1rem] bg-[color:rgba(254,255,255,0.94)] p-3">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                            Proyek
                          </div>
                          <div className="mt-2 line-clamp-2 text-xs font-medium text-slate-700">
                            {previewCard.title}
                          </div>
                        </div>
                        <div className="rounded-[1rem] bg-[color:rgba(254,255,255,0.94)] p-3">
                          <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                            Gaya
                          </div>
                          <div className="mt-2 text-xs font-medium text-slate-700">
                            {template.category}
                          </div>
                        </div>
                        <div className="relative overflow-hidden rounded-[1rem] bg-[color:rgba(254,255,255,0.94)]">
                          <Image
                            src={previewCard.imageUrl}
                            alt={previewCard.name}
                            fill
                            sizes="(max-width: 1280px) 20vw, 180px"
                            className="object-cover"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                </button>

                <div className="mt-3 flex min-h-[5.5rem] items-start justify-between gap-4">
                  <div>
                    <h2 className="line-clamp-2 text-lg font-semibold text-slate-950">{template.name}</h2>
                    <p className="mt-1 line-clamp-3 max-w-[32ch] text-sm leading-6 text-slate-500">
                      {template.description}
                    </p>
                  </div>
                </div>

                <div className="mt-2 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={`${template.id}-${tag}`}
                      type="button"
                      onClick={() => {
                        setActiveCategory(mapTagToCategory(tag));
                        setCurrentPage(1);
                      }}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm transition hover:-translate-y-0.5 hover:bg-slate-50"
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between pt-3 text-sm text-slate-500">
                  <div className="flex items-center gap-4">
                    <span>{stats.likes}</span>
                    <span>{stats.views}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(template)}
                    className="font-semibold text-slate-900 transition hover:text-[var(--portoku-steel)]"
                  >
                    Buka preview
                  </button>
                </div>
              </article>
            );
          })}
            </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-500">
            Halaman <span className="font-semibold text-slate-900">{safeCurrentPage}</span> dari{" "}
            <span className="font-semibold text-slate-900">{totalPages}</span>, maksimal{" "}
            <span className="font-semibold text-slate-900">{ITEMS_PER_PAGE}</span> template per render.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
              disabled={safeCurrentPage === 1}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Sebelumnya
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={cn(
                  "size-10 rounded-full text-sm font-semibold transition",
                  safeCurrentPage === page
                    ? "bg-[var(--portoku-ink)] text-white"
                    : "border border-slate-200 bg-white text-slate-700",
                )}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))}
              disabled={safeCurrentPage === totalPages}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 disabled:cursor-not-allowed disabled:opacity-45"
            >
              Berikutnya
            </button>
          </div>
        </div>
          </div>
        </div>
      </section>

      {selectedTemplate && selectedPreviewCard ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-6 backdrop-blur-sm">
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/50 bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedTemplate(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-white/90 p-2 text-slate-600 shadow-sm"
            >
              <X className="size-4" />
            </button>

            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-r border-slate-200 p-6">
                <div className="rounded-[1.75rem] p-5" style={{ background: selectedTemplate.previewGradient }}>
                  <div className="rounded-[1.5rem] border border-[color:rgba(23,37,42,0.08)] bg-[color:rgba(254,255,255,0.92)] p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                      <span>{selectedTemplate.theme.label}</span>
                      <span>{selectedTemplate.sections[0]?.variant}</span>
                    </div>
                    <div className="mt-5 grid gap-4">
                      <div className="rounded-[1.5rem] bg-[color:rgba(254,255,255,0.95)] p-5">
                        <div className="text-2xl font-semibold text-slate-950">
                          {selectedPreviewCard.name}
                        </div>
                        <div className="mt-2 text-sm font-medium text-slate-500">
                          {selectedPreviewCard.profession}
                        </div>
                        <div className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                          {selectedPreviewCard.subtitle}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="relative h-36 overflow-hidden rounded-[1.25rem] bg-[color:rgba(254,255,255,0.95)]">
                          <Image
                            src={selectedPreviewCard.projectImageUrl}
                            alt={selectedPreviewCard.title}
                            fill
                            sizes="(max-width: 1024px) 50vw, 18rem"
                            className="object-cover"
                          />
                        </div>
                        <div className="relative h-36 overflow-hidden rounded-[1.25rem] bg-white/65">
                          <Image
                            src={selectedPreviewCard.imageUrl}
                            alt={selectedPreviewCard.name}
                            fill
                            sizes="(max-width: 1024px) 50vw, 18rem"
                            className="object-cover"
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-20 rounded-[1rem] bg-[color:rgba(254,255,255,0.95)]" />
                        <div className="h-20 rounded-[1rem] bg-[color:rgba(254,255,255,0.95)]" />
                        <div className="h-20 rounded-[1rem] bg-[color:rgba(254,255,255,0.95)]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--portoku-steel)]">
                  Preview Website
                </p>
                <h2 className="mt-4 font-display text-4xl font-semibold text-slate-950">
                  {selectedTemplate.name}
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {selectedTemplate.description} Cocok untuk pengguna yang ingin langsung punya
                  website portfolio profesional tanpa mulai dari nol.
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {deriveTags(selectedTemplate).map((tag) => (
                    <span
                      key={`${selectedTemplate.id}-${tag}`}
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-semibold text-slate-900">Sections</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedTemplate.sections.map((section) => (
                      <span
                        key={`${selectedTemplate.id}-${section.type}-${section.variant}`}
                        className="rounded-full bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-sm"
                      >
                      {SECTION_LABELS[section.type]} / {section.variant}
                    </span>
                  ))}
                </div>
              </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/preview-site/${selectedPreviewCard.slug}?template=${selectedTemplate.id}`}
                    className="inline-flex items-center justify-center rounded-full bg-[var(--portoku-ink)] px-6 py-3 text-sm font-semibold text-white"
                  >
                    Buka preview penuh
                  </Link>
                  <Link
                    href={`/register?template=${selectedTemplate.id}`}
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700"
                  >
                    Daftar dan pakai template
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(null)}
                    className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function mapTagToCategory(tag: string): (typeof categories)[number] {
  const normalized = tag.toLowerCase();

  switch (normalized) {
    case "developer":
      return "Developer";
    case "designer":
      return "Designer";
    case "freelancer":
      return "Freelancer";
    case "agency":
      return "Agency";
    case "executive":
      return "Executive";
    case "minimal":
      return "Minimal";
    case "dark":
      return "Dark";
    default:
      return "Semua";
  }
}

function deriveTags(template: TemplateDefinition) {
  const tags = new Set<string>();

  tags.add(template.category);

  if (template.theme.id === "midnight") {
    tags.add("dark");
  }

  if (template.category !== "minimal" && template.sections.some((section) => section.variant === "minimal")) {
    tags.add("minimal");
  }

  return [...tags];
}

function scoreTemplate(template: TemplateDefinition) {
  return (
    template.name.length +
    template.sections.length * 10 +
    (template.theme.id === "midnight" ? 40 : 0) +
    (template.sections.some((section) => section.variant === "cards") ? 20 : 0)
  );
}

function getMockStats(template: TemplateDefinition, index: number) {
  const base = scoreTemplate(template) + index * 17;

  return {
    likes: `${900 + (base % 3200)}`,
    views: `${420 + (base % 970)}k`,
  };
}
