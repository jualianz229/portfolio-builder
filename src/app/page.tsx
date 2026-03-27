import { TEMPLATE_LIBRARY } from "@/lib/templates/catalog";
import { MarketingShell } from "@/components/layout/marketing-shell";
import { HomeParallax } from "@/components/marketing/home-parallax";

export default async function HomePage() {
  return (
    <MarketingShell>
      <HomeParallax templates={TEMPLATE_LIBRARY} />
    </MarketingShell>
  );
}
