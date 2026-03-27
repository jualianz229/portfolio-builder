import { getLocalPortrait, getLocalProjectAsset } from "@/lib/templates/assets";
import { PortfolioBundle, TemplateCategory, TemplateDefinition } from "@/types/domain";

type Persona = {
  name: string;
  profession: string;
  bio: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  github: string;
  instagram: string;
  photoUrl: string;
  experiences: Array<{
    company: string;
    position: string;
    duration: string;
    description: string;
  }>;
  projects: Array<{
    name: string;
    description: string;
    techStack: string[];
    link: string;
    imageUrl: string;
  }>;
  skills: string[];
};

const PERSONAS: Record<TemplateCategory, Persona> = {
  developer: {
    name: "Raka Pratama",
    profession: "Senior Frontend Engineer",
    bio: "Membangun dashboard, design system, dan pengalaman web yang cepat dipakai tim produk dan pelanggan.",
    email: "raka@lotus.my.id",
    whatsapp: "https://wa.me/6281234567801",
    linkedin: "https://linkedin.com/in/rakapratama",
    github: "https://github.com/rakapratama",
    instagram: "https://instagram.com/rakapratama",
    photoUrl: "/assets/portraits/developer-1.svg",
    experiences: [
      {
        company: "Nusa Tech",
        position: "Lead Frontend Engineer",
        duration: "2023 - Sekarang",
        description: "Memimpin arsitektur frontend untuk dashboard analytics dan portal customer self-service.",
      },
      {
        company: "Sagara Labs",
        position: "Frontend Engineer",
        duration: "2020 - 2023",
        description: "Membangun aplikasi internal, auth flow, dan sistem komponen reusable untuk product squad.",
      },
    ],
    projects: [
      {
        name: "Opsboard",
        description: "Dashboard operasional untuk memantau SLA, ticket, dan performa tim support secara real-time.",
        techStack: ["Next.js", "TypeScript", "Supabase"],
        link: "https://example.com/opsboard",
        imageUrl: "/assets/projects/developer-1.svg",
      },
      {
        name: "Commerce Admin",
        description: "Panel admin modular untuk katalog, fulfillment, dan laporan bisnis harian.",
        techStack: ["React", "Tailwind CSS", "PostgreSQL"],
        link: "https://example.com/commerce-admin",
        imageUrl: "/assets/projects/developer-2.svg",
      },
    ],
    skills: ["Next.js", "TypeScript", "Design Systems", "React", "Supabase"],
  },
  designer: {
    name: "Nadia Putri",
    profession: "Product Designer",
    bio: "Merancang antarmuka yang hangat, jelas, dan selaras dengan tujuan bisnis untuk produk digital modern.",
    email: "nadia@lotus.my.id",
    whatsapp: "https://wa.me/6281234567802",
    linkedin: "https://linkedin.com/in/nadiaputri",
    github: "https://github.com/nadiaputri",
    instagram: "https://instagram.com/nadiaputri",
    photoUrl: "/assets/portraits/designer-1.svg",
    experiences: [
      {
        company: "Arunika Studio",
        position: "Senior Product Designer",
        duration: "2022 - Sekarang",
        description: "Memimpin riset, UI design, dan validasi pengalaman pengguna untuk produk B2B dan consumer.",
      },
      {
        company: "Canvas Works",
        position: "UI/UX Designer",
        duration: "2019 - 2022",
        description: "Mengubah alur yang kompleks menjadi antarmuka yang mudah dipahami dan konsisten.",
      },
    ],
    projects: [
      {
        name: "Clinic Care",
        description: "Redesign aplikasi klinik dengan fokus pada onboarding pasien dan efisiensi staf front desk.",
        techStack: ["Figma", "Design Audit", "Prototype"],
        link: "https://example.com/clinic-care",
        imageUrl: "/assets/projects/designer-1.svg",
      },
      {
        name: "Fintrack Mobile",
        description: "Sistem visual untuk aplikasi finance yang mengutamakan trust, clarity, dan progress cues.",
        techStack: ["Mobile UI", "Design System", "Research"],
        link: "https://example.com/fintrack-mobile",
        imageUrl: "/assets/projects/designer-2.svg",
      },
    ],
    skills: ["Figma", "UX Research", "Product Thinking", "Design Systems", "Prototyping"],
  },
  freelancer: {
    name: "Bima Saputra",
    profession: "Freelance Web Designer",
    bio: "Membantu UMKM, personal brand, dan startup awal punya website yang terlihat profesional dan siap convert.",
    email: "bima@lotus.my.id",
    whatsapp: "https://wa.me/6281234567803",
    linkedin: "https://linkedin.com/in/bimasaputra",
    github: "https://github.com/bimasaputra",
    instagram: "https://instagram.com/bimasaputra",
    photoUrl: "/assets/portraits/freelancer-1.svg",
    experiences: [
      {
        company: "Independent",
        position: "Freelance Designer & Developer",
        duration: "2021 - Sekarang",
        description: "Mengerjakan website marketing, portfolio, dan landing page dengan turnaround cepat.",
      },
      {
        company: "Pixel Camp",
        position: "Junior Web Designer",
        duration: "2018 - 2021",
        description: "Belajar membangun website client-service dengan pendekatan cepat dan komunikatif.",
      },
    ],
    projects: [
      {
        name: "Coach Landing",
        description: "Landing page untuk business coach dengan CTA booking dan social proof yang kuat.",
        techStack: ["Webflow", "Copy Layout", "Analytics"],
        link: "https://example.com/coach-landing",
        imageUrl: "/assets/projects/freelancer-1.svg",
      },
      {
        name: "Cafe Profile",
        description: "Website profile cafe lokal untuk menu, reservasi, dan kampanye seasonal.",
        techStack: ["Next.js", "SEO", "Responsive Design"],
        link: "https://example.com/cafe-profile",
        imageUrl: "/assets/projects/freelancer-2.svg",
      },
    ],
    skills: ["Landing Pages", "Responsive Web", "SEO Basics", "Client Communication", "Brand Web"],
  },
  agency: {
    name: "Kirana Studio",
    profession: "Creative Digital Agency",
    bio: "Studio kecil yang fokus pada brand website, campaign landing page, dan visual web untuk bisnis modern.",
    email: "hello@kiranastudio.id",
    whatsapp: "https://wa.me/6281234567804",
    linkedin: "https://linkedin.com/company/kirana-studio",
    github: "https://github.com/kirana-studio",
    instagram: "https://instagram.com/kiranastudio",
    photoUrl: "/assets/portraits/agency-1.svg",
    experiences: [
      {
        company: "Kirana Studio",
        position: "Brand & Web Partner",
        duration: "2020 - Sekarang",
        description: "Melayani startup, F&B, dan service business untuk strategi visual serta eksekusi website.",
      },
      {
        company: "North House",
        position: "Creative Team",
        duration: "2017 - 2020",
        description: "Menangani identitas visual, web campaign, dan material digital lintas klien.",
      },
    ],
    projects: [
      {
        name: "Skincare Launch",
        description: "Microsite campaign untuk product launch dengan visual storytelling yang kuat.",
        techStack: ["Campaign", "Art Direction", "Web Experience"],
        link: "https://example.com/skincare-launch",
        imageUrl: "/assets/projects/agency-1.svg",
      },
      {
        name: "Property Showcase",
        description: "Website showcase untuk brand properti premium dengan fokus visual dan lead generation.",
        techStack: ["Framer", "CMS", "Lead Funnel"],
        link: "https://example.com/property-showcase",
        imageUrl: "/assets/projects/agency-2.svg",
      },
    ],
    skills: ["Creative Direction", "Web Campaign", "Brand Systems", "Motion Concepts", "Client Strategy"],
  },
  executive: {
    name: "Andre Wijaya",
    profession: "Operations & Growth Executive",
    bio: "Operator lintas fungsi yang membantu bisnis bertumbuh lewat eksekusi, struktur, dan pengambilan keputusan berbasis data.",
    email: "andre@lotus.my.id",
    whatsapp: "https://wa.me/6281234567805",
    linkedin: "https://linkedin.com/in/andrewijaya",
    github: "https://github.com/andrewijaya",
    instagram: "https://instagram.com/andrewijaya",
    photoUrl: "/assets/portraits/executive-1.svg",
    experiences: [
      {
        company: "Sembada Group",
        position: "Chief Operating Officer",
        duration: "2022 - Sekarang",
        description: "Mengelola pertumbuhan unit bisnis, KPI tim, dan proses operasional lintas fungsi.",
      },
      {
        company: "Scale Venture",
        position: "Growth Lead",
        duration: "2018 - 2022",
        description: "Memimpin eksperimen growth, monetisasi, dan pengembangan proses pelaporan bisnis.",
      },
    ],
    projects: [
      {
        name: "Sales Ops Revamp",
        description: "Restrukturisasi pipeline penjualan dan dashboard performa mingguan untuk tim regional.",
        techStack: ["Strategy", "BI", "Process Design"],
        link: "https://example.com/sales-ops",
        imageUrl: "/assets/projects/executive-1.svg",
      },
      {
        name: "Board Report System",
        description: "Kerangka reporting bulanan untuk board dan stakeholder agar keputusan lebih cepat dan akurat.",
        techStack: ["Analytics", "Operations", "Reporting"],
        link: "https://example.com/board-report",
        imageUrl: "/assets/projects/executive-2.svg",
      },
    ],
    skills: ["Leadership", "Operations", "Growth", "Business Analytics", "Strategic Planning"],
  },
  minimal: {
    name: "Sinta Ayu",
    profession: "Visual Designer",
    bio: "Portofolio ringkas untuk menampilkan karya, proses berpikir, dan sentuhan visual yang rapi.",
    email: "sinta@lotus.my.id",
    whatsapp: "https://wa.me/6281234567806",
    linkedin: "https://linkedin.com/in/sintaayu",
    github: "https://github.com/sintaayu",
    instagram: "https://instagram.com/sintaayu",
    photoUrl: "/assets/portraits/minimal-1.svg",
    experiences: [
      {
        company: "Studio Dua",
        position: "Visual Designer",
        duration: "2021 - Sekarang",
        description: "Mendesain identitas visual dan halaman promosi dengan pendekatan clean dan editorial.",
      },
      {
        company: "Freelance",
        position: "Independent Designer",
        duration: "2019 - 2021",
        description: "Mengerjakan visual system untuk brand kecil dan personal website klien.",
      },
    ],
    projects: [
      {
        name: "Editorial Portfolio",
        description: "Template visual bergaya magazine untuk menonjolkan work samples dengan bersih.",
        techStack: ["Typography", "Layout", "Brand Web"],
        link: "https://example.com/editorial-portfolio",
        imageUrl: "/assets/projects/minimal-1.svg",
      },
      {
        name: "Simple Brand Site",
        description: "Situs brand sederhana yang fokus pada hierarchy, whitespace, dan kejelasan pesan.",
        techStack: ["Minimal UI", "Identity", "Responsive"],
        link: "https://example.com/simple-brand-site",
        imageUrl: "/assets/projects/minimal-2.svg",
      },
    ],
    skills: ["Visual Hierarchy", "Typography", "Editorial Layout", "Minimal UI", "Art Direction"],
  },
  dark: {
    name: "Dewa Maulana",
    profession: "Product Designer & Developer",
    bio: "Membangun website dan interface dengan mood gelap, kontras tinggi, dan nuansa modern yang tajam.",
    email: "dewa@lotus.my.id",
    whatsapp: "https://wa.me/6281234567807",
    linkedin: "https://linkedin.com/in/dewamaulana",
    github: "https://github.com/dewamaulana",
    instagram: "https://instagram.com/dewamaulana",
    photoUrl: "/assets/portraits/dark-1.svg",
    experiences: [
      {
        company: "Noir Labs",
        position: "Creative Technologist",
        duration: "2022 - Sekarang",
        description: "Mengerjakan website branding dengan motion, visual gelap, dan interaksi modern.",
      },
      {
        company: "Pixel Forge",
        position: "UI Developer",
        duration: "2019 - 2022",
        description: "Menggabungkan UI design dan implementasi frontend untuk proyek showcase high-end.",
      },
    ],
    projects: [
      {
        name: "Night Shift",
        description: "Portfolio gelap dengan fokus pada motion, contrast, dan visual storytelling.",
        techStack: ["React", "Motion", "Dark UI"],
        link: "https://example.com/night-shift",
        imageUrl: "/assets/projects/dark-1.svg",
      },
      {
        name: "Studio Black",
        description: "Website studio dengan presentasi work samples dalam mood visual yang berani.",
        techStack: ["Next.js", "Creative Code", "Art Direction"],
        link: "https://example.com/studio-black",
        imageUrl: "/assets/projects/dark-2.svg",
      },
    ],
    skills: ["Dark Interfaces", "Frontend Motion", "Creative UI", "Brand Web", "Interaction Design"],
  },
};

