"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Sparkles,
} from "lucide-react";
import { TemplateThumbnail } from "@/components/portfolio/template-thumbnail";
import { buildTemplatePreviewCard } from "@/lib/templates/mock";
import { SECTION_LABELS } from "@/lib/templates/catalog";
import { TemplateDefinition } from "@/types/domain";

const pricingPlans = [
  {
    name: "Starter",
    price: "Rp149k",
    note: "sekali publish",
    description: "Paling pas untuk personal website dengan subdomain LOTUS yang siap tayang cepat.",
    features: [
      "Subdomain username.lotus.my.id",
      "1 website portfolio aktif",
      "SEO dasar dan live publish",
      "Edit konten tanpa coding",
    ],
    cta: "Pilih Starter",
    href: "/register",
    highlight: false,
  },
  {
    name: "Pro",
    price: "Rp299k",
    note: "siap domain sendiri",
    description: "Untuk pengguna yang ingin tampil lebih profesional dengan bantuan custom domain onboarding.",
    features: [
      "Semua fitur Starter",
      "Bisa pakai custom domain",
      "Onboarding DNS dibantu",
      "Prioritas aktivasi domain",
    ],
    cta: "Ambil Paket Pro",
    href: "/register",
    highlight: true,
  },
  {
    name: "Studio",
    price: "Rp599k",
    note: "untuk tim/agency",
    description: "Cocok untuk agency kecil atau studio yang butuh presentasi lebih matang dan setup lebih fleksibel.",
    features: [
      "Semua fitur Pro",
      "Prioritas support setup",
      "Cocok untuk client-facing profile",
      "Siap untuk custom domain branding",
    ],
    cta: "Diskusikan Studio",
    href: "/register",
    highlight: false,
  },
];

function shuffleItems<T>(items: T[]) {
  const cloned = [...items];

  for (let index = cloned.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [cloned[index], cloned[swapIndex]] = [cloned[swapIndex], cloned[index]];
  }

  return cloned;
}

function pickMixedTemplates(items: TemplateDefinition[], count: number) {
  const buckets = new Map<string, TemplateDefinition[]>();

  for (const template of shuffleItems(items)) {
    const list = buckets.get(template.category) || [];
    list.push(template);
    buckets.set(template.category, list);
  }

  const categoryOrder = shuffleItems(
    Array.from(buckets.keys()).map((category) => ({
      id: category,
      name: category,
    })),
  ).map((item) => item.id);

  const selected: TemplateDefinition[] = [];

  while (selected.length < count && categoryOrder.length) {
    let addedInRound = false;

    for (const category of categoryOrder) {
      const bucket = buckets.get(category);

      if (bucket?.length) {
        selected.push(bucket.shift()!);
        addedInRound = true;
      }

      if (selected.length >= count) {
        break;
      }
    }

    if (!addedInRound) {
      break;
    }
  }

  return selected;
}

