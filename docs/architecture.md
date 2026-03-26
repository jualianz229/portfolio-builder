# LOTUS Portfolio Builder

## Route map

- `/` marketing landing
- `/login`, `/register` auth pages
- `/templates`, `/pricing` public marketing routes
- `/dashboard` authenticated overview
- `/dashboard/editor` autosave editor + live preview
- `/dashboard/publish` Midtrans checkout entry
- `/admin` admin monitoring
- `/s/[username]` public portfolio renderer

## Multi-tenant

- `middleware.ts` membaca header `Host`
- Request ke `*.lotus.my.id` direwrite ke `/s/[username]`
- Saat lokal, public URL menggunakan fallback path `/s/[username]`
- Middleware juga menangani proteksi route dashboard dan redirect auth sederhana

## Deployment notes

- Vercel deploy untuk Next.js app dan API routes
- Cloudflare wildcard DNS/proxy diarahkan ke project Vercel
- Midtrans webhook diarahkan ke `/api/midtrans/webhook`
- Gunakan `.env.example` sebagai template env produksi dan lokal

## Data model

- `users`: data SaaS utama, role, status, username, template
- `profiles`: profil dan kontak
- `projects`, `experiences`, `skills`: konten portfolio terstruktur
- `payments`: tracking pembayaran Midtrans
