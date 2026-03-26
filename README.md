# LOTUS Portfolio Builder

Production-ready SaaS starter untuk portfolio builder multi-tenant yang menargetkan pengguna Indonesia.

## Tech stack

- Next.js App Router
- Tailwind CSS
- Supabase Auth, Database, Storage
- Midtrans QRIS
- Vercel
- Cloudflare wildcard subdomain

## Jalankan lokal

1. Buat file `.env.local` dari `.env.example`
2. Isi variabel berikut:

```env
NEXT_PUBLIC_ALAMAT_APLIKASI=http://localhost:3000
NEXT_PUBLIC_DOMAIN_UTAMA=lotus.my.id
NEXT_PUBLIC_URL_SUPABASE_PUBLIK=
NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE=
KUNCI_SERVER_SUPABASE_RAHASIA=
KUNCI_SERVER_MIDTRANS=
URL_SNAP_MIDTRANS=https://app.sandbox.midtrans.com/snap/v1
```

3. Jalankan schema SQL di Supabase menggunakan file `supabase/schema.sql`
4. Siapkan bucket `portfolio-assets` dan aktifkan email/password auth di Supabase
5. Jalankan aplikasi:

```bash
npm run dev
```

## Seed akun demo

Setelah `.env.local` terisi dan schema Supabase sudah dijalankan:

```bash
npm run seed:users
```

Akun default:

- Superadmin: `superadmin@lotus.local`
- User: `user@lotus.local`

Password tidak lagi disimpan hardcoded di repo. Gunakan env seed atau baca output saat script seed dijalankan.

## Fitur utama

- Auth email/password dengan Supabase
- Dashboard protected route
- Template engine berbasis JSON
- Editor portfolio dengan autosave dan real-time preview
- Subdomain multi-tenant `username.lotus.my.id`
- Payment flow Midtrans + webhook
- Admin panel untuk monitoring user
- Admin panel dapat mengubah status user menjadi `draft`, `active`, atau `expired`
- Dynamic metadata untuk SEO

## Dokumen tambahan

- Arsitektur: `docs/architecture.md`
- Deployment: `docs/deployment.md`