export function buildTemplatePreviewBundle(template: TemplateDefinition): PortfolioBundle {
  const persona = buildPersona(template);

  return {
    user: {
      id: `preview-${template.id}`,
      email: persona.email,
      username: slugFromTemplate(template),
      role: "member",
      membership: "free",
      status: "active",
      templateId: template.id,
    },
    template,
    profile: {
      fullName: persona.name,
      profession: persona.profession,
      bio: persona.bio,
      photoUrl: persona.photoUrl,
    },
    experiences: persona.experiences.map((item, index) => ({
      id: `${template.id}-exp-${index + 1}`,
      ...item,
    })),
    projects: persona.projects.map((item, index) => ({
      id: `${template.id}-project-${index + 1}`,
      ...item,
    })),
    skills: persona.skills.map((item, index) => ({
      id: `${template.id}-skill-${index + 1}`,
      name: item,
    })),
    contact: {
      email: persona.email,
      whatsapp: persona.whatsapp,
      linkedin: persona.linkedin,
      github: persona.github,
      instagram: persona.instagram,
    },
  };
}

export function buildTemplatePreviewCard(template: TemplateDefinition) {
  const persona = buildPersona(template);

  return {
    name: persona.name,
    slug: slugFromTemplate(template),
    profession: persona.profession,
    title: persona.projects[0]?.name || template.name,
    subtitle: persona.projects[0]?.description || template.description,
    imageUrl: persona.photoUrl,
    projectImageUrl: persona.projects[0]?.imageUrl || persona.photoUrl,
  };
}

