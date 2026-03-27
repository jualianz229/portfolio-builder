import type { Metadata } from "next";
import { InformationPage } from "@/components/marketing/information-page";

export const metadata: Metadata = {
  title: "Hubungi Tim Kami",
  description:
    "Informasi kontak dan alur komunikasi dengan tim Akusara Project untuk Portoku.",
};

export default function ContactPage() {
  return (
    <InformationPage
      eyebrow="Hubungi Tim Kami"
      title="Jika kamu butuh arahan, klarifikasi produk, atau bantuan implementasi, tim kami bisa dihubungi lewat jalur yang jelas."
      lead="Kami ingin komunikasi dengan pengguna terasa ringkas, relevan, dan mudah ditindaklanjuti. Karena itu, halaman ini menjelaskan jalur komunikasi yang tepat, jenis pertanyaan yang paling cepat kami proses, dan ekspektasi respon agar tidak ada kebingungan ketika kamu membutuhkan bantuan."
      sections={[
        {
          title: "Topik yang bisa dibahas",
          paragraphs: [
            "Tim Akusara Project dapat membantu jika kamu ingin memahami alur penggunaan Portoku, membutuhkan arahan tentang struktur website personal yang tepat, ingin menanyakan kesiapan custom domain, atau memerlukan kejelasan tentang status publish dan aktivasi website. Kami juga menerima pertanyaan terkait kerja sama penggunaan Portoku untuk studio kecil, consultant profile, atau kebutuhan presentasi bisnis yang lebih serius.",
            "Untuk pertanyaan yang sifatnya operasional, kami menyarankan agar pesanmu menyebutkan konteks secara spesifik. Semakin jelas informasi yang diberikan, semakin mudah tim kami memetakan masalah, memberi jawaban yang relevan, dan mengurangi bolak-balik pertanyaan yang tidak perlu.",
          ],
          points: [
            "Pertanyaan onboarding: penggunaan dashboard, pengisian konten, dan struktur halaman.",
            "Pertanyaan publish: status aktivasi, alur domain, dan kesiapan website live.",
            "Pertanyaan kerja sama: kebutuhan studio, agency kecil, atau use case tim.",
          ],
        },
        {
          title: "Cara menghubungi kami",
          paragraphs: [
            "Untuk komunikasi awal, kamu dapat menghubungi tim kami melalui email resmi di hello@akusaraproject.id. Jalur ini paling tepat untuk pertanyaan produk, proposal kerja sama, serta permintaan bantuan yang memerlukan penjelasan lebih rinci. Jika kamu ingin berbagi konteks proyek yang lebih panjang, email akan memudahkan kami membaca kebutuhanmu secara utuh dan menyiapkan balasan yang lebih akurat.",
            "Kami juga aktif melalui akun sosial resmi yang ditampilkan di bagian footer website ini. Kanal sosial lebih cocok untuk mengikuti pembaruan, melihat inspirasi, atau mengirim pertanyaan ringan yang tidak memerlukan lampiran panjang. Untuk kebutuhan tindak lanjut yang lebih formal, kami akan tetap mengarahkan percakapan ke email agar dokumentasinya jelas.",
          ],
          points: [
            "Email utama: hello@akusaraproject.id",
            "Jam kerja yang kami prioritaskan: Senin sampai Jumat, 09.00 sampai 18.00 WIB.",
            "Pesan dengan detail konteks biasanya lebih cepat diproses daripada pertanyaan yang terlalu umum.",
          ],
        },
        {
          title: "Ekspektasi respon dan kualitas bantuan",
          paragraphs: [
            "Kami tidak menjanjikan jawaban instan untuk semua hal, tetapi kami menjaga kualitas respon agar setiap balasan tetap berguna. Untuk pertanyaan umum, tim kami berusaha merespons secepat mungkin pada jam kerja. Untuk permintaan yang memerlukan peninjauan lebih detail, seperti persoalan domain, status aktivasi, atau konfigurasi teknis tertentu, waktu tanggap bisa lebih panjang karena kami perlu memeriksa konteks secara menyeluruh.",
            "Prinsip kami sederhana: lebih baik memberi jawaban yang tepat dan bisa ditindaklanjuti daripada jawaban cepat tetapi tidak menyelesaikan masalah. Karena itu, kami menghargai pesan yang ringkas, spesifik, dan langsung menjelaskan kebutuhan inti yang ingin dibantu.",
          ],
        },
      ]}
      ctaTitle="Sudah siap mulai, tetapi masih punya pertanyaan terakhir?"
      ctaCopy="Kamu bisa mulai menyiapkan website terlebih dahulu, lalu hubungi tim kami saat butuh bantuan untuk penyempurnaan konten, alur publish, atau custom domain."
      ctaHref="/register"
      ctaLabel="Buat Akun"
    />
  );
}
