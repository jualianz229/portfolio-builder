import type { CSSProperties } from "react";
import { renderSection } from "@/lib/templates/renderer";
import { cn } from "@/lib/utils/cn";
import { PortfolioBundle, PortfolioSection } from "@/types/domain";

export function PortfolioSite({
  portfolio,
  preview,
}: Readonly<{ portfolio: PortfolioBundle; preview?: boolean }>) {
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
        "overflow-hidden rounded-[1.75rem] bg-[var(--lotus-page)] text-[var(--lotus-ink)]",
        preview ? "min-h-[calc(100vh-8rem)]" : "min-h-screen",
      )}
    >
      {portfolio.template.sections.map((section, index) => (
        <SectionSlot
          key={`${section.type}-${section.variant}-${index}`}
          portfolio={portfolio}
          section={section}
        />
      ))}
    </div>
  );
}

function SectionSlot({
  portfolio,
  section,
}: Readonly<{ portfolio: PortfolioBundle; section: PortfolioSection }>) {
  return renderSection(section, portfolio);
}