function buildPersona(template: TemplateDefinition): Persona {
  const basePersona = PERSONAS[template.category];
  const seed = hashString(template.id);

  const identity = PERSONA_VARIANTS[template.category][seed % PERSONA_VARIANTS[template.category].length];
  const projectFlavor = PROJECT_FLAVORS[template.category][seed % PROJECT_FLAVORS[template.category].length];

  return {
    ...basePersona,
    name: identity.name,
    profession: identity.profession,
    bio: identity.bio,
    email: `${slugifyIdentity(identity.name)}@lotus.my.id`,
    linkedin: `https://linkedin.com/in/${slugifyIdentity(identity.name)}`,
    github: `https://github.com/${slugifyIdentity(identity.name)}`,
    instagram: `https://instagram.com/${slugifyIdentity(identity.name)}`,
    photoUrl: getLocalPortrait(template.category, seed),
    experiences: basePersona.experiences.map((item, index) => ({
      ...item,
      description: index === 0 ? projectFlavor.experienceLead : item.description,
    })),
    projects: basePersona.projects.map((item, index) => ({
      ...item,
      name: index === 0 ? projectFlavor.primaryProject : item.name,
      description: index === 0 ? projectFlavor.primaryDescription : item.description,
      imageUrl: getLocalProjectAsset(template.category, index, seed),
    })),
    skills: [projectFlavor.skillLead, ...basePersona.skills.filter((skill) => skill !== projectFlavor.skillLead)]
      .slice(0, 5),
  };
}

