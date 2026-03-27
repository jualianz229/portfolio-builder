"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MouseEvent, useEffect, useState, useTransition } from "react";
import {
  Activity,
  CreditCard,
  Globe,
  Images,
  LayoutDashboard,
  LoaderCircle,
  LineChart,
  Palette,
  Settings2,
  Shield,
  UserCog,
  Users,
} from "lucide-react";
import { LogoutButton } from "@/components/dashboard/logout-button";
import { canSeeAdminArea } from "@/lib/domain/access";
import { formatAccountLevel } from "@/lib/domain/labels";
import { cn } from "@/lib/utils/cn";
import { AppUser } from "@/types/domain";

const baseLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/editor", label: "Editor", icon: Palette },
  { href: "/dashboard/publish", label: "Publish", icon: Settings2 },
  { href: "/dashboard/account", label: "Akun", icon: UserCog },
  { href: "/dashboard/billing", label: "Billing", icon: CreditCard },
  { href: "/dashboard/analytics", label: "Analytics", icon: LineChart },
  { href: "/dashboard/media", label: "Media", icon: Images },
  { href: "/dashboard/templates", label: "Tampilan", icon: Palette },
  { href: "/dashboard/team", label: "Team", icon: Users },
  { href: "/dashboard/activity", label: "Activity", icon: Activity },
];

const adminLinks = [
  { href: "/admin", label: "Pengguna", icon: Users },
  { href: "/admin/domains", label: "Domain", icon: Globe },
  { href: "/admin/payments", label: "Pembayaran", icon: CreditCard },
];

export function DashboardShell({
  appUser,
  children,
}: Readonly<{
  appUser: AppUser;
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();
  const showAdmin = canSeeAdminArea(appUser);
  const [pending, startTransition] = useTransition();
  const [pendingHref, setPendingHref] = useState<string | null>(null);

  useEffect(() => {
    setPendingHref(null);
  }, [pathname]);

  function handleNavigate(event: MouseEvent<HTMLAnchorElement>, href: string) {
    if (href === pathname || pendingHref === href) {
      event.preventDefault();
      return;
    }

    event.preventDefault();
    setPendingHref(href);
    startTransition(() => {
      router.push(href);
    });
  }

  return (
    <div className="min-h-screen bg-[var(--portoku-paper)]">
      <div className="mx-auto grid min-h-screen w-full max-w-[1600px] lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-slate-200 bg-white p-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image
                src="/logo.webp"
                alt="Akusara Project logo"
                width={48}
                height={48}
                className="size-full object-cover"
                priority
              />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-slate-950">Portoku</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Akusara Project</p>
            </div>
          </Link>
          <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-950">{appUser.email}</p>
            <p className="mt-1 text-sm text-slate-500">@{appUser.username}</p>
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {formatAccountLevel(appUser)}
            </p>
          </div>
          <nav className="mt-8 space-y-2">
            {baseLinks.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={(event) => handleNavigate(event, href)}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                    (pendingHref ? pendingHref === href : active)
                      ? "portoku-btn-dark"
                      : "text-slate-600 hover:bg-[var(--portoku-paper)] hover:text-slate-950",
                  )}
                >
                  {pendingHref === href ? (
                    <LoaderCircle className="size-4 animate-spin" />
                  ) : (
                    <Icon className="size-4" />
                  )}
                  {label}
                </Link>
              );
            })}
          </nav>
          {showAdmin ? (
            <div className="mt-8">
              <div className="mb-3 flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                <Shield className="size-3.5" />
                {appUser.role === "super_admin" ? "Super Admin" : "Admin"}
              </div>
              <nav className="space-y-2">
                {adminLinks.map(({ href, label, icon: Icon }) => {
                  const active =
                    pathname === href || (href !== "/admin" && pathname.startsWith(href));

                  return (
                    <Link
                      key={href}
                      href={href}
                      onClick={(event) => handleNavigate(event, href)}
                      className={cn(
                        "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                        (pendingHref ? pendingHref === href : active)
                          ? "portoku-btn-dark"
                          : "text-slate-600 hover:bg-[var(--portoku-paper)] hover:text-slate-950",
                      )}
                    >
                      {pendingHref === href ? (
                        <LoaderCircle className="size-4 animate-spin" />
                      ) : (
                        <Icon className="size-4" />
                      )}
                      {label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          ) : null}
          <LogoutButton />
        </aside>
        <div className="relative p-6 lg:p-8">
          {pending && pendingHref ? (
            <div className="absolute inset-0 z-20 flex items-start justify-center bg-[color:rgba(243,243,241,0.58)] pt-10 backdrop-blur-[2px]">
              <div className="inline-flex items-center gap-3 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm">
                <LoaderCircle className="size-4 animate-spin" />
                Membuka halaman...
              </div>
            </div>
          ) : null}
          {children}
        </div>
      </div>
    </div>
  );
}
