import Image from "next/image";
import Link from "next/link";

export function MarketingShell({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-screen bg-[var(--portoku-white)] text-[var(--portoku-ink)]">
      <header className="sticky top-0 z-40 border-b border-[color:rgba(21,27,34,0.08)] bg-[color:rgba(243,243,241,0.92)] shadow-[0_10px_30px_rgba(21,27,34,0.05)] backdrop-blur-xl">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex size-12 items-center justify-center overflow-hidden rounded-2xl border border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-paper)]">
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
              <p className="font-display text-lg font-semibold">Portoku</p>
              <p className="text-xs uppercase tracking-[0.25em] text-[color:rgba(21,27,34,0.56)]">
                Akusara Project
              </p>
            </div>
          </Link>

          <nav className="hidden items-center gap-3 text-sm text-[color:rgba(21,27,34,0.72)] md:flex">
            <Link
              href="/login"
              className="rounded-full px-4 py-2 transition hover:bg-[var(--portoku-mist)] hover:text-[var(--portoku-ink)]"
            >
              Masuk
            </Link>
            <Link
              href="/register"
              className="portoku-btn-dark rounded-full px-5 py-2.5 font-semibold shadow-[0_12px_24px_rgba(21,27,34,0.16)] transition"
            >
              Daftar Sekarang
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="border-t border-[color:rgba(21,27,34,0.08)] bg-[var(--portoku-ink)] text-[var(--portoku-paper)]">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-12 lg:grid-cols-[1.3fr_0.8fr_0.8fr] lg:px-8">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex size-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[var(--portoku-paper)]">
                <Image
                  src="/logo.webp"
                  alt="Akusara Project logo"
                  width={48}
                  height={48}
                  className="size-full object-cover"
                />
              </div>
              <div>
                <p className="font-display text-xl font-semibold">Portoku</p>
                <p className="text-[11px] uppercase tracking-[0.24em] text-[color:rgba(243,243,241,0.78)]">
                  Akusara Project
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[color:rgba(243,243,241,0.78)]">
              Portoku membantu profesional, kreator, dan pemilik bisnis membangun branding
              digital yang lebih rapi, meyakinkan, dan siap tampil dalam hitungan menit.
            </p>

            <div className="mt-6 flex items-center gap-3 text-[color:rgba(243,243,241,0.84)]">
              {[
                {
                  href: "https://www.tiktok.com/",
                  label: "TikTok",
                  src: "/icons/social/tiktok.svg",
                  invert: true,
                },
                {
                  href: "https://www.instagram.com/",
                  label: "Instagram",
                  src: "/icons/social/instagram.svg",
                  invert: true,
                },
                {
                  href: "https://www.linkedin.com/",
                  label: "LinkedIn",
                  src: "/icons/social/linkedin.svg",
                  invert: false,
                },
              ].map(({ href, label, src, invert }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition hover:border-[color:rgba(243,243,241,0.3)] hover:bg-white/10 hover:text-white"
                >
                  <Image
                    src={src}
                    alt={label}
                    width={18}
                    height={18}
                    className={invert ? "size-[18px] brightness-0 invert" : "size-[18px]"}
                  />
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-lg font-semibold text-white">Navigasi</p>
            <div className="mt-5 space-y-2.5 text-sm leading-7 text-[color:rgba(243,243,241,0.8)]">
              <Link href="/" className="block transition hover:text-white">
                Beranda
              </Link>
              <Link href="/templates" className="block transition hover:text-white">
                Inspirasi Website
              </Link>
              <Link href="/register" className="block transition hover:text-white">
                Mulai Branding
              </Link>
              <Link href="/login" className="block transition hover:text-white">
                Masuk Dashboard
              </Link>
            </div>
          </div>

          <div>
            <p className="text-lg font-semibold text-white">Informasi</p>
            <div className="mt-5 space-y-2.5 text-sm leading-7 text-[color:rgba(243,243,241,0.8)]">
              <Link href="/tentang" className="block transition hover:text-white">
                Tentang Akusara Project
              </Link>
              <Link href="/kontak" className="block transition hover:text-white">
                Hubungi Tim Kami
              </Link>
              <Link href="/kebijakan-privasi" className="block transition hover:text-white">
                Kebijakan Privasi
              </Link>
              <Link href="/ketentuan-layanan" className="block transition hover:text-white">
                Ketentuan Layanan
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/8">
          <div className="mx-auto flex w-full max-w-7xl items-center justify-center px-6 py-5 text-center text-xs tracking-[0.04em] text-[color:rgba(243,243,241,0.66)] lg:px-8">
            {"Copyright 2026 Portoku by Akusara Project. Semua Hak Cipta Dilindungi."}
          </div>
        </div>
      </footer>
    </div>
  );
}
