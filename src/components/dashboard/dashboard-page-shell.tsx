import { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export function DashboardPageShell({
  eyebrow,
  title,
  description,
  actions,
  children,
}: Readonly<{
  eyebrow: string;
  title: string;
  description: string;
  actions?: ReactNode;
  children: ReactNode;
}>) {
  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[var(--portoku-steel)]">{eyebrow}</p>
          <h1 className="mt-3 font-display text-3xl font-semibold text-slate-950">{title}</h1>
          <p className="mt-4 text-sm leading-7 text-slate-600">{description}</p>
        </div>
        {actions ? <div className="flex flex-wrap gap-3">{actions}</div> : null}
      </section>
      {children}
    </div>
  );
}

export function DashboardStatCard({
  label,
  value,
  hint,
  dark = false,
}: Readonly<{
  label: string;
  value: string;
  hint: string;
  dark?: boolean;
}>) {
  return (
    <article
      className={cn(
        "rounded-[1.75rem] border p-6 shadow-sm",
        dark ? "portoku-dark-surface border-slate-200" : "border-slate-200 bg-white",
      )}
    >
      <p className={cn("text-sm", dark ? "portoku-dark-muted" : "text-slate-500")}>{label}</p>
      <p
        className={cn(
          "mt-4 font-display text-4xl font-semibold",
          dark ? "portoku-dark-text" : "text-slate-950",
        )}
      >
        {value}
      </p>
      <p
        className={cn(
          "mt-3 text-sm leading-6",
          dark ? "portoku-dark-muted" : "text-slate-600",
        )}
      >
        {hint}
      </p>
    </article>
  );
}

export function DashboardInfoCard({
  title,
  description,
  children,
}: Readonly<{
  title: string;
  description: string;
  children?: ReactNode;
}>) {
  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold text-slate-950">{title}</h2>
      <p className="mt-3 text-sm leading-7 text-slate-600">{description}</p>
      {children ? <div className="mt-5">{children}</div> : null}
    </section>
  );
}
