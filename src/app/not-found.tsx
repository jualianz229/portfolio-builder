import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(32,39,52,0.08),_transparent_35%),linear-gradient(180deg,_#F3F3F1_0%,_#FFFFFF_100%)] px-6">
      <div className="max-w-xl rounded-[2rem] border border-slate-200 bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--portoku-steel)]">
          404
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold text-slate-950">
          Halaman atau portfolio tidak ditemukan
        </h1>
        <p className="mt-4 text-sm leading-7 text-slate-600">
          Bisa jadi username belum aktif, salah ketik, atau halaman yang Anda cari sudah
          dipindahkan.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link
            href="/"
            className="rounded-full bg-[var(--portoku-ink)] px-5 py-3 text-sm font-semibold text-white"
          >
            Kembali ke beranda
          </Link>
          <Link
            href="/templates"
            className="rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700"
          >
            Lihat template
          </Link>
        </div>
      </div>
    </main>
  );
}
