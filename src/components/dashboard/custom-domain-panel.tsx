"use client";

import { useState } from "react";
import { CheckCircle2, LoaderCircle, PlusCircle } from "lucide-react";
import { canUseCustomDomains } from "@/lib/domain/access";
import { AppUser, CustomDomainRecord } from "@/types/domain";
import { cn } from "@/lib/utils/cn";

export function CustomDomainPanel({
  initialDomains,
  appUser,
}: Readonly<{ initialDomains: CustomDomainRecord[]; appUser: AppUser }>) {
  const [domains, setDomains] = useState(initialDomains);
  const [domain, setDomain] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState<"save" | "verify" | null>(null);
  const canManageDomains = canUseCustomDomains(appUser);

  async function handleAddDomain() {
    setLoading("save");
    setMessage(null);

    try {
      const response = await fetch("/api/domains", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Gagal menyimpan domain.");
      }

      setDomains((current) => [payload, ...current.filter((item) => item.domain !== payload.domain)]);
      setDomain("");
      setMessage("Domain berhasil disimpan. Lanjutkan verifikasi DNS.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Gagal menyimpan domain.");
    } finally {
      setLoading(null);
    }
  }

  async function handleVerify(domainName: string) {
    setLoading("verify");
    setMessage(null);

    try {
      const response = await fetch("/api/domains/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ domain: domainName }),
      });
      const payload = await response.json();

      if (!response.ok) {
        throw new Error(payload.error || "Verifikasi domain gagal.");
      }

      setDomains((current) => current.map((item) => (item.id === payload.id ? payload : item)));
      setMessage(payload.verificationMessage);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Verifikasi domain gagal.");
    } finally {
      setLoading(null);
    }
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
      <p className="text-sm font-medium text-[var(--portoku-steel)]">Custom domain</p>
      <h2 className="mt-3 text-2xl font-semibold text-slate-950">
        Sambungkan domain sendiri ke website Anda
      </h2>
      <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-600">
        Tambahkan domain, arahkan DNS ke target yang ditentukan, lalu verifikasi langsung dari dashboard.
      </p>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <input
          value={domain}
          onChange={(event) => setDomain(event.target.value)}
          placeholder="contoh: portfolioanda.com"
          className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-[var(--portoku-steel)]"
        />
        <button
          type="button"
          onClick={() => void handleAddDomain()}
          disabled={loading !== null || !canManageDomains}
          className="portoku-btn-dark inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold disabled:opacity-60"
        >
          {loading === "save" ? <LoaderCircle className="size-4 animate-spin" /> : <PlusCircle className="size-4" />}
          Tambah domain
        </button>
      </div>

      {!canManageDomains ? (
        <div className="mt-4 rounded-[1.25rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Custom domain hanya tersedia untuk akun Paid Member, Admin, atau Super Admin.
        </div>
      ) : null}

      <div className="mt-6 rounded-[1.5rem] border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)] p-5 text-sm leading-7 text-[var(--portoku-ink)]">
        Arahkan `CNAME` domain Anda ke `cname.vercel-dns.com`, tunggu propagasi DNS,
        lalu klik verifikasi dari dashboard ini.
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        {[
          {
            title: "1. Tambahkan domain",
            description: "Masukkan domain utama atau subdomain yang ingin dipakai untuk website.",
          },
          {
            title: "2. Arahkan DNS",
            description: "Buat record CNAME ke `cname.vercel-dns.com` sesuai instruksi provider domain Anda.",
          },
          {
            title: "3. Verifikasi",
            description: "Klik verifikasi setelah DNS aktif agar status domain berubah menjadi verified.",
          },
        ].map((item) => (
          <div key={item.title} className="rounded-[1.25rem] border border-slate-200 bg-slate-50 p-4">
            <p className="text-sm font-semibold text-slate-950">{item.title}</p>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
          </div>
        ))}
      </div>

      {message ? (
        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700">
          {message}
        </div>
      ) : null}

      <div className="mt-6 space-y-4">
        {domains.length ? (
          domains.map((item) => (
            <article
              key={item.id}
              className="rounded-[1.5rem] border border-slate-200 p-5"
            >
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-950">{item.domain}</p>
                  <p className="mt-1 text-sm text-slate-500">Target DNS: {item.dnsTarget}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{item.verificationMessage}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={cn(
                      "rounded-full px-3 py-2 text-xs font-semibold uppercase tracking-[0.18em]",
                      item.status === "verified"
                        ? "bg-[var(--portoku-steel)] text-white"
                        : item.status === "failed"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-slate-100 text-slate-600",
                    )}
                  >
                    {mapDomainStatus(item.status)}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleVerify(item.domain)}
                    disabled={loading !== null || !canManageDomains}
                    className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 disabled:opacity-60"
                  >
                    {loading === "verify" ? <LoaderCircle className="size-4 animate-spin" /> : <CheckCircle2 className="size-4" />}
                    Verifikasi
                  </button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-[1.5rem] border border-dashed border-slate-300 p-6 text-sm text-slate-500">
            Belum ada custom domain yang ditambahkan.
          </div>
        )}
      </div>
    </section>
  );
}

function mapDomainStatus(status: CustomDomainRecord["status"]) {
  switch (status) {
    case "verified":
      return "Terverifikasi";
    case "pending_dns":
      return "Menunggu DNS";
    case "failed":
      return "Gagal";
    default:
      return "Draft";
  }
}
