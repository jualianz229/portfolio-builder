"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { PortfolioSite } from "@/components/portfolio/portfolio-site";
import { buildTemplatePreviewBundle } from "@/lib/templates/mock";
import { TemplateDefinition } from "@/types/domain";

export function TemplateThumbnail({
  template,
  className = "",
}: Readonly<{ template: TemplateDefinition; className?: string }>) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const bundle = useMemo(() => {
    if (!isVisible) {
      return null;
    }

    return buildTemplatePreviewBundle(template);
  }, [isVisible, template]);

  useEffect(() => {
    const node = ref.current;

    if (!node) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`lotus-template-shot relative overflow-hidden rounded-[1.25rem] ${className}`}
    >
      {bundle ? (
        <div className="pointer-events-none absolute left-0 top-0 h-[500%] w-[500%] origin-top-left scale-[0.2]">
          <PortfolioSite portfolio={bundle} framed={false} />
        </div>
      ) : (
        <div
          className="portoku-shimmer absolute inset-0 rounded-[1.25rem] border border-[color:rgba(21,27,34,0.06)]"
          style={{ background: template.previewGradient }}
        >
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(243,243,241,0.18),rgba(243,243,241,0.02))]" />
          <div className="absolute left-4 top-4 h-2.5 w-20 rounded-full bg-white/70" />
          <div className="absolute left-4 top-10 h-8 w-32 rounded-[1rem] bg-white/38" />
          <div className="absolute bottom-4 left-4 right-4 h-[42%] rounded-[1.25rem] border border-white/25 bg-[color:rgba(243,243,241,0.55)] backdrop-blur-sm" />
        </div>
      )}
    </div>
  );
}
