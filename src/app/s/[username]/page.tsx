import { notFound } from "next/navigation";
import { PortfolioSite } from "@/components/portfolio/portfolio-site";
import { getPortfolioByUsername } from "@/lib/domain/portfolio";
import { buildPortfolioMetadata } from "@/lib/seo/metadata";

export const dynamic = "force-dynamic";

type PageProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { username } = await params;
  const portfolio = await getPortfolioByUsername(username);
  return buildPortfolioMetadata(portfolio);
}

export default async function PublicPortfolioPage({ params }: PageProps) {
  const { username } = await params;
  const portfolio = await getPortfolioByUsername(username);

  if (!portfolio) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--lotus-page)]">
      <PortfolioSite portfolio={portfolio} />
    </div>
  );
}
