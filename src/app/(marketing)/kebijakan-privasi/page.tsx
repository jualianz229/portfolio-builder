import type { Metadata } from "next";
import { InformationPage } from "@/components/marketing/information-page";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Penjelasan mengenai data yang dikumpulkan, cara penggunaan, dan perlindungan informasi pengguna Portoku.",
};

export default function PrivacyPage() {
  return (
    <InformationPage
      eyebrow="Kebijakan Privasi"
      title="Kami memperlakukan data pengguna sebagai bagian penting dari kepercayaan, bukan sekadar kebutuhan teknis aplikasi."
      lead="Kebijakan Privasi ini menjelaskan jenis informasi yang digunakan Portoku, alasan data tersebut dibutuhkan, serta bagaimana Akusara Project menjaga agar penggunaan data tetap relevan, proporsional, dan tidak melewati tujuan utama layanan."
      sections={[
        {
          title: "Data yang kami gunakan",
          paragraphs: [
            "Portoku menggunakan data yang memang diperlukan untuk menjalankan layanan website builder dan proses publish. Informasi ini dapat meliputi identitas akun seperti nama, email, username, detail konten website yang kamu masukkan ke dashboard, serta data pendukung teknis yang membantu aplikasi berjalan dengan benar. Kami juga dapat menyimpan metadata operasional yang relevan untuk tujuan keamanan, autentikasi, dan pemeliharaan sistem.",
            "Kami tidak mengumpulkan data secara berlebihan. Fokus kami adalah pada informasi yang benar-benar mendukung pengalaman penggunaan, publikasi website, dan pengelolaan akun. Jika suatu data tidak dibutuhkan untuk menjalankan produk, kami tidak punya alasan untuk memintanya.",
          ],
          points: [
            "Data akun untuk autentikasi dan pengelolaan akses.",
            "Data konten website agar halaman publik dapat dirender sesuai input pengguna.",
            "Data teknis terbatas untuk keamanan, stabilitas, dan pemantauan performa layanan.",
          ],
        },
        {
          title: "Cara data digunakan",
          paragraphs: [
            "Data digunakan untuk beberapa tujuan utama: membuat akun dapat diakses secara aman, menyimpan perubahan konten dari dashboard, menayangkan website pengguna ke alamat publik yang sesuai, serta mendukung fitur seperti status publish, domain, dan pengelolaan akses admin ketika dibutuhkan. Setiap penggunaan diarahkan pada fungsi inti produk dan bukan untuk eksploitasi di luar kebutuhan layanan.",
            "Selain itu, kami dapat menganalisis data penggunaan secara agregat untuk melihat stabilitas produk, mendeteksi masalah teknis, dan menentukan area yang perlu ditingkatkan. Analisis ini ditujukan untuk pengembangan produk, bukan untuk membentuk profil pemasaran yang berlebihan terhadap pengguna.",
          ],
        },
        {
          title: "Penyimpanan, keamanan, dan pembaruan",
          paragraphs: [
            "Akusara Project berupaya menjaga data melalui layanan infrastruktur yang relevan, konfigurasi akses yang sesuai, dan pembatasan penggunaan kredensial sensitif. Meski tidak ada sistem internet yang bisa dijanjikan seratus persen bebas risiko, kami menempatkan keamanan sebagai praktik operasional yang harus terus dipelihara, bukan sekadar checklist sekali jalan.",
            "Kebijakan ini dapat diperbarui ketika ada perubahan layanan, fitur, atau kebutuhan kepatuhan yang wajar. Jika ada pembaruan penting, versi yang tampil di halaman ini menjadi acuan terbaru. Dengan tetap menggunakan layanan Portoku, pengguna dianggap memahami bahwa informasi operasional yang relevan dapat disesuaikan selama tujuannya tetap untuk menjalankan produk secara aman dan masuk akal.",
          ],
          points: [
            "Kami tidak menjual data pengguna ke pihak lain untuk tujuan komersial yang tidak relevan dengan layanan.",
            "Akses data dibatasi pada konteks operasional yang memang diperlukan.",
            "Pengguna tetap bertanggung jawab atas akurasi konten yang mereka masukkan ke dalam website masing-masing.",
          ],
        },
      ]}
      ctaTitle="Gunakan Portoku dengan alur yang jelas dan data yang dipakai seperlunya."
      ctaCopy="Jika kamu mencari builder yang fokus pada hasil, bukan pada pengumpulan data yang berlebihan, Portoku dibangun dengan pendekatan yang lebih proporsional."
      ctaHref="/register"
      ctaLabel="Mulai Sekarang"
    />
  );
}
