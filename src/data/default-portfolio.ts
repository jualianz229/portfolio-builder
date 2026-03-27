import { PortfolioRecord } from "@/types/domain";

export const DEFAULT_PORTFOLIO_DATA: PortfolioRecord = {
  profile: {
    fullName: "Nama Lengkap Anda",
    profession: "Profesi Anda",
    bio: "Tulis ringkasan singkat tentang pengalaman, keahlian, dan nilai yang ingin Anda tampilkan di portfolio.",
    photoUrl: "",
  },
  experiences: [
    {
      id: "exp-1",
      company: "Perusahaan XYZ",
      position: "Senior Product Designer",
      duration: "2022 - Sekarang",
      description: "Memimpin inisiatif desain untuk produk digital yang digunakan ribuan pengguna.",
    },
  ],
  projects: [
    {
      id: "project-1",
      name: "Portoku Showcase",
      description: "Contoh project untuk menunjukkan kemampuan merancang pengalaman digital end-to-end.",
      techStack: ["Next.js", "Tailwind CSS", "Supabase"],
      link: "https://example.com",
      imageUrl: "",
    },
  ],
  skills: [
    { id: "skill-1", name: "Product Design" },
    { id: "skill-2", name: "Frontend Development" },
    { id: "skill-3", name: "UX Research" },
  ],
  contact: {
    email: "halo@example.com",
    whatsapp: "https://wa.me/6281234567890",
    linkedin: "https://linkedin.com/in/username",
    github: "https://github.com/username",
    instagram: "https://instagram.com/username",
  },
};
