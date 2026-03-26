import Link from "next/link";
import { MarketingShell } from "@/components/layout/marketing-shell";

type AuthCardProps = {
  title: string;
  description: string;
  actionLabel: string;
  footerLabel: string;
  footerHref: string;
  footerAction: string;
  includeUsername?: boolean;
  selectedTemplateName?: string;
  selectedTemplateId?: string;
  action: (formData: FormData) => Promise<void>;
};

export function AuthCard({
  title,
  description,
  actionLabel,
  footerLabel,
  footerHref,
  footerAction,
  includeUsername,
  selectedTemplateName,
  selectedTemplateId,
  action,
}: AuthCardProps) {
  return (
    <MarketingShell>
      <section className="mx-auto flex w-full max-w-7xl flex-1 items-center px-6 py-20 lg:px-8">
        <div className="grid w-full gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-10 text-white">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-300">LOTUS</p>
            <h1 className="mt-6 font-display text-4xl font-semibold">{title}</h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">{description}</p>
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
            <form action={action} className="space-y-5">
              {selectedTemplateId ? (
                <>
                  <input type="hidden" name="templateId" value={selectedTemplateId} />
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                    Template dipilih:{" "}
                    <span className="font-semibold">{selectedTemplateName || selectedTemplateId}</span>
                  </div>
                </>
              ) : null}
              {includeUsername ? (
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-700">Username</span>
                  <input
                    name="username"
                    required
                    placeholder="wahyu"
                    className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500"
                  />
                </label>
              ) : null}
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Email</span>
                <input
                  name="email"
                  type="email"
                  required
                  placeholder="nama@email.com"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500"
                />
              </label>
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">Password</span>
                <input
                  name="password"
                  type="password"
                  required
                  minLength={8}
                  placeholder="Minimal 8 karakter"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-emerald-500"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
              >
                {actionLabel}
              </button>
            </form>
            <p className="mt-6 text-sm text-slate-500">
              {footerLabel}{" "}
              <Link href={footerHref} className="font-semibold text-slate-950">
                {footerAction}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
