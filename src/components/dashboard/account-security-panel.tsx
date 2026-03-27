"use client";

import { FormEvent, useState } from "react";
import { KeyRound, ShieldCheck } from "lucide-react";
import { formatMembership, formatRole, formatStatus } from "@/lib/domain/labels";
import { AppUser } from "@/types/domain";

export function AccountSecurityPanel({
  appUser,
}: Readonly<{
  appUser: AppUser;
}>) {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage(null);
    setError(null);

    if (!password || !confirmPassword) {
      setError("Password baru dan konfirmasi password wajib diisi.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak sama.");
      return;
    }

    if (password.length < 8) {
      setError("Password minimal 8 karakter.");
      return;
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).+$/.test(password)) {
      setError(
        "Password harus memakai huruf besar, huruf kecil, angka, dan simbol. Contoh pola: Ba#4xxxx",
      );
      return;
    }

    setSaving(true);

    try {
      const response = await fetch("/api/account/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const payload = (await response.json()) as { ok?: boolean; error?: string; message?: string };

      if (!response.ok || !payload.ok) {
        throw new Error(payload.error || "Gagal mengganti password.");
      }

      setPassword("");
      setConfirmPassword("");
      setMessage(payload.message || "Password berhasil diperbarui.");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Gagal mengganti password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[var(--portoku-steel)]">Akun & Keamanan</p>
          <h2 className="mt-2 text-2xl font-semibold text-slate-950">Atur role dan password akun</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
            Role aplikasi dibaca dari tabel pengguna di database. Password akun menggunakan
            Supabase Auth dan bisa diperbarui langsung dari dashboard.
          </p>
        </div>
        <div className="rounded-full bg-slate-100 p-3 text-slate-700">
          <ShieldCheck className="size-5" />
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <div className="rounded-[1.5rem] bg-slate-50 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Role
          </div>
          <div className="mt-3 text-lg font-semibold text-slate-950">{formatRole(appUser.role)}</div>
          <div className="mt-2 text-sm leading-6 text-slate-600">
            Role aktif untuk akun ini dibaca dari database aplikasi.
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-slate-50 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Email login
          </div>
          <div className="mt-3 break-all text-lg font-semibold text-slate-950">{appUser.email}</div>
          <div className="mt-2 text-sm leading-6 text-slate-600">
            Dipakai untuk masuk ke dashboard dan proses autentikasi.
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-slate-50 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Membership
          </div>
          <div className="mt-3 text-lg font-semibold capitalize text-slate-950">{formatMembership(appUser.membership)}</div>
          <div className="mt-2 text-sm leading-6 text-slate-600">
            Menentukan akses fitur publish dan layanan berbayar.
          </div>
        </div>
        <div className="rounded-[1.5rem] bg-slate-50 p-4">
          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-500">
            Status
          </div>
          <div className="mt-3 text-lg font-semibold capitalize text-slate-950">{formatStatus(appUser.status)}</div>
          <div className="mt-2 text-sm leading-6 text-slate-600">
            Status ini dipakai untuk kontrol publish website Anda.
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-6 rounded-[1.5rem] border border-slate-200 p-5">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-slate-100 p-2 text-slate-700">
            <KeyRound className="size-4" />
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-950">Ganti password</div>
            <div className="text-sm text-slate-600">
              Gunakan kombinasi huruf besar, huruf kecil, angka, dan simbol.
            </div>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Password baru</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[var(--portoku-steel)]"
              placeholder="Contoh pola Ba#4xxxx"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Konfirmasi password</span>
            <input
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none transition focus:border-[var(--portoku-steel)]"
              placeholder="Ulangi password baru"
            />
          </label>
        </div>

        {error ? <div className="mt-4 text-sm font-medium text-rose-700">{error}</div> : null}
        {message ? <div className="mt-4 text-sm font-medium text-emerald-700">{message}</div> : null}

        <div className="mt-5">
          <button
            type="submit"
            disabled={saving}
            className="portoku-btn-dark inline-flex items-center rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60"
          >
            {saving ? "Menyimpan..." : "Perbarui password"}
          </button>
        </div>
      </form>
    </section>
  );
}
