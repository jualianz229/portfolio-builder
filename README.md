# LOTUS Portfolio Builder

LOTUS Portfolio Builder adalah website SaaS untuk membuat portfolio online tanpa coding.

Pengguna bisa:
- memilih template portfolio
- mengedit isi website dari dashboard
- melihat preview secara real-time
- publish ke subdomain seperti `username.lotus.my.id`
- memakai alur pembayaran publish

Website ini ditujukan untuk:
- developer
- designer
- freelancer
- agency
- consultant
- personal brand

## Apa yang ada di project ini

Ini adalah aplikasi web multi-tenant berbasis Next.js yang menggabungkan:
- halaman marketing
- katalog template portfolio
- sistem auth
- dashboard editor
- preview website full-page
- publish flow
- admin panel

## Fitur utama

- Auth email/password dengan Supabase
- Protected dashboard route
- Template engine berbasis JSON section
- Banyak template portfolio dengan kategori berbeda
- Preview template full-page
- Dummy preview dengan persona, project, dan foto manusia asli
- Editor portfolio tanpa coding
- Autosave editor
- Real-time preview
- Multi-tenant subdomain `username.lotus.my.id`
- Status user: `draft`, `active`, `expired`
- Publish flow siap dihubungkan ke Midtrans
- Admin panel untuk melihat dan mengatur user
- Dynamic metadata untuk SEO
- Homepage marketing dengan parallax section
- Katalog template dengan kategori dan pagination
- Responsive untuk mobile, tablet, dan desktop

## Tech stack

- Next.js App Router
- Tailwind CSS
- Supabase Auth
- Supabase Database
- Supabase Storage
- Midtrans
- Vercel
- Cloudflare wildcard subdomain

## Struktur produk singkat

- Halaman utama marketing untuk menjelaskan produk
- Halaman template untuk memilih desain
- Register/login untuk masuk ke dashboard
- Dashboard editor untuk mengubah konten website
- Preview site untuk melihat hasil template
- Public site untuk website user di subdomain
- Admin panel untuk monitoring user

## Jalankan lokal

1. Buat file `.env.local`
2. Isi minimal env berikut:

```env
NEXT_PUBLIC_ALAMAT_APLIKASI=http://localhost:3000
NEXT_PUBLIC_DOMAIN_UTAMA=lotus.my.id
NEXT_PUBLIC_URL_SUPABASE_PUBLIK=
NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE=
KUNCI_SERVER_SUPABASE_RAHASIA=
KUNCI_SERVER_MIDTRANS=dummy-midtrans-key
URL_SNAP_MIDTRANS=https://app.sandbox.midtrans.com/snap/v1
```

3. Jalankan schema SQL dari file `supabase/schema.sql`
4. Aktifkan Email/Password Auth di Supabase
5. Pastikan bucket `portfolio-assets` tersedia
6. Jalankan:

```bash
npm install
npm run dev
```

7. Buka:

- `http://localhost:3000`
- `http://localhost:3000/templates`
- `http://localhost:3000/register`

## Akun demo

Jika ingin membuat akun demo lewat seed:

```bash
npm run seed:users
```

Contoh akun:
- `superadmin@lotus.local`
- `user@lotus.local`

Password tidak disimpan hardcoded di repo.

## URL penting

- Homepage: `/`
- Templates: `/templates`
- Login: `/login`
- Register: `/register`
- Dashboard: `/dashboard`
- Editor: `/dashboard/editor`
- Publish: `/dashboard/publish`
- Admin: `/admin`
- Preview template: `/preview/[templateId]`
- Preview website: `/preview-site/[siteName]?template=...`
- Public portfolio lokal: `/s/[username]`

## Catatan custom domain

Custom domain bisa didukung.

Alur idealnya:
- user memilih paket yang mendukung custom domain
- user memasukkan domain di dashboard
- sistem menampilkan instruksi DNS
- domain diverifikasi
- website tayang di domain milik user

## Dokumen tambahan

- Arsitektur: `docs/architecture.md`
- Deployment: `docs/deployment.md`
