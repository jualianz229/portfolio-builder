import type { Metadata } from "next";
import { InformationPage } from "@/components/marketing/information-page";

export const metadata: Metadata = {
  title: "Tentang Akusara Project",
  description:
    "Pelajari cara Akusara Project membangun Portoku untuk membantu profesional dan bisnis tampil lebih rapi secara digital.",
};

export default function AboutPage() {
  return (
    <InformationPage
      eyebrow="Tentang Kami"
      title="Akusara Project membangun Portoku untuk membuat branding digital terasa lebih cepat, rapi, dan masuk akal."
      lead="Portoku lahir dari kebutuhan yang sangat nyata: banyak profesional, kreator, dan bisnis kecil tahu bahwa kesan pertama di internet penting, tetapi tidak punya waktu untuk merancang website dari nol. Akusara Project membangun platform ini agar proses menyiapkan website personal tidak lagi rumit, tidak lagi bergantung pada coding, dan tidak lagi memakan terlalu banyak energi operasional."
      sections={[
        {
          title: "Arah yang kami ambil",
          paragraphs: [
            "Akusara Project berangkat dari pendekatan yang praktis. Kami tidak mengejar builder yang terlalu kompleks, penuh panel, atau memaksa pengguna memahami istilah teknis yang tidak relevan dengan hasil akhir. Fokus kami justru pada bagaimana seseorang bisa memilih tampilan yang tepat, menulis narasi yang kuat, lalu segera tampil secara profesional di domain publik.",
            "Portoku dirancang untuk menjembatani kebutuhan branding dan kebutuhan implementasi. Di satu sisi, pengguna perlu terlihat meyakinkan di mata klien, recruiter, atau calon partner. Di sisi lain, mereka juga perlu alur yang ringan, cepat dimengerti, dan tidak membuat proses publish berubah jadi pekerjaan tambahan yang melelahkan.",
          ],
          points: [
            "Builder dibuat untuk personal branding, bukan editor generik yang terlalu luas.",
            "Tampilan disiapkan agar konten tetap terbaca, rapi, dan tampil kuat di perangkat mobile maupun desktop.",
            "Struktur produk dirancang agar pengguna bisa tumbuh dari subdomain sederhana ke custom domain yang lebih serius.",
          ],
        },
        {
          title: "Cara kami melihat kualitas produk",
          paragraphs: [
            "Bagi Akusara Project, kualitas tidak berhenti di tampilan yang menarik. Website yang baik harus konsisten, cepat dipahami, terasa meyakinkan, dan tetap ringan saat dibuka. Karena itu, Portoku dibangun di atas sistem komponen, alur dashboard yang jelas, serta pola halaman yang menjaga ritme visual dan keterbacaan dari section pertama sampai penutup.",
            "Kami sengaja menaruh perhatian besar pada detail seperti kontras teks, hierarki tipografi, struktur section, responsivitas, dan kestabilan layout. Keputusan-keputusan ini mungkin terlihat kecil, tetapi justru menentukan apakah sebuah website terasa profesional atau hanya sekadar jadi pajangan online.",
          ],
          points: [
            "Setiap halaman harus tetap nyaman dibaca di viewport 360px.",
            "Kontras, spacing, dan struktur section harus diprioritaskan sebelum dekorasi visual.",
            "Pengalaman edit, preview, dan publish harus terasa seperti satu alur yang utuh.",
          ],
        },
        {
          title: "Portoku hari ini dan arah berikutnya",
          paragraphs: [
            "Saat ini Portoku difokuskan untuk membantu pengguna membangun website personal yang siap tampil cepat, mulai dari profil profesional, ringkasan pengalaman, karya unggulan, hingga cara paling mudah untuk dihubungi. Semua itu dirancang supaya pengguna bisa bergerak dari draft menuju halaman live tanpa proses teknis yang bertele-tele.",
            "Ke depan, Akusara Project akan terus mengembangkan Portoku ke arah yang lebih matang: opsi custom domain yang makin praktis, preview lintas perangkat yang lebih presisi, katalog tampilan yang lebih variatif per niche, serta fondasi performa yang tetap ringan saat jumlah website aktif bertambah. Tujuan akhirnya tetap sama, yaitu menjadikan personal branding digital terasa lebih terstruktur dan lebih realistis untuk dikerjakan.",
          ],
        },
      ]}
      ctaTitle="Mulai siapkan website personal yang benar-benar siap tampil."
      ctaCopy="Jika kamu ingin profil, karya, dan identitas profesional tampil lebih rapi dalam waktu singkat, Portoku sudah menyiapkan alur yang langsung bisa kamu pakai."
      ctaHref="/register"
      ctaLabel="Mulai Branding"
    />
  );
}
