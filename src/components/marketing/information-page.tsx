import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MarketingShell } from "@/components/layout/marketing-shell";

type InformationSection = {
  title: string;
  paragraphs: string[];
  points?: string[];
};

type InformationPageProps = {
  eyebrow: string;
  title: string;
  lead: string;
  sections: InformationSection[];
  ctaTitle: string;
  ctaCopy: string;
  ctaHref: string;
  ctaLabel: string;
};

export function InformationPage({
  eyebrow,
  title,
  lead,
  sections,
  ctaTitle,
  ctaCopy,
  ctaHref,
  ctaLabel,
}: InformationPageProps) {
  return (
    <MarketingShell>
      <section className="relative overflow-hidden bg-[linear-gradient(180deg,#F3F3F1_0%,#F7F7F5_45%,#F3F3F1_100%)]">
        <div className="absolute inset-0 opacity-60">
          <div className="lotus-hero-orb absolute left-[-5rem] top-20 h-72 w-72 rounded-full bg-[color:rgba(32,39,52,0.09)] blur-3xl" />
          <div className="lotus-hero-orb-delay absolute right-[-2rem] top-16 h-80 w-80 rounded-full bg-[color:rgba(21,27,34,0.08)] blur-3xl" />
        </div>

        <div className="lotus-section relative mx-auto w-full max-w-5xl px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-[color:rgba(21,27,34,0.12)] bg-white/80 px-4 py-2 text-sm font-semibold text-[var(--portoku-ink)] transition hover:border-[color:rgba(21,27,34,0.2)] hover:bg-white"
          >
            <ArrowLeft className="size-4" />
            Kembali ke beranda
          </Link>

          <div className="mt-10 max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--portoku-steel)]">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--portoku-ink)] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-[color:rgba(21,27,34,0.72)]">{lead}</p>
          </div>

          <div className="mt-12 space-y-8">
            {sections.map((section) => (
              <article
                key={section.title}
                className="rounded-[2rem] border border-[color:rgba(21,27,34,0.08)] bg-white px-6 py-7 shadow-[0_20px_50px_rgba(21,27,34,0.06)] sm:px-8"
              >
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--portoku-ink)]">
                  {section.title}
                </h2>

                <div className="mt-5 space-y-4 text-base leading-8 text-[color:rgba(21,27,34,0.76)]">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.points?.length ? (
                  <ul className="mt-6 space-y-3 text-base leading-8 text-[color:rgba(21,27,34,0.78)]">
                    {section.points.map((point) => (
                      <li key={point} className="flex items-start gap-3">
                        <span className="mt-3 size-1.5 shrink-0 rounded-full bg-[var(--portoku-steel)]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </article>
            ))}
          </div>

          <div className="mt-12 rounded-[2rem] bg-[linear-gradient(135deg,#151B22_0%,#202734_100%)] px-6 py-8 text-[var(--portoku-paper)] shadow-[0_28px_70px_rgba(21,27,34,0.16)] sm:px-8">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[color:rgba(243,243,241,0.78)]">
              Langkah berikutnya
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight">{ctaTitle}</h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[color:rgba(243,243,241,0.86)]">
              {ctaCopy}
            </p>
            <Link
              href={ctaHref}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--portoku-paper)] px-5 py-3 text-sm font-semibold text-[var(--portoku-ink)] transition hover:bg-white"
            >
              {ctaLabel}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
