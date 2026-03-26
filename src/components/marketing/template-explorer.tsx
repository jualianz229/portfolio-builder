"use client";

import { useDeferredValue, useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Eye,
  Heart,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import { TemplateDefinition } from "@/types/domain";
import { cn } from "@/lib/utils/cn";

const categories = [
  "Discover",
  "Developer",
  "Designer",
  "Freelancer",
  "Agency",
  "Executive",
  "Minimal",
  "Dark",
] as const;

export function TemplateExplorer({
  templates,
}: Readonly<{ templates: TemplateDefinition[] }>) {
  const [query, setQuery] = useState("portfolio");
  const [activeCategory, setActiveCategory] =
    useState<(typeof categories)[number]>("Discover");
  const [sortBy, setSortBy] = useState<"Popular" | "Newest" | "A-Z">("Popular");
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateDefinition | null>(null);
  const deferredQuery = useDeferredValue(query);

  const visibleTemplates = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLowerCase();

    const filtered = templates.filter((template) => {
      const haystack = [
        template.name,
        template.description,
        template.theme.label,
        ...template.sections.map((section) => `${section.type} ${section.variant}`),
        ...deriveTags(template),
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery = !normalizedQuery || haystack.includes(normalizedQuery);
      const matchesCategory =
        activeCategory === "Discover" ||
        deriveTags(template).includes(activeCategory.toLowerCase());

      return matchesQuery && matchesCategory;
    });

    if (sortBy === "A-Z") {
      return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sortBy === "Newest") {
      return [...filtered].sort((a, b) => b.id.localeCompare(a.id));
    }

    return [...filtered].sort((a, b) => scoreTemplate(b) - scoreTemplate(a));
  }, [activeCategory, deferredQuery, sortBy, templates]);

  return (
    <div className="min-h-screen bg-[#fcfbf8] text-slate-950">
      <section className="border-b border-black/5 bg-white/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-6 py-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-1 items-center gap-4">
            <div className="hidden text-3xl font-semibold italic tracking-tight md:block">
              LOTUS
            </div>
            <div className="flex w-full max-w-2xl items-center rounded-full bg-[#f1f0f5] px-5 py-3">
              <Search className="mr-3 size-4 text-slate-500" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari template portfolio"
                className="w-full bg-transparent text-base outline-none placeholder:text-slate-500"
              />
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-6 text-sm font-medium text-slate-700">
            {["Shots", "Explore", "Hire Talent", "Get Hired", "Community"].map((item) => (
              <button key={item} type="button" className="inline-flex items-center gap-1">
                {item}
                <ChevronDown className="size-4" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link href="/register" className="text-sm font-semibold text-slate-900">
              Sign up
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-[#15132a] px-6 py-3 text-sm font-semibold text-white"
            >
              Log in
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-[1600px] px-6 pb-8 pt-14 text-center">
        <h1 className="font-display text-5xl font-semibold tracking-tight text-slate-950">
          Portfolio
        </h1>
        <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
          Explore 100 one-page portfolio templates for developers, designers, founders,
          freelancers, and modern digital professionals.
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-500">
          <span>Related:</span>
          {["personal", "agency", "catalogue", "responsive", "photography", "template"].map(
            (tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="rounded-full px-2 py-1 text-slate-800 transition hover:bg-slate-200/70"
              >
                {tag}
              </button>
            ),
          )}
        </div>
      </section>

      <section className="mx-auto flex w-full max-w-[1600px] flex-col gap-6 px-6 pb-8 xl:flex-row xl:items-center xl:justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            className="inline-flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800"
          >
            {sortBy}
            <ChevronDown className="size-4" />
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={cn(
                  "rounded-full px-5 py-3 text-sm font-medium transition",
                  activeCategory === category
                    ? "bg-white text-slate-950 shadow-sm"
                    : "text-slate-700 hover:bg-white/80",
                )}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() =>
            setSortBy((current) =>
              current === "Popular"
                ? "Newest"
                : current === "Newest"
                  ? "A-Z"
                  : "Popular",
            )
          }
          className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-800"
        >
          <SlidersHorizontal className="size-4" />
          Filters
        </button>
      </section>

      <section className="mx-auto w-full max-w-[1600px] px-6 pb-16">
        <div className="mb-6 flex items-center justify-between">
          <p className="text-sm text-slate-500">
            Menampilkan <span className="font-semibold text-slate-900">{visibleTemplates.length}</span>{" "}
            template
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
            <Sparkles className="size-4 text-pink-500" />
            Explorer mode
          </div>
        </div>

        <div className="grid auto-rows-[18rem] gap-8 md:grid-cols-2 xl:grid-cols-4">
          {visibleTemplates.map((template, index) => {
            const stats = getMockStats(template, index);
            const tags = deriveTags(template).slice(0, 3);
            const featured = index % 7 === 0 || index % 11 === 0;

            return (
              <article
                key={template.id}
                className={cn("group", featured ? "xl:col-span-2 xl:row-span-2" : "")}
              >
                <div
                  className="relative h-full overflow-hidden rounded-[1.6rem] border border-black/5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition duration-300 group-hover:-translate-y-1 group-hover:shadow-[0_20px_50px_rgba(15,23,42,0.12)]"
                  style={{ background: template.theme.pageBackground }}
                >
                  <div className="absolute inset-0 p-4">
                    <div className="h-full rounded-[1.3rem] border border-black/6 bg-white/70 p-3 backdrop-blur-sm">
                      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-500">
                        <span>{template.theme.label}</span>
                        <span>{template.sections[0]?.variant}</span>
                      </div>
                      <div
                        className={cn(
                          "mt-3 rounded-[1.1rem] p-5",
                          featured ? "min-h-[14rem]" : "",
                        )}
                        style={{ background: template.previewGradient }}
                      >
                        <div className="max-w-[80%]">
                          <div className="h-2.5 w-16 rounded-full bg-black/15" />
                          <div className="mt-4 h-10 w-40 rounded-2xl bg-black/15" />
                          <div className="mt-3 h-3 w-28 rounded-full bg-black/10" />
                          <div className={cn("mt-6 rounded-[1.2rem] bg-white/45", featured ? "h-32" : "h-20")} />
                        </div>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div className="h-18 rounded-[1rem] bg-slate-100/90" />
                        <div className="h-18 rounded-[1rem] bg-slate-100/90" />
                      </div>
                    </div>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 flex translate-y-3 items-center justify-between opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <button
                      type="button"
                      onClick={() => setSelectedTemplate(template)}
                      className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 shadow-lg"
                    >
                      <Eye className="size-4" />
                      Quick preview
                    </button>
                    <Link
                      href={`/register?template=${template.id}`}
                      className="rounded-full bg-[#15132a] px-4 py-2 text-sm font-semibold text-white shadow-lg"
                    >
                      Use template
                    </Link>
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-semibold text-slate-950">{template.name}</h2>
                    <p className="mt-1 max-w-[32ch] text-sm leading-6 text-slate-500">
                      {template.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="rounded-full bg-white p-2 text-slate-500 shadow-sm transition hover:text-pink-600"
                  >
                    <Heart className="size-4" />
                  </button>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={`${template.id}-${tag}`}
                      type="button"
                      onClick={() => setActiveCategory(mapTagToCategory(tag))}
                      className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm"
                    >
                      {tag}
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                  <div className="flex items-center gap-4">
                    <span>{stats.likes}</span>
                    <span>{stats.views}</span>
                  </div>
                  <Link
                    href={`/register?template=${template.id}`}
                    className="font-semibold text-slate-900 transition hover:text-pink-600"
                  >
                    Use template
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {selectedTemplate ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-6 backdrop-blur-sm">
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
            <button
              type="button"
              onClick={() => setSelectedTemplate(null)}
              className="absolute right-5 top-5 z-10 rounded-full bg-white/90 p-2 text-slate-600 shadow-sm"
            >
              <X className="size-4" />
            </button>

            <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
              <div className="border-r border-slate-200 p-6">
                <div
                  className="rounded-[1.75rem] p-5"
                  style={{ background: selectedTemplate.previewGradient }}
                >
                  <div className="rounded-[1.5rem] border border-black/8 bg-white/70 p-5 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                      <span>{selectedTemplate.theme.label}</span>
                      <span>{selectedTemplate.sections[0]?.variant}</span>
                    </div>
                    <div className="mt-5 grid gap-4">
                      <div className="h-24 rounded-[1.5rem] bg-white/80" />
                      <div className="grid grid-cols-2 gap-4">
                        <div className="h-36 rounded-[1.25rem] bg-white/80" />
                        <div className="h-36 rounded-[1.25rem] bg-white/65" />
                      </div>
                      <div className="grid grid-cols-3 gap-4">
                        <div className="h-20 rounded-[1rem] bg-white/80" />
                        <div className="h-20 rounded-[1rem] bg-white/80" />
                        <div className="h-20 rounded-[1rem] bg-white/80" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-pink-600">
                  Quick Preview
                </p>
                <h2 className="mt-4 font-display text-4xl font-semibold text-slate-950">
                  {selectedTemplate.name}
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {selectedTemplate.description}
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
                        {section.type} / {section.variant}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/register?template=${selectedTemplate.id}`}
                    className="inline-flex items-center justify-center rounded-full bg-[#15132a] px-6 py-3 text-sm font-semibold text-white"
                  >
                    Use this template
                  </Link>
                  <button
                    type="button"
                    onClick={() => setSelectedTemplate(null)}
                    className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700"
                  >
                    Back to gallery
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

function deriveTags(template: TemplateDefinition) {
  const tags = new Set<string>();
  const heroVariant = template.sections.find((section) => section.type === "hero")?.variant;

  tags.add(template.theme.id === "midnight" ? "dark" : "minimal");
  tags.add(
    heroVariant === "split" || heroVariant === "frame" ? "developer" : "designer",
  );
  tags.add(
    template.sections.some((section) => section.variant === "cards") ? "agency" : "freelancer",
  );
  tags.add(
    template.sections.some((section) => section.variant === "bars") ? "executive" : "discover",
  );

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
    case "dark":
      return "Dark";
    case "minimal":
      return "Minimal";
    default:
      return "Discover";
  }
}
