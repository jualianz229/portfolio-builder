"use client";

import { useActionState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  CheckCircle2,
  LoaderCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { MarketingShell } from "@/components/layout/marketing-shell";
import { AuthActionState } from "@/lib/auth/actions";

const INITIAL_AUTH_STATE: AuthActionState = {
  success: false,
};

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
  action: (
    prevState: AuthActionState,
    formData: FormData,
  ) => Promise<AuthActionState>;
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
  const router = useRouter();
  const [state, formAction, pending] = useActionState(action, INITIAL_AUTH_STATE);
  const redirecting = state.success && Boolean(state.redirectTo);

  useEffect(() => {
    if (state.success && state.redirectTo) {
      router.replace(state.redirectTo);
      router.refresh();
    }
  }, [router, state.redirectTo, state.success]);

  const infoPoints = includeUsername
    ? [
        "Pilih username yang mudah diingat untuk alamat website Anda.",
        "Setelah daftar, Anda bisa langsung mulai mengisi profil dan karya.",
        "Semua perubahan bisa diedit lagi dari dashboard kapan saja.",
      ]
    : [
        "Masuk untuk melanjutkan pengaturan branding dan website Anda.",
        "Dashboard menyimpan profil, karya, pengalaman, dan kontak dalam satu tempat.",
        "Perubahan terakhir tetap tersimpan di akun Anda.",
      ];

  return (
    <MarketingShell>
      <section className="relative isolate overflow-hidden">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute left-[-8%] top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(32,39,52,0.12),transparent_70%)] blur-2xl" />
          <div className="absolute right-[-6%] top-16 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(21,27,34,0.12),transparent_72%)] blur-3xl" />
          <div className="absolute bottom-[-5%] left-1/3 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(243,243,241,0.92),transparent_72%)] blur-3xl" />
          <div className="absolute inset-x-0 top-0 h-[420px] bg-[linear-gradient(180deg,rgba(243,243,241,0.88),rgba(243,243,241,0.78)_58%,rgba(243,243,241,0.98))]" />
        </div>

        <div className="mx-auto flex w-full max-w-7xl items-center px-6 py-16 lg:px-8 lg:py-20">
          <div className="grid w-full gap-8 lg:grid-cols-[1.08fr_0.92fr]">
            <div className="portoku-dark-surface relative overflow-hidden rounded-[2rem] border border-[color:rgba(21,27,34,0.08)] p-8 shadow-[0_40px_120px_rgba(21,27,34,0.18)] lg:p-10">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(243,243,241,0.08),transparent_26%),radial-gradient(circle_at_bottom_right,rgba(32,39,52,0.22),transparent_30%)]" />

              <div className="relative">
                <div className="portoku-dark-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium uppercase tracking-[0.28em]">
                  <Sparkles className="size-3.5" />
                  Portoku by Akusara Project
                </div>

                <h1 className="portoku-dark-text mt-6 max-w-xl font-display text-4xl font-semibold leading-tight lg:text-5xl">
                  {title}
                </h1>
                <p className="portoku-dark-muted mt-4 max-w-2xl text-sm leading-7 lg:text-base">
                  {description}
                </p>

                <div className="portoku-dark-pill mt-8 inline-flex items-center gap-3 rounded-full px-4 py-2 text-sm">
                  <ShieldCheck className="portoku-dark-text size-4" />
                  Password wajib kombinasi huruf besar, huruf kecil, angka, dan simbol
                </div>

                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  <div className="portoku-dark-pill rounded-[1.5rem] p-5 backdrop-blur">
                    <p className="portoku-dark-muted text-xs uppercase tracking-[0.26em]">
                      Lebih cepat
                    </p>
                    <p className="portoku-dark-text mt-3 text-2xl font-semibold">Siap tayang</p>
                    <p className="portoku-dark-muted mt-2 text-sm leading-6">
                      Mulai dari struktur yang rapi, lalu sesuaikan bio, karya, dan kontak Anda.
                    </p>
                  </div>

                  <div className="portoku-dark-pill rounded-[1.5rem] p-5 backdrop-blur sm:translate-y-8">
                    <p className="portoku-dark-muted text-xs uppercase tracking-[0.26em]">
                      Lebih meyakinkan
                    </p>
                    <p className="portoku-dark-text mt-3 text-2xl font-semibold">Branding profesional</p>
                    <p className="portoku-dark-muted mt-2 text-sm leading-6">
                      Tampilan modern membantu profil Anda terlihat lebih siap untuk klien dan recruiter.
                    </p>
                  </div>
                </div>

                <div className="portoku-dark-pill mt-10 rounded-[1.75rem] p-5 backdrop-blur">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="portoku-dark-muted text-xs uppercase tracking-[0.26em]">
                        Yang akan Anda dapatkan
                      </p>
                      <p className="portoku-dark-text mt-2 text-lg font-semibold">
                        Branding Profesional, Jadi dalam Hitungan Menit.
                      </p>
                    </div>
                    <div className="hidden rounded-full border border-white/12 bg-[color:rgba(255,255,255,0.12)] p-3 sm:flex">
                      <ArrowUpRight className="portoku-dark-text size-5" />
                    </div>
                  </div>

                  <div className="mt-5 space-y-3">
                    {infoPoints.map((point) => (
                      <div
                        key={point}
                        className="portoku-dark-muted flex items-start gap-3 text-sm leading-6"
                      >
                        <CheckCircle2 className="portoku-dark-text mt-0.5 size-4 shrink-0" />
                        <span>{point}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="relative rounded-[2rem] border border-[color:rgba(23,37,42,0.08)] bg-[color:rgba(254,255,255,0.9)] p-8 shadow-[0_30px_90px_rgba(23,37,42,0.08)] backdrop-blur">
              <div className="pointer-events-none absolute right-6 top-6 h-20 w-20 rounded-full bg-[radial-gradient(circle,rgba(32,39,52,0.14),transparent_70%)] blur-2xl" />

              <div className="relative">
                {redirecting ? (
                  <div className="absolute inset-0 z-20 flex items-center justify-center rounded-[2rem] bg-[color:rgba(254,255,255,0.9)] backdrop-blur">
                    <div className="flex flex-col items-center gap-4 text-center">
                      <div className="relative flex size-16 items-center justify-center">
                        <span className="absolute inset-0 rounded-full border-2 border-slate-200" />
                        <span className="absolute inset-1 rounded-full border-2 border-transparent border-t-[var(--portoku-ink)] animate-spin" />
                        <LoaderCircle className="size-5 animate-pulse text-[var(--portoku-ink)]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-950">Menyiapkan dashboard</p>
                        <p className="mt-1 text-sm text-slate-500">
                          Tunggu sebentar, sesi login Anda sedang diproses.
                        </p>
                      </div>
                    </div>
                  </div>
                ) : null}

                <p className="text-xs uppercase tracking-[0.28em] text-slate-400">
                  {includeUsername ? "Buka akun baru" : "Masuk ke akun Anda"}
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-slate-950">
                  {includeUsername
                    ? "Bangun identitas digital yang siap dipercaya."
                    : "Lanjutkan pekerjaan Anda tanpa kehilangan ritme."}
                </h2>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {includeUsername
                    ? "Isi data penting Anda dengan rapi. Setelah akun aktif, Anda bisa langsung menata website, karya, dan kontak profesional dalam satu dashboard."
                    : "Masukkan email dan password Anda untuk membuka dashboard, memperbarui konten, dan melanjutkan proses publish website."}
                </p>

                <form action={formAction} noValidate className="mt-8 space-y-5">
                  {selectedTemplateId ? (
                    <>
                      <input type="hidden" name="templateId" value={selectedTemplateId} />
                      <div className="rounded-2xl border border-[color:rgba(32,39,52,0.16)] bg-[var(--portoku-paper)] px-4 py-3 text-sm text-[var(--portoku-steel)]">
                        Tampilan dipilih:{" "}
                        <span className="font-semibold">
                          {selectedTemplateName || selectedTemplateId}
                        </span>
                      </div>
                    </>
                  ) : null}

                  {includeUsername ? (
                    <label className="block">
                      <span className="mb-2 block text-sm font-medium text-slate-700">
                        Username
                      </span>
                      <input
                        name="username"
                        placeholder="Masukkan username Anda"
                        aria-invalid={Boolean(state.fieldErrors?.username)}
                        className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[var(--portoku-steel)]"
                      />
                      {state.fieldErrors?.username ? (
                        <p className="mt-2 text-sm text-rose-600">
                          {state.fieldErrors.username}
                        </p>
                      ) : null}
                    </label>
                  ) : null}

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Email
                    </span>
                    <input
                      name="email"
                      type="email"
                      placeholder="Masukkan email Anda"
                      aria-invalid={Boolean(state.fieldErrors?.email)}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[var(--portoku-steel)]"
                    />
                    {state.fieldErrors?.email ? (
                      <p className="mt-2 text-sm text-rose-600">{state.fieldErrors.email}</p>
                    ) : null}
                  </label>

                  <label className="block">
                    <span className="mb-2 block text-sm font-medium text-slate-700">
                      Password
                    </span>
                    <input
                      name="password"
                      type="password"
                      placeholder="Masukkan password yang Anda"
                      aria-invalid={Boolean(state.fieldErrors?.password)}
                      className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[var(--portoku-steel)]"
                    />
                    {state.fieldErrors?.password ? (
                      <p className="mt-2 text-sm text-rose-600">
                        {state.fieldErrors.password}
                      </p>
                    ) : null}
                  </label>

                  {state.formError ? (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm leading-6 text-rose-700">
                      {state.formError}
                    </div>
                  ) : null}

                  <button
                    type="submit"
                    disabled={pending || redirecting}
                    className="portoku-btn-dark flex w-full items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-semibold transition disabled:opacity-70"
                  >
                    {pending || redirecting ? <LoaderCircle className="size-4 animate-spin" /> : null}
                    {redirecting ? "Membuka dashboard..." : pending ? "Memproses..." : actionLabel}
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
          </div>
        </div>
      </section>
    </MarketingShell>
  );
}