const PERSONA_VARIANTS: Record<
  TemplateCategory,
  Array<{ name: string; profession: string; bio: string }>
> = {
  developer: [
    {
      name: "Raka Pratama",
      profession: "Senior Frontend Engineer",
      bio: "Membangun dashboard, design system, dan web app yang cepat dipakai tim produk dan pelanggan.",
    },
    {
      name: "Farhan Alvian",
      profession: "Full Stack Product Engineer",
      bio: "Mengubah kebutuhan bisnis menjadi fitur yang stabil, tajam, dan siap diluncurkan dengan cepat.",
    },
    {
      name: "Dimas Satrio",
      profession: "Frontend Architect",
      bio: "Fokus pada performa, maintainability, dan antarmuka modern yang terasa premium di web masa kini.",
    },
  ],
  designer: [
    {
      name: "Nadia Putri",
      profession: "Product Designer",
      bio: "Merancang antarmuka yang hangat, jelas, dan selaras dengan tujuan bisnis untuk produk digital modern.",
    },
    {
      name: "Alya Maharani",
      profession: "Brand & Web Designer",
      bio: "Menggabungkan identitas visual dan pengalaman web agar brand tampil kuat dan mudah diingat.",
    },
    {
      name: "Gina Laras",
      profession: "UX Strategist",
      bio: "Menyederhanakan journey yang kompleks menjadi pengalaman yang ringan, jelas, dan terukur.",
    },
  ],
  freelancer: [
    {
      name: "Bima Saputra",
      profession: "Freelance Web Designer",
      bio: "Membantu personal brand, UMKM, dan startup awal punya website yang terlihat profesional dan siap convert.",
    },
    {
      name: "Rizky Mahesa",
      profession: "No-Code Website Builder",
      bio: "Mengerjakan website cepat untuk trainer, konsultan, dan bisnis jasa tanpa proses yang ribet.",
    },
    {
      name: "Mira Oktaviani",
      profession: "Freelance Creative Developer",
      bio: "Membuat website satu halaman yang ringan, cantik, dan mudah dipakai untuk personal brand masa kini.",
    },
  ],
  agency: [
    {
      name: "Kirana Studio",
      profession: "Creative Digital Agency",
      bio: "Studio kecil yang fokus pada brand website, campaign landing page, dan visual web untuk bisnis modern.",
    },
    {
      name: "Studio Rupa",
      profession: "Brand Experience Studio",
      bio: "Mendesain pengalaman brand dari identitas visual sampai website launch yang terasa premium dan hidup.",
    },
    {
      name: "Northframe Collective",
      profession: "Digital Product Agency",
      bio: "Tim lintas disiplin untuk merancang, membangun, dan meluncurkan produk web dengan presentasi yang kuat.",
    },
  ],
  executive: [
    {
      name: "Andre Wijaya",
      profession: "Operations & Growth Executive",
      bio: "Operator lintas fungsi yang membantu bisnis bertumbuh lewat eksekusi, struktur, dan pengambilan keputusan berbasis data.",
    },
    {
      name: "Cindy Kharisma",
      profession: "Chief of Staff",
      bio: "Menyatukan ritme eksekusi founder, tim lintas fungsi, dan target bisnis menjadi operasi yang lebih rapi dan cepat.",
    },
    {
      name: "Teguh Santoso",
      profession: "Growth & Revenue Leader",
      bio: "Berpengalaman membangun mesin pertumbuhan, struktur tim, dan ritme eksekusi revenue untuk perusahaan digital.",
    },
  ],
  minimal: [
    {
      name: "Sinta Ayu",
      profession: "Visual Designer",
      bio: "Portofolio ringkas untuk menampilkan karya, proses berpikir, dan sentuhan visual yang rapi.",
    },
    {
      name: "Tara Nadhira",
      profession: "Minimalist Brand Designer",
      bio: "Mengutamakan hierarchy, whitespace, dan typographic rhythm untuk menghadirkan brand site yang tenang dan modern.",
    },
    {
      name: "Irfan Wicaksono",
      profession: "Creative Copy & Layout Designer",
      bio: "Menggabungkan pesan yang ringkas dengan layout yang terstruktur agar website sederhana tetap punya karakter kuat.",
    },
  ],
  dark: [
    {
      name: "Dewa Maulana",
      profession: "Product Designer & Developer",
      bio: "Membangun website dan interface dengan mood gelap, kontras tinggi, dan nuansa modern yang tajam.",
    },
    {
      name: "Raven Utama",
      profession: "Creative Frontend Developer",
      bio: "Membuat pengalaman web bergaya sinematik dengan kontras tinggi, tipografi besar, dan motion yang terukur.",
    },
    {
      name: "Jihan Permata",
      profession: "Visual Product Designer",
      bio: "Menyusun UI bernuansa gelap dengan fokus pada mood, hierarchy tegas, dan presentasi produk yang berkelas.",
    },
  ],
};

