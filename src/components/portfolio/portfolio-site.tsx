import type { CSSProperties } from "react";
import Link from "next/link";
import { renderSection } from "@/lib/templates/renderer";
import { cn } from "@/lib/utils/cn";
import { PortfolioBundle, PortfolioSection } from "@/types/domain";

export function PortfolioSite({
  portfolio,
  preview,
  framed = true,
}: Readonly<{ portfolio: PortfolioBundle; preview?: boolean; framed?: boolean }>) {
  const layoutStyle = portfolio.template.layoutStyle || "canvas";
  const sectionLinks = portfolio.template.sections.map((section, index) => ({
    id: `section-${index}-${section.type}`,
    label: SECTION_NAMES[section.type],
  }));
  const style = {
    "--lotus-accent": portfolio.template.theme.accent,
    "--lotus-accent-soft": portfolio.template.theme.accentSoft,
    "--lotus-accent-strong": portfolio.template.theme.accentStrong,
    "--lotus-page": portfolio.template.theme.pageBackground,
    "--lotus-surface": portfolio.template.theme.surface,
    "--lotus-surface-alt": portfolio.template.theme.surfaceAlt,
    "--lotus-panel": portfolio.template.theme.panel,
    "--lotus-panel-ink": portfolio.template.theme.panelInk,
    "--lotus-ink": portfolio.template.theme.ink,
    "--lotus-muted": portfolio.template.theme.muted,
    "--lotus-border": portfolio.template.theme.border,
    "--lotus-hero": portfolio.template.theme.heroGradient,
  } as CSSProperties;

  return (
    <div
      style={style}
      className={cn(
        "overflow-hidden bg-[var(--lotus-page)] text-[var(--lotus-ink)]",
        framed && "rounded-[1.75rem]",
        preview ? "min-h-[calc(100vh-8rem)]" : "min-h-screen",
        layoutStyle === "campaign" && "bg-[linear-gradient(180deg,var(--lotus-page)_0%,var(--lotus-surface)_100%)]",
      )}
    >
      <PortfolioChrome portfolio={portfolio} sectionLinks={sectionLinks} preview={preview} />
      <div className={cn("mx-auto", getLayoutWidth(layoutStyle))}>
        {portfolio.template.sections.map((section, index) => (
          <SectionSlot
            key={`${section.type}-${section.variant}-${index}`}
            portfolio={portfolio}
            section={section}
            sectionId={sectionLinks[index]?.id}
            className={getSectionShellClass(layoutStyle, index)}
          />
        ))}
      </div>
      <PortfolioFooter portfolio={portfolio} />
    </div>
  );
}

function SectionSlot({
  portfolio,
  section,
  sectionId,
  className,
}: Readonly<{
  portfolio: PortfolioBundle;
  section: PortfolioSection;
  sectionId?: string;
  className?: string;
}>) {
  return (
    <div id={sectionId} className={className}>
      {renderSection(section, portfolio)}
    </div>
  );
}

const SECTION_NAMES: Record<PortfolioSection["type"], string> = {
  hero: "Hero",
  about: "Tentang",
  projects: "Karya",
  experience: "Pengalaman",
  skills: "Skill",
  contact: "Kontak",
};

function PortfolioChrome({
  portfolio,
  sectionLinks,
  preview,
}: Readonly<{
  portfolio: PortfolioBundle;
  sectionLinks: Array<{ id: string; label: string }>;
  preview?: boolean;
}>) {
  const layoutStyle = portfolio.template.layoutStyle || "canvas";

  return (
    <div
      className={cn(
        "sticky top-0 z-20 border-b border-[var(--lotus-border)] backdrop-blur",
        layoutStyle === "campaign"
          ? "bg-[color:color-mix(in_srgb,var(--lotus-panel)_78%,transparent)] text-[var(--lotus-panel-ink)]"
          : "bg-[color:color-mix(in_srgb,var(--lotus-page)_88%,transparent)]",
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.28em] opacity-70">
            {preview ? "Preview website" : "Website publik"}
          </div>
          <div className="mt-1 flex flex-wrap items-center gap-3">
            <h1 className="text-lg font-semibold">{portfolio.profile.fullName}</h1>
            <span className="text-sm opacity-70">{portfolio.profile.profession}</span>
          </div>
        </div>
        <nav className="flex flex-wrap items-center gap-2">
          {sectionLinks.map((item) => (
            <Link
              key={item.id}
              href={`#${item.id}`}
              className={cn(
                "rounded-full border px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em] transition",
                layoutStyle === "campaign"
                  ? "border-white/12 bg-white/5 text-[var(--lotus-panel-ink)]"
                  : "border-[var(--lotus-border)] bg-[var(--lotus-surface)] text-[var(--lotus-ink)]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

function PortfolioFooter({ portfolio }: Readonly<{ portfolio: PortfolioBundle }>) {
  return (
    <footer className="border-t border-[var(--lotus-border)] px-6 py-10 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[var(--lotus-accent)]">
            {portfolio.template.name}
          </div>
          <div className="mt-3 text-2xl font-semibold text-[var(--lotus-ink)]">
            {portfolio.profile.fullName}
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[var(--lotus-muted)]">
            {portfolio.profile.bio}
          </p>
        </div>
        <div className="text-sm text-[var(--lotus-muted)]">
          <div>{portfolio.contact.email}</div>
          <div className="mt-2">{portfolio.user.username}.lotus.my.id</div>
        </div>
      </div>
    </footer>
  );
}

function getLayoutWidth(layoutStyle: NonNullable<PortfolioBundle["template"]["layoutStyle"]>) {
  switch (layoutStyle) {
    case "board":
      return "max-w-[1200px]";
    case "editorial":
      return "max-w-[1320px]";
    case "campaign":
      return "max-w-[1480px]";
    case "minimal":
      return "max-w-[1100px]";
    default:
      return "max-w-[1280px]";
  }
}

function getSectionShellClass(
  layoutStyle: NonNullable<PortfolioBundle["template"]["layoutStyle"]>,
  index: number,
) {
  if (layoutStyle === "minimal") {
    return index % 2 === 1 ? "border-y border-[var(--lotus-border)]" : "";
  }

  if (layoutStyle === "editorial") {
    return index % 2 === 0 ? "bg-[color:color-mix(in_srgb,var(--lotus-surface)_70%,transparent)]" : "";
  }

  if (layoutStyle === "board") {
    return "px-2 lg:px-4";
  }

  if (layoutStyle === "campaign") {
    return index === 0 ? "" : "px-2 lg:px-3";
  }

  return "";
}
