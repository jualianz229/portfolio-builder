# Portoku Agent Guide

File ini adalah panduan utama untuk agent yang bekerja di repo ini.
Jika ada file panduan lain, jadikan file ini sebagai sumber aturan kerja utama.

## Produk
- Nama produk: `Portoku`
- Agency: `Akusara Project`
- Fokus: website builder untuk personal branding dan portfolio profesional

## Palet Warna Resmi
- `--portoku-ink`: `#151B22`
- `--portoku-paper`: `#F3F3F1`
- `--portoku-steel`: `#202734`

Gunakan tiga warna ini sebagai basis shell, surface, tipografi, dan sistem kontras utama.
Untuk halaman marketing, preview, dan showcase template, agent boleh memakai aksen gradien berani yang diambil dari data template agar nuansa creative agency terasa lebih hidup. Jangan menambah aksen secara acak; aksen harus konsisten dengan preview template atau theme yang sudah ada.

## Prioritas Kerja
1. Jaga UI tetap rapi, modern, ringan, dan responsif.
2. Hindari layout patah, card bertabrakan, spacing tidak konsisten, dan overflow.
3. Utamakan pengalaman mobile `360px`, tablet, lalu desktop.
4. Gunakan tone visual Portoku yang dominan putih, editorial, dan tegas.
5. Jangan push ke GitHub kecuali user meminta secara eksplisit.

## Aturan Implementasi
- Gunakan Next.js App Router, Tailwind CSS, dan pola komponen yang sudah ada.
- Ikuti dokumen lokal Next.js di `node_modules/next/dist/docs/` sebelum ubah API sensitif.
- Gunakan copy UI bahasa Indonesia yang singkat, jelas, dan mendorong konversi.
- Pilih animasi halus yang murah dirender.
- Untuk animasi, prioritaskan transform, opacity, blur ringan, dan parallax yang murah dirender. Hindari animasi layout yang berat.
- Jaga rasio thumbnail dan tinggi card konsisten.
- Untuk gallery template atau preview visual yang berat, gunakan lazy render atau lazy media loading agar halaman tetap ringan.
- Jangan menambah dependensi baru tanpa alasan kuat.
- Jangan expose secret, env, password, atau kredensial ke file yang bisa ter-commit.
- Gunakan font yang terasa agency/creative namun tetap gratis lisensi dan ringan dimuat.
- Hindari warna aksen di luar palet resmi kecuali benar-benar dibutuhkan untuk status/error.
- Pada surface gelap, semua teks, badge, tombol, dan metadata wajib dicek kontrasnya. Jangan gunakan opacity terlalu tipis sampai label, harga, CTA, atau link sulit dibaca.

## Aturan Editing
- Lakukan perubahan sekecil mungkin yang menyelesaikan masalah dengan jelas.
- Hindari refactor besar jika user hanya meminta polish terarah.
- Pertahankan struktur file yang ada kecuali memang perlu.
- Jika membuat utilitas baru, buat ringkas dan reusable.
- Jika menyentuh auth, cookies, middleware, atau Supabase server helper, cek perilaku runtime secara khusus.

## Checklist Verifikasi
- Perubahan biasa:
  - `npm run lint`
  - `npm run build`
- Perubahan auth / cookies / middleware / dashboard:
  - `npm run lint`
  - `npm run build`
  - smoke test login
  - smoke test dashboard
  - smoke test logout
  - cek apakah ada runtime overlay / console error
- Perubahan UI marketing:
  - cek tampilan `360px`
  - cek tablet
  - cek desktop lebar
- Jangan tulis `sudah aman` jika checklist relevan belum dijalankan.

## Gaya Respons
- Hemat token.
- To the point.
- Fokus pada hasil, verifikasi, dan langkah penting berikutnya.
- Jika ada limit verifikasi, jelaskan singkat dan jujur.

## Catatan Tambahan
- `AGENTS.md` hanya untuk catatan teknis framework/tooling.
- `CLAUDE.md` hanya untuk kompatibilitas atau pointer.

## Larangan
- Jangan push tanpa izin user.
- Jangan commit file env atau kredensial.
- Jangan menambah efek visual berat yang mengganggu performa.
- Jangan mengandalkan lint/build saja untuk perubahan auth, cookies, atau runtime kritis.
