import Image from "next/image";
import Link from "next/link";

export function MarketingShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-white text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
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
              <p className="font-display text-lg font-semibold">LOTUS</p>
              <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                Portfolio Builder
              </p>
            </div>
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
            <Link href="/templates">Template</Link>
            <Link href="/pricing">Harga</Link>
            <Link href="/login">Masuk</Link>
            <Link
              href="/register"
              className="rounded-full bg-slate-950 px-4 py-2 font-semibold text-white"
            >
              Coba Sekarang
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
