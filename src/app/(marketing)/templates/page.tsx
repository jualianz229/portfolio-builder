import { MarketingShell } from "@/components/layout/marketing-shell";
import { TemplateExplorer } from "@/components/marketing/template-explorer";
import { TEMPLATE_LIBRARY } from "@/lib/templates/catalog";

export default function TemplatesPage() {
  return (
    <MarketingShell>
      <TemplateExplorer templates={TEMPLATE_LIBRARY} />
    </MarketingShell>
  );
}
