import Link from "next/link";
import { ExternalLink, Globe, PencilLine, Sparkles } from "lucide-react";
import { AccountSecurityPanel } from "@/components/dashboard/account-security-panel";
import { DashboardInfoCard } from "@/components/dashboard/dashboard-page-shell";
import { CustomDomainPanel } from "@/components/dashboard/custom-domain-panel";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { canUseCustomDomains } from "@/lib/domain/access";
import { getCurrentUserCustomDomains } from "@/lib/domain/custom-domains";
import { getCurrentPortfolioData, getCurrentTemplate } from "@/lib/domain/portfolio";
import { getCurrentAppUser } from "@/lib/domain/users";
import { getPublicPortfolioUrl } from "@/lib/utils/domain";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [appUser, portfolio, template] = await Promise.all([
    getCurrentAppUser(),
    getCurrentPortfolioData(),
    getCurrentTemplate(),
  ]);

  if (!appUser) {
    return null;
  }

  const liveUrl = getPublicPortfolioUrl(appUser.username);
  const domains = await getCurrentUserCustomDomains();

  return (
    <div className="space-y-8">
      <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
          <p className="text-sm font-medium text-[var(--portoku-steel)]">Ringkasan Portfolio</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950">
            Halo, {portfolio.profile.fullName || "teman kreatif"}.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
            Portfolio Anda saat ini menggunakan template {template.name}. Edit data,
            cek preview, lalu publish saat siap menerima traffic.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/dashboard/editor"
              className="portoku-btn-dark inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition"
            >
              <PencilLine className="size-4" />
              Buka Editor
            </Link>
            <Link
              href="/dashboard/publish"
              className="inline-flex items-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-950 hover:text-slate-950"
            >
              <Sparkles className="size-4" />
              Publish Sekarang
            </Link>
          </div>
        </div>
        <div className="portoku-dark-surface rounded-[2rem] border border-slate-200 p-8 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="portoku-dark-muted text-sm">Status akun</p>
              <StatusBadge status={appUser.status} className="mt-3" />
            </div>
            <Globe className="portoku-dark-text size-5" />
          </div>
          <div className="portoku-dark-pill mt-8 rounded-[1.5rem] p-5">
            <p className="portoku-dark-muted text-sm">URL publik</p>
            <p className="portoku-dark-text mt-2 break-all text-lg font-semibold">{liveUrl}</p>
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              className="portoku-dark-text mt-5 inline-flex items-center gap-2 text-sm font-semibold"
            >
              Buka situs live
              <ExternalLink className="size-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-3">
        {[
          { label: "Project", value: portfolio.projects.length },
          { label: "Pengalaman", value: portfolio.experiences.length },
          { label: "Skill", value: portfolio.skills.length },
        ].map((item) => (
          <article
            key={item.label}
            className="rounded-[1.75rem] border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm text-slate-500">{item.label}</p>
            <p className="mt-4 font-display text-4xl font-semibold text-slate-950">
              {item.value}
            </p>
          </article>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <AccountSecurityPanel appUser={appUser} />
        {canUseCustomDomains(appUser) ? (
          <CustomDomainPanel initialDomains={domains} appUser={appUser} />
        ) : (
          <DashboardInfoCard
            title="Custom domain terkunci"
            description="Akun Free Member masih bisa menyusun konten dan tampilan. Custom domain dibuka setelah membership berubah ke paid."
          >
            <div className="rounded-[1.5rem] bg-slate-50 p-5 text-sm leading-7 text-slate-600">
              Gunakan Billing dan Publish untuk upgrade akun, lalu kembali ke dashboard ini untuk
              menyambungkan domain milik Anda sendiri.
            </div>
          </DashboardInfoCard>
        )}
      </section>
    </div>
  );
}
