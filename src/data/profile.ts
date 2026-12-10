import { siGithub, siInstagram } from "simple-icons";

export interface HeroContent {
  badge: string;
  heading: string;
  roleSubtitle: string;
  description: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
    href: string;
  };
  portraitAlt: string;
  stats: {
    internshipPeriod: string;
  };
}

export interface ExperienceItem {
  role: string;
  company: string;
  type: string;
  period: string;
  description: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description: string;
}

export interface ContactItem {
  label: string;
  value: string;
  href: string;
  type: "email" | "github" | "linkedin" | "instagram";
  external: boolean;
  iconPath?: string;
}

export const heroContent: HeroContent = {
  badge: "Teknik Informatika · Universitas Pamulang",
  heading: "Helmi Aziz",
  roleSubtitle: "Full Stack Web Developer",
  description:
    "Mahasiswa Teknik Informatika di Universitas Pamulang yang berfokus merancang dan membangun aplikasi web full stack yang terstruktur, cepat, dan mudah dipelihara.",
  primaryCta: {
    label: "Lihat Project",
    href: "#projects",
  },
  secondaryCta: {
    label: "Hubungi Saya",
    href: "#contact",
  },
  portraitAlt: "Helmi Aziz, Full Stack Web Developer",
  stats: {
    internshipPeriod: "4 Bln",
  },
};

export const aboutParagraphs: string[] = [
  "Saya Helmi Aziz, mahasiswa Teknik Informatika di Universitas Pamulang yang berfokus pada pengembangan web full stack. Pengalaman saya mencakup pembangunan sistem pemesanan berbasis web untuk operasional perusahaan selama magang, aplikasi kasir dan layanan klinik berbasis desktop, hingga sistem pendukung keputusan.",
  "Dalam setiap proyek, saya menangani pengembangan antarmuka pengguna sekaligus sisi server, mulai dari perancangan basis data relasional, pembuatan RESTful API, hingga deployment ke lingkungan produksi.",
  "Di luar pengembangan web, saya juga mempelajari jaringan komputer (CCNA), pemrograman Python, serta dasar kecerdasan buatan dan machine learning yang terverifikasi melalui berbagai sertifikasi resmi.",
];

export const experiences: ExperienceItem[] = [
  {
    role: "Full Stack Web Developer",
    company: "PT Panca Sari Jaya",
    type: "Magang",
    period: "4 Bulan",
    description:
      "Membangun sistem pemesanan berbasis web untuk kebutuhan operasional perusahaan. Bertanggung jawab atas pengembangan frontend dan backend, mulai dari perancangan basis data hingga deployment.",
  },
];

export const educations: EducationItem[] = [
  {
    degree: "S1 Teknik Informatika",
    institution: "Universitas Pamulang",
    period: "2023 s.d. Sekarang",
    description:
      "Berfokus pada rekayasa perangkat lunak dan pengembangan web. Aktif mengerjakan proyek praktikum yang menerapkan konsep pemrograman, basis data, dan sistem informasi.",
  },
];

export const contacts: ContactItem[] = [
  {
    label: "Email",
    value: "helmiazis280@gmail.com",
    href: "mailto:helmiazis280@gmail.com",
    type: "email",
    external: false,
  },
  {
    label: "GitHub",
    value: "helmiazizz",
    href: "https://github.com/helmiazizz",
    type: "github",
    external: true,
    iconPath: siGithub.path,
  },
  {
    label: "LinkedIn",
    value: "helmi-aziz",
    href: "https://www.linkedin.com/in/helmi-aziz/",
    type: "linkedin",
    external: true,
    iconPath:
      "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.66 1.66 0 0 0-1.66 1.66c0 .92.74 1.66 1.66 1.66.92 0 1.66-.74 1.66-1.66 0-.92-.74-1.66-1.66-1.66Z",
  },
  {
    label: "Instagram",
    value: "@helmiazizz",
    href: "https://www.instagram.com/helmiazizz/",
    type: "instagram",
    external: true,
    iconPath: siInstagram.path,
  },
];
