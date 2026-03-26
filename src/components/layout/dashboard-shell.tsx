"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, LogOut, Palette, Settings2, Shield } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import { AppUser } from "@/types/domain";

const baseLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/editor", label: "Editor", icon: Palette },
  { href: "/dashboard/publish", label: "Publish", icon: Settings2 },
];

export function DashboardShell({
  appUser,
  children,
}: Readonly<{
  appUser: AppUser;
  children: React.ReactNode;
}>) {
  const pathname = usePathname();
  const navLinks =
    appUser.role === "admin"
      ? [...baseLinks, { href: "/admin", label: "Admin", icon: Shield }]
      : baseLinks;

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto grid min-h-screen w-full max-w-[1600px] lg:grid-cols-[280px_1fr]">
        <aside className="border-r border-slate-200 bg-white p-6">
          <Link href="/dashboard" className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Image
                src="/logo.webp"
                alt="LOTUS logo"
                width={48}
                height={48}
                className="size-full object-cover"
                priority
              />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-slate-950">LOTUS</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">Dashboard</p>
            </div>
          </Link>
          <div className="mt-8 rounded-[1.5rem] border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-950">{appUser.email}</p>
            <p className="mt-1 text-sm text-slate-500">@{appUser.username}</p>
          </div>
          <nav className="mt-8 space-y-2">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active =
                pathname === href || (href !== "/dashboard" && pathname.startsWith(href));

              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                    active
                      ? "bg-slate-950 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-950",
                  )}
                >
                  <Icon className="size-4" />
                  {label}
                </Link>
              );
            })}
          </nav>
          <form action="/auth/sign-out" method="post" className="mt-8">
            <button
              type="submit"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500"
            >
              <LogOut className="size-4" />
              Keluar
            </button>
          </form>
        </aside>
        <div className="p-6 lg:p-8">{children}</div>
      </div>
    </div>
  );
}
