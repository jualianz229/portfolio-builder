import type { Metadata } from "next";
import { PortfolioBundle } from "@/types/domain";

export function buildPortfolioMetadata(portfolio: PortfolioBundle | null): Metadata {
  if (!portfolio) {
    return {
      title: "Portfolio tidak ditemukan",
      description: "Portfolio ini belum aktif atau username tidak tersedia.",
    };
  }

  return {
    title: `${portfolio.profile.fullName} | ${portfolio.profile.profession}`,
    description: portfolio.profile.bio,
    openGraph: {
      title: `${portfolio.profile.fullName} | ${portfolio.profile.profession}`,
      description: portfolio.profile.bio,
      url: `https://${portfolio.user.username}.lotus.my.id`,
      siteName: "LOTUS Portfolio Builder",
    },
    twitter: {
      card: "summary_large_image",
      title: `${portfolio.profile.fullName} | ${portfolio.profile.profession}`,
      description: portfolio.profile.bio,
    },
  };
}
