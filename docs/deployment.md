# Deployment Guide

Panduan ini menyiapkan LOTUS Portfolio Builder ke production dengan:

- Vercel untuk hosting Next.js
- Supabase untuk auth, database, dan storage
- Midtrans Snap untuk pembayaran
- `lotus.my.id` sebagai domain utama
- wildcard subdomain `*.lotus.my.id` untuk tenant portfolio

## 1. Push code ke GitHub

Repo sudah siap dipakai dari branch `main`.

## 2. Buat project Supabase

1. Buat project baru di Supabase.
2. Aktifkan `Email` provider di Authentication.
3. Jalankan SQL dari file `supabase/schema.sql`.
4. Pastikan bucket `portfolio-assets` tersedia dan public.

Data yang dibutuhkan dari Supabase:

- `NEXT_PUBLIC_URL_SUPABASE_PUBLIK`
- `NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE`
- `KUNCI_SERVER_SUPABASE_RAHASIA`

## 3. Deploy ke Vercel

1. Login ke Vercel dengan akun GitHub kamu.
2. Import repo `jualianz229/portfolio-builder`.
3. Framework akan terdeteksi sebagai Next.js.
4. Tambahkan Environment Variables berikut:

```env
NEXT_PUBLIC_ALAMAT_APLIKASI=https://lotus.my.id
NEXT_PUBLIC_DOMAIN_UTAMA=lotus.my.id
NEXT_PUBLIC_URL_SUPABASE_PUBLIK=...
NEXT_PUBLIC_KUNCI_PUBLIK_SUPABASE=...
KUNCI_SERVER_SUPABASE_RAHASIA=...
KUNCI_SERVER_MIDTRANS=...
URL_SNAP_MIDTRANS=https://app.sandbox.midtrans.com/snap/v1
KATA_SANDI_SEED_SUPERADMIN=
KATA_SANDI_SEED_PENGGUNA_UJI=
```

5. Jalankan deploy pertama.

## 4. Hubungkan domain di Vercel

Tambahkan dua domain berikut ke project:

- `lotus.my.id`
- `*.lotus.my.id`

Catatan penting:

- Untuk wildcard domain di Vercel, metode yang direkomendasikan adalah menggunakan nameserver Vercel agar wildcard SSL bisa dikelola otomatis.
- Jika kamu tetap ingin Cloudflare sebagai authoritative DNS utama, itu perlu perhatian ekstra pada wildcard DNS dan sertifikat.

## 5. Pilih strategi domain

Ada 2 jalur yang mungkin:

### Opsi A: Lebih mudah untuk wildcard

Gunakan nameserver Vercel untuk domain `lotus.my.id`.

Kelebihan:

- wildcard `*.lotus.my.id` paling mudah
- SSL wildcard dikelola Vercel
- setup multi-tenant paling lurus

Konsekuensi:

- DNS authoritative pindah ke Vercel
- Cloudflare tidak jadi proxy utama untuk domain ini

### Opsi B: Tetap pakai Cloudflare

Gunakan Cloudflare sebagai authoritative DNS untuk `lotus.my.id`, lalu arahkan record ke Vercel.

Kelebihan:

- tetap pakai Cloudflare DNS/proxy
- tetap bisa manage domain dari Cloudflare

Konsekuensi:

- wildcard SSL lebih sensitif
- perlu memastikan record wildcard dan certificate berjalan benar
- untuk setup wildcard di Vercel, pendekatan nameserver Vercel masih yang paling direkomendasikan oleh dokumentasi Vercel

## 6. Jika tetap pakai Cloudflare

Di Cloudflare DNS:

1. Tambahkan domain `lotus.my.id` ke Cloudflare.
2. Buat record sesuai instruksi Vercel untuk apex/root domain.
3. Buat wildcard record:

- Type: `CNAME`
- Name: `*`
- Target: target CNAME yang diberikan Vercel
- Proxy status: bisa `Proxied`, tetapi cek hasil SSL setelah propagasi

Pastikan tidak ada record spesifik yang bentrok dengan wildcard.

## 7. Konfigurasi Midtrans

Di Midtrans sandbox/dashboard:

1. Ambil `Server Key`.
2. Simpan ke Vercel env `KUNCI_SERVER_MIDTRANS`.
3. Set Notification / Webhook URL ke:

```txt
https://lotus.my.id/api/midtrans/webhook
```

Kalau masih testing di sandbox, tetap gunakan:

```txt
https://app.sandbox.midtrans.com/snap/v1
```

untuk `URL_SNAP_MIDTRANS`.

## 8. Seed akun demo

Setelah deploy dan env lengkap, dari lokal:

```bash
npm install
npm run seed:users
```

Atau jalankan di environment yang bisa mengakses Supabase production.

## 9. Checklist verifikasi production

Periksa semua ini:

- `https://lotus.my.id` bisa dibuka
- `https://lotus.my.id/templates` menampilkan gallery template
- register dan login berjalan
- dashboard tersimpan ke Supabase
- upload avatar masuk ke bucket storage
- `https://lotus.my.id/s/demo` bisa render
- `https://username.lotus.my.id` me-rewrite ke tenant page
- webhook Midtrans mengubah status user ke `active`

## 10. Troubleshooting cepat

### Error env Supabase belum dikonfigurasi

Isi env di Vercel dan lokal, lalu redeploy / restart dev server.

### Wildcard subdomain tidak resolve

Periksa:

- domain wildcard sudah ditambahkan di Vercel
- wildcard DNS record `*` sudah ada
- tidak ada record spesifik yang menimpa wildcard
- SSL untuk wildcard berhasil terbit

### Webhook Midtrans gagal

Periksa:

- URL webhook benar
- environment pakai `KUNCI_SERVER_MIDTRANS` yang sesuai
- body webhook masuk tanpa diubah proxy

## Referensi resmi

- Vercel add custom domain: https://vercel.com/docs/domains/working-with-domains/add-a-domain
- Vercel wildcard / multi-tenant domain config: https://vercel.com/platforms/docs/multi-tenant-platforms/configuring-domains
- Vercel wildcard nameserver guidance: https://vercel.com/kb/guide/why-use-domain-nameservers-method-wildcard-domains
- Cloudflare wildcard DNS: https://developers.cloudflare.com/dns/manage-dns-records/reference/wildcard-dns-records/
- Midtrans webhooks: https://docs.midtrans.com/docs/https-notification-webhooks