const PROJECT_FLAVORS: Record<
  TemplateCategory,
  Array<{ primaryProject: string; primaryDescription: string; experienceLead: string; skillLead: string }>
> = {
  developer: [
    {
      primaryProject: "Tenant OS Dashboard",
      primaryDescription: "Panel SaaS multi-tenant untuk billing, analytics, dan manajemen role yang cepat diakses tim internal.",
      experienceLead: "Memimpin arsitektur frontend untuk dashboard multi-tenant, billing flow, dan sistem komponen reusable.",
      skillLead: "Architecture",
    },
    {
      primaryProject: "Pulse CRM",
      primaryDescription: "CRM ringan untuk sales pipeline, reminder follow-up, dan ringkasan performa mingguan.",
      experienceLead: "Membangun fitur onboarding, analytics, dan manajemen data untuk produk B2B berbasis subscription.",
      skillLead: "Product Engineering",
    },
    {
      primaryProject: "Merchant Hub",
      primaryDescription: "Portal merchant untuk mengelola katalog, promo, dan insight penjualan dalam satu workspace.",
      experienceLead: "Menggabungkan backend, frontend, dan product thinking agar fitur bisa dirilis lebih cepat dan stabil.",
      skillLead: "System Design",
    },
  ],
  designer: [
    {
      primaryProject: "CareFlow App",
      primaryDescription: "Perombakan journey pasien dan jadwal konsultasi untuk healthcare app yang lebih mudah dipahami.",
      experienceLead: "Memimpin riset, struktur alur, dan sistem visual untuk produk digital B2B dan consumer.",
      skillLead: "User Flows",
    },
    {
      primaryProject: "Muse Portfolio",
      primaryDescription: "Situs pribadi untuk creative director dengan storytelling visual yang editorial dan ekspresif.",
      experienceLead: "Membangun identitas visual dan experience website untuk brand launch dan relaunch digital.",
      skillLead: "Art Direction",
    },
    {
      primaryProject: "Fleet Admin UX",
      primaryDescription: "Penyederhanaan panel operasional untuk supervisor lapangan dan tim logistik.",
      experienceLead: "Mengubah workflow kompleks menjadi antarmuka yang lebih jelas, konsisten, dan bisa diukur dampaknya.",
      skillLead: "Research Synthesis",
    },
  ],
  freelancer: [
    {
      primaryProject: "Creator Profile",
      primaryDescription: "Website personal untuk content creator dengan showcase reel, brand work, dan booking CTA.",
      experienceLead: "Mengerjakan website personal dan landing page dengan turnaround cepat untuk bisnis jasa dan creator.",
      skillLead: "Creative Frontend",
    },
    {
      primaryProject: "Legal Consultant Site",
      primaryDescription: "Website jasa profesional dengan section layanan, testimonial, dan booking konsultasi.",
      experienceLead: "Membantu klien jasa punya website launch-ready dengan struktur konten yang rapi dan fokus konversi.",
      skillLead: "Conversion Layout",
    },
    {
      primaryProject: "Course Launch Page",
      primaryDescription: "Halaman penjualan digital product dengan social proof dan alur konversi yang sederhana.",
      experienceLead: "Menggabungkan visual, copy, dan CTA agar website sederhana tetap terasa profesional dan efektif.",
      skillLead: "Landing Pages",
    },
  ],
  agency: [
    {
      primaryProject: "AI Launch Deck",
      primaryDescription: "Situs peluncuran produk AI dengan narasi tajam, cards besar, dan CTA enterprise.",
      experienceLead: "Menangani strategi visual dan eksekusi website campaign untuk startup, retail, dan service business.",
      skillLead: "Presentation Sites",
    },
    {
      primaryProject: "Resort Launch",
      primaryDescription: "Campaign microsite untuk soft launch resort premium dengan tone visual hangat dan eksklusif.",
      experienceLead: "Mendesain pengalaman brand dari identitas visual sampai website launch yang terasa premium dan hidup.",
      skillLead: "Creative Direction",
    },
    {
      primaryProject: "Fintech Showcase",
      primaryDescription: "Website perusahaan fintech dengan fokus trust, metrics, dan product explainers yang jelas.",
      experienceLead: "Menggabungkan tim desain dan development untuk merancang product website yang lebih matang dan meyakinkan.",
      skillLead: "Brand Systems",
    },
  ],
  executive: [
    {
      primaryProject: "PMO Dashboard",
      primaryDescription: "Framework eksekusi mingguan untuk pelacakan prioritas, bottleneck, dan risiko bisnis.",
      experienceLead: "Mengelola ritme eksekusi, KPI lintas fungsi, dan prioritas bisnis agar keputusan berjalan lebih cepat.",
      skillLead: "Executive Ops",
    },
    {
      primaryProject: "Revenue Playbook",
      primaryDescription: "Playbook pertumbuhan untuk channel acquisition, upsell, dan forecasting mingguan.",
      experienceLead: "Membangun struktur tim, alur pengambilan keputusan, dan sistem reporting yang lebih tajam.",
      skillLead: "Growth Strategy",
    },
    {
      primaryProject: "Exec Brief System",
      primaryDescription: "Format ringkasan keputusan dan briefing manajemen untuk stakeholder internal.",
      experienceLead: "Menata operasi manajemen dan board prep agar diskusi strategi bisa lebih terarah dan efektif.",
      skillLead: "Decision Support",
    },
  ],
  minimal: [
    {
      primaryProject: "Mono House",
      primaryDescription: "Website brand fashion dengan fokus typography, framing produk, dan ruang kosong yang elegan.",
      experienceLead: "Mendesain identitas visual dan halaman promosi dengan pendekatan clean dan editorial.",
      skillLead: "Typography",
    },
    {
      primaryProject: "Calm Journal",
      primaryDescription: "Personal site sederhana dengan ritme layout yang editorial, lapang, dan tenang.",
      experienceLead: "Mengutamakan hierarchy, whitespace, dan susunan konten yang terasa dewasa dan modern.",
      skillLead: "Editorial",
    },
    {
      primaryProject: "Letterform Site",
      primaryDescription: "Website dengan komposisi tipografi besar dan ritme section minimal yang tetap kuat.",
      experienceLead: "Menggabungkan copy singkat dan layout terstruktur untuk website yang sederhana tapi berkarakter.",
      skillLead: "Minimal Layout",
    },
  ],
  dark: [
    {
      primaryProject: "Noir Portfolio",
      primaryDescription: "Portfolio pribadi dengan hero tipografi besar dan presentasi project yang dramatis.",
      experienceLead: "Mendesain website dan antarmuka gelap dengan emphasis pada mood, motion, dan hierarki visual yang tegas.",
      skillLead: "Motion Design",
    },
    {
      primaryProject: "Shadow Commerce",
      primaryDescription: "Landing page gelap untuk product launch dengan storytelling visual dan CTA yang tajam.",
      experienceLead: "Membangun showcase site bernuansa gelap untuk brand digital dengan komposisi yang lebih sinematik.",
      skillLead: "Creative Frontend",
    },
    {
      primaryProject: "Pulse Night",
      primaryDescription: "Showcase untuk aplikasi audio immersive dengan visual neon dan ritme layout berani.",
      experienceLead: "Mengembangkan visual system dark-mode yang tetap usable dan terasa modern untuk produk digital.",
      skillLead: "Dark UI",
    },
  ],
};

function hashString(value: string) {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
}

function slugifyIdentity(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function slugFromTemplate(template: TemplateDefinition) {
  return template.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
