import type { Metadata } from "next";
import { InformationPage } from "@/components/marketing/information-page";

export const metadata: Metadata = {
  title: "Ketentuan Layanan",
  description:
    "Ringkasan ketentuan penggunaan Portoku oleh Akusara Project untuk dashboard, publish website, dan domain.",
};

export default function TermsPage() {
  return (
    <InformationPage
      eyebrow="Ketentuan Layanan"
      title="Ketentuan ini dirancang agar penggunaan Portoku tetap tertib, jelas, dan dapat dijalankan secara sehat oleh semua pihak."
      lead="Dengan membuat akun atau menggunakan layanan Portoku, pengguna dianggap memahami bahwa platform ini disediakan untuk membantu proses pembuatan dan publikasi website personal atau profile branding secara sah, wajar, dan sesuai tujuan produk."
      sections={[
        {
          title: "Penggunaan layanan",
          paragraphs: [
            "Portoku disediakan untuk kebutuhan branding profesional, portfolio personal, presentasi jasa, dan bentuk profil digital lain yang relevan dengan fungsi layanan. Pengguna bertanggung jawab untuk memastikan bahwa konten, tautan, gambar, dan informasi yang dimasukkan ke website tidak melanggar hukum, tidak menipu, tidak menyamar sebagai pihak lain, dan tidak merugikan pihak ketiga.",
            "Kami berhak mengambil tindakan yang proporsional apabila layanan digunakan untuk tujuan yang bertentangan dengan fungsi produk, termasuk namun tidak terbatas pada penyebaran spam, penyalahgunaan identitas, publikasi materi yang melanggar hukum, atau pola penggunaan yang mengganggu kestabilan sistem.",
          ],
          points: [
            "Gunakan layanan untuk profil, portfolio, branding, atau kebutuhan presentasi profesional yang sah.",
            "Jangan unggah materi yang melanggar hak pihak lain atau bertujuan menyesatkan pengunjung.",
            "Jangan menggunakan platform untuk aktivitas yang merusak, mengganggu, atau mengeksploitasi sistem.",
          ],
        },
        {
          title: "Akun, publish, dan domain",
          paragraphs: [
            "Pengguna bertanggung jawab menjaga keamanan akun masing-masing, termasuk email, password, dan akses ke dashboard. Setiap aktivitas yang terjadi dari akun pengguna menjadi tanggung jawab pemilik akun, kecuali dapat dibuktikan adanya gangguan di sisi sistem yang berada di luar kendali pengguna.",
            "Untuk fitur publish, subdomain, maupun custom domain, aktivasi layanan dapat bergantung pada status pembayaran, konfigurasi teknis, serta kepatuhan terhadap alur yang disediakan. Khusus custom domain, pengguna bertanggung jawab mengikuti instruksi DNS yang relevan dan memastikan bahwa domain yang digunakan memang berada dalam kendali mereka secara sah.",
          ],
        },
        {
          title: "Batas tanggung jawab dan perubahan layanan",
          paragraphs: [
            "Akusara Project berupaya menjaga agar Portoku tersedia, stabil, dan dapat digunakan sebagaimana mestinya. Namun, layanan dapat mengalami pembaruan, penyesuaian, perawatan, atau perubahan yang dibutuhkan untuk keamanan dan pengembangan produk. Kami dapat menambah, mengurangi, atau menyempurnakan fitur selama perubahan tersebut dilakukan untuk menjaga kualitas layanan secara keseluruhan.",
            "Kami tidak bertanggung jawab atas kerugian yang timbul dari kesalahan isi konten pengguna, keputusan bisnis yang diambil berdasarkan website pengguna sendiri, atau gangguan pihak ketiga di luar kontrol wajar kami. Dalam konteks apa pun, layanan Portoku harus dipahami sebagai alat bantu digital yang mempermudah presentasi dan branding, bukan jaminan hasil bisnis tertentu.",
          ],
          points: [
            "Kami dapat memperbarui fitur, alur, dan ketentuan selama masih relevan dengan operasional layanan.",
            "Pengguna tetap bertanggung jawab atas isi website, legalitas materi, dan akurasi informasi yang dipublikasikan.",
            "Versi ketentuan yang tampil di halaman ini menjadi acuan terbaru penggunaan layanan.",
          ],
        },
      ]}
      ctaTitle="Gunakan Portoku untuk tampil profesional dengan alur yang tertib sejak awal."
      ctaCopy="Jika struktur dan cara kerja layanan ini sesuai dengan kebutuhanmu, kamu bisa langsung mulai membangun website personal dan menyiapkannya untuk publish."
      ctaHref="/register"
      ctaLabel="Mulai Buat Website"
    />
  );
}