export function HomeParallax({
  templates,
}: Readonly<{
  templates: TemplateDefinition[];
}>) {
  const [scrollY, setScrollY] = useState(0);
  const [shuffledTemplates, setShuffledTemplates] = useState(() => templates.slice(0, 9));
  const scrollTarget = useRef(0);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const shuffleId = window.requestAnimationFrame(() => {
      setShuffledTemplates(pickMixedTemplates(templates, 9));
    });

    const updateScroll = () => {
      setScrollY(scrollTarget.current);
      rafId.current = null;
    };

    const handleScroll = () => {
      scrollTarget.current = window.scrollY;

      if (rafId.current === null) {
        rafId.current = window.requestAnimationFrame(updateScroll);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.cancelAnimationFrame(shuffleId);

      if (rafId.current !== null) {
        window.cancelAnimationFrame(rafId.current);
      }
    };
  }, [templates]);

  const heroTemplates = useMemo(() => shuffledTemplates.slice(0, 3), [shuffledTemplates]);
  const collectionTemplates = useMemo(() => shuffledTemplates.slice(3, 9), [shuffledTemplates]);
  const accentGradients = useMemo(
    () => shuffledTemplates.slice(0, 4).map((template) => template.previewGradient),
    [shuffledTemplates],
  );

  return (
    <>
      <section className="relative overflow-hidden border-b border-[color:rgba(21,27,34,0.06)] bg-[linear-gradient(180deg,#F3F3F1_0%,#F8F8F6_68%,#F3F3F1_100%)]">
        <div className="absolute inset-0 overflow-hidden opacity-72">
          <div className="lotus-hero-grid absolute inset-0" />
          <div className="portoku-dot-field absolute inset-0" />
          <div className="portoku-aurora-layer absolute inset-0 opacity-68" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(243,243,241,0.28)_0%,rgba(243,243,241,0.2)_42%,rgba(243,243,241,0.34)_100%)]" />
          <div
            className="portoku-creative-glow absolute -left-20 top-20 h-72 w-72 rounded-full blur-3xl"
            style={{ background: accentGradients[0] || "linear-gradient(135deg,#151B22,#202734)" }}
          />
          <div
            className="portoku-creative-glow-slow absolute left-[22%] top-[38%] h-60 w-60 rounded-full blur-3xl"
            style={{ background: accentGradients[2] || accentGradients[0] || "linear-gradient(135deg,#202734,#151B22)" }}
          />
          <div
            className="portoku-creative-glow-delay absolute right-0 top-10 h-96 w-96 rounded-full blur-3xl"
            style={{ background: accentGradients[1] || "linear-gradient(135deg,#202734,#151B22)" }}
          />
          <div className="lotus-hero-orb absolute bottom-10 left-1/3 h-80 w-80 rounded-full bg-[color:rgba(243,243,241,0.96)] blur-3xl" />
          <div
            className="portoku-creative-glow absolute bottom-16 right-[26%] h-52 w-52 rounded-full blur-3xl"
            style={{ background: accentGradients[2] || accentGradients[0] || "linear-gradient(135deg,#202734,#151B22)" }}
          />
          <div
            className="portoku-creative-glow-slow absolute left-[18%] top-[12%] h-44 w-44 rounded-full blur-3xl"
            style={{ background: accentGradients[3] || accentGradients[1] || "linear-gradient(135deg,#202734,#151B22)" }}
          />
          <div
            className="portoku-creative-glow absolute right-[18%] bottom-[26%] h-56 w-56 rounded-full blur-3xl"
            style={{ background: accentGradients[0] || accentGradients[2] || "linear-gradient(135deg,#151B22,#202734)" }}
          />
          <div
            className="portoku-creative-glow-delay absolute bottom-[-2rem] left-[-1rem] h-72 w-72 rounded-full blur-3xl"
            style={{ background: accentGradients[1] || accentGradients[0] || "linear-gradient(135deg,#151B22,#202734)" }}
          />
          <div
            className="portoku-creative-glow-slow absolute right-[-3rem] bottom-[-2rem] h-72 w-72 rounded-full blur-3xl"
            style={{ background: accentGradients[3] || accentGradients[1] || "linear-gradient(135deg,#202734,#151B22)" }}
          />
        </div>

        <div className="relative mx-auto grid min-h-[calc(100svh-5.5rem)] w-full max-w-7xl gap-8 px-6 pb-16 pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(400px,520px)] lg:items-center lg:px-8 lg:pb-20 lg:pt-12">
          <div className="max-w-2xl space-y-6">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(21,27,34,0.08)] bg-[color:rgba(243,243,241,0.88)] px-4 py-2 text-sm font-semibold text-[var(--portoku-steel)] shadow-[0_10px_25px_rgba(21,27,34,0.04)] backdrop-blur">
                <Sparkles className="size-4" />
                Akusara Project menghadirkan Portoku
              </div>
              <h1 className="mt-4 max-w-[11ch] text-[clamp(3rem,6vw,5rem)] font-semibold leading-[0.94] tracking-tight text-slate-950">
                Branding Profesional, Jadi dalam Hitungan Menit.
              </h1>
              <p className="mt-4 max-w-xl text-[15px] leading-7 text-slate-600">
                Portoku membantu kamu membangun website personal yang terasa rapi, meyakinkan,
                dan siap tampil online tanpa memulai dari nol.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="#pricing"
                className="portoku-btn-dark inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition"
              >
                Lihat Harga
                <ArrowRight className="size-4" />
              </Link>
              <Link
                href="/templates"
                className="inline-flex items-center justify-center rounded-full border border-[color:rgba(21,27,34,0.1)] bg-[color:rgba(243,243,241,0.94)] px-6 py-3 text-sm font-semibold text-[var(--portoku-steel)] transition hover:border-[var(--portoku-steel)] hover:text-[var(--portoku-ink)]"
              >
                Lihat Semua Tampilan
              </Link>
            </div>

          </div>

          <div className="relative mx-auto w-full max-w-[500px] min-h-[500px] overflow-hidden pb-16 sm:min-h-[560px] sm:pb-20 lg:ml-auto lg:mr-0 lg:min-h-[640px] lg:pb-24">
            <div
              className="absolute left-[2%] top-0 w-[74%] sm:left-[4%] sm:w-[66%]"
              style={{
                transform: `translate3d(0, ${scrollY * 0.06}px, 0)`,
              }}
            >
              <div className="portoku-random-float-a rounded-[1.8rem] border border-[color:rgba(21,27,34,0.08)] bg-[color:rgba(243,243,241,0.98)] p-3">
                <TemplateFloatingCard template={heroTemplates[0]} tall />
              </div>
            </div>
            <div
              className="absolute right-0 top-20 w-[54%] sm:right-[2%] sm:w-[46%]"
              style={{
                transform: `translate3d(0, ${-scrollY * 0.035}px, 0)`,
              }}
            >
              <div className="portoku-random-float-b rounded-[1.8rem] border border-[color:rgba(21,27,34,0.08)] bg-[color:rgba(243,243,241,0.98)] p-3">
                <TemplateFloatingCard template={heroTemplates[1]} />
              </div>
            </div>
            <div
              className="absolute bottom-10 left-[14%] w-[56%] sm:bottom-12 sm:left-[19%] sm:w-[48%]"
              style={{
                transform: `translate3d(0, ${scrollY * 0.03}px, 0)`,
              }}
            >
              <div className="portoku-random-float-c rounded-[1.8rem] border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-ink)] p-3">
                <TemplateFloatingCard template={heroTemplates[2]} dark compact />
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-6 flex justify-center lg:bottom-8">
          <a
            href="#pilihan-tampilan"
            aria-label="Scroll ke section berikutnya"
            className="pointer-events-auto inline-flex size-11 animate-bounce items-center justify-center rounded-full border border-[color:rgba(21,27,34,0.08)] bg-white/88 text-[var(--portoku-ink)] shadow-[0_12px_28px_rgba(21,27,34,0.08)] backdrop-blur transition hover:bg-white"
          >
            <ChevronDown className="size-5" />
          </a>
        </div>
      </section>

      <section
        id="pilihan-tampilan"
        className="scroll-mt-24 border-y border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)]"
      >
        <div className="lotus-section mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--portoku-steel)]">
                Pilihan Tampilan
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950 sm:text-4xl">
                Pilih gaya website yang paling pas untuk cara kamu ingin dikenal.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Setiap tampilan dirancang untuk membantu profil, karya, dan pengalamanmu tampil
                lebih jelas, lebih rapi, dan lebih mudah dipercaya.
              </p>
            </div>
          </div>

          <div className="mt-8 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-3">
            {collectionTemplates.map((template, index) => (
              <TemplateCollectionCard
                key={`${template.id}-${index}`}
                template={template}
                offset={index % 2 === 0 ? scrollY * 0.01 : -scrollY * 0.008}
              />
            ))}
          </div>

          <div className="mt-10 flex justify-center pt-4">
            <Link
              href="/templates"
              className="inline-flex items-center gap-3 rounded-full border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-ink)] px-6 py-3 text-sm font-semibold text-white shadow-[0_18px_40px_rgba(21,27,34,0.12)] transition hover:-translate-y-0.5 hover:bg-[var(--portoku-steel)]"
            >
              Jelajahi semua tampilan
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <section id="pricing" className="scroll-mt-24 border-b border-[color:rgba(21,27,34,0.08)] bg-[linear-gradient(180deg,#F3F3F1_0%,#F8F8F6_100%)]">
        <div className="lotus-section mx-auto w-full max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--portoku-steel)]">
                Harga Publish
              </p>
              <h2 className="mt-3 text-2xl font-semibold text-slate-950 sm:text-4xl">
                Pilih paket yang paling pas untuk subdomain Portoku atau custom domain milikmu.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                Iya, custom domain bisa didukung. Paket Pro dan Studio sudah disiapkan untuk
                onboarding domain sendiri dengan bantuan setup DNS agar lebih aman dan rapi.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {pricingPlans.map((plan) => (
              <article
                key={plan.name}
                className={`rounded-[2rem] border p-8 shadow-sm ${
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
                      <span className={`text-5xl font-semibold ${plan.highlight ? "portoku-dark-text" : ""}`}>{plan.price}</span>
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
                  href={plan.href}
                  className={`mt-8 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                    plan.highlight
                      ? "portoku-btn-light"
                      : "portoku-btn-dark"
                  }`}
                >
                  {plan.cta}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function TemplateFloatingCard({
  template,
  tall,
  dark,
  compact,
}: Readonly<{
  template?: TemplateDefinition;
  tall?: boolean;
  dark?: boolean;
  compact?: boolean;
}>) {
  if (!template) {
    return null;
  }

  const preview = buildTemplatePreviewCard(template);

  return (
    <div
      className={`rounded-[1.6rem] ${dark ? "bg-[var(--portoku-ink)] text-white" : "bg-[var(--portoku-paper)] text-slate-950"}`}
    >
      <div className="overflow-hidden rounded-[1.4rem] border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)] p-3">
        <div className="mb-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-500">
          <span>{template.theme.label}</span>
          <span>{template.sections[0]?.variant}</span>
        </div>
        <TemplateThumbnail template={template} className={tall ? "bg-white" : "bg-white"} />
      </div>
      <div
        className={`${compact ? "px-2 pb-2 pt-3" : "px-2 pb-2 pt-4"} ${dark ? "text-[var(--portoku-paper)]" : "text-slate-600"}`}
      >
        <div
          className={`line-clamp-2 font-semibold ${compact ? "text-base" : "text-lg"} ${dark ? "text-white" : "text-slate-950"}`}
        >
          {template.name}
        </div>
        <div className={`mt-2 line-clamp-2 ${compact ? "text-[13px] leading-5" : "text-sm leading-6"}`}>
          {template.description}
        </div>
        <div
          className={`mt-3 font-medium ${compact ? "text-[11px]" : "text-xs"} ${dark ? "text-[var(--portoku-paper)]" : "text-slate-500"}`}
        >
          Preview live: {preview.name} | {preview.profession}
        </div>
      </div>
    </div>
  );
}

function TemplateCollectionCard({
  template,
  offset,
}: Readonly<{ template: TemplateDefinition; offset: number }>) {
  const preview = buildTemplatePreviewCard(template);

  return (
    <article className="h-full min-h-[42rem] rounded-[1.75rem] border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)] p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(21,27,34,0.12)]">
      <div className="flex h-full flex-col">
        <div className="overflow-hidden rounded-[1.4rem] shadow-[inset_0_1px_0_rgba(255,255,255,0.3)]" style={{ background: template.previewGradient }}>
          <div
            className="lotus-card-stack space-y-4 p-5 transition-transform duration-300"
            style={{ transform: `translate3d(0, ${offset}px, 0)` }}
          >
            <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.24em] text-black/45">
              <span>{template.theme.label}</span>
              <span>{template.category}</span>
            </div>
            <div className="overflow-hidden rounded-[1.2rem] border border-[color:rgba(21,27,34,0.08)] bg-[color:rgba(243,243,241,0.98)] p-3">
              <div className="overflow-hidden rounded-[1rem] bg-[var(--portoku-paper)]">
                <TemplateThumbnail template={template} className="bg-white" />
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.05fr_0.95fr]">
              <div className="rounded-[1rem] bg-[color:rgba(243,243,241,0.98)] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:rgba(21,27,34,0.48)]">
                  Proyek unggulan
                </div>
                <div className="mt-2 text-sm font-semibold text-[var(--portoku-ink)]">{preview.title}</div>
                <div className="mt-2 line-clamp-2 text-xs leading-5 text-[color:rgba(21,27,34,0.72)]">
                  {preview.subtitle}
                </div>
              </div>
              <div className="rounded-[1rem] bg-[color:rgba(243,243,241,0.98)] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[color:rgba(21,27,34,0.48)]">
                  Persona
                </div>
                <div className="mt-2 text-sm font-semibold text-[var(--portoku-ink)]">{preview.name}</div>
                <div className="mt-2 line-clamp-2 text-xs leading-5 text-[color:rgba(21,27,34,0.72)]">
                  {preview.profession}
                </div>
              </div>
            </div>
          </div>
        </div>

        <h3 className="mt-5 min-h-[4rem] text-2xl font-semibold text-slate-950">{template.name}</h3>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">{template.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {template.sections.map((section) => (
            <span
              key={`${template.id}-${section.type}-${section.variant}`}
              className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-600"
            >
              {SECTION_LABELS[section.type]}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

