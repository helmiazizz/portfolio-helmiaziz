export interface SiteConfig {
  name: string;
  role: string;
  url: string;
  defaultTitle: string;
  defaultDescription: string;
  ogImage: string;
  ogImageAlt: string;
  locale: string;
  author: string;
  keywords: string[];
  socialUrls: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

export const siteConfig: SiteConfig = {
  name: "Helmi Aziz",
  role: "Full Stack Web Developer",
  url: "https://helmiaziz.vercel.app",
  defaultTitle: "Helmi Aziz | Full Stack Web Developer",
  defaultDescription:
    "Portofolio Helmi Aziz, mahasiswa Teknik Informatika Universitas Pamulang dan Full Stack Web Developer. Menampilkan proyek web, aplikasi desktop, machine learning, pengalaman magang, serta sertifikasi terverifikasi.",
  ogImage: "/og-image.jpg",
  ogImageAlt: "Helmi Aziz, Full Stack Web Developer",
  locale: "id_ID",
  author: "Helmi Aziz",
  keywords: [
    "Helmi Aziz",
    "Full Stack Web Developer",
    "Portofolio Helmi Aziz",
    "Software Engineer",
    "Web Developer Indonesia",
    "Spring Boot",
    "Node.js",
    "Express",
    "Machine Learning",
    "Universitas Pamulang",
  ],
  socialUrls: [
    "https://github.com/helmiazizz",
    "https://www.linkedin.com/in/helmi-aziz/",
    "https://www.instagram.com/helmiazizz/",
  ],
};

export const navLinks: NavLink[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Projects", href: "/#projects" },
  { label: "Experience", href: "/#experience" },
  { label: "Certificates", href: "/certificates" },
  { label: "Contact", href: "/#contact" },
];

export function buildPersonJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    url: siteConfig.url,
    sameAs: siteConfig.socialUrls,
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universitas Pamulang",
    },
  };
}

export function buildHomeJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: siteConfig.defaultTitle,
    description: siteConfig.defaultDescription,
    url: `${siteConfig.url}/`,
    inLanguage: "id-ID",
    mainEntity: {
      "@type": "Person",
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      url: siteConfig.url,
      sameAs: siteConfig.socialUrls,
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Pamulang",
      },
    },
  };
}

export function buildCertificatesJsonLd(count: number): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Sertifikat & Lisensi | ${siteConfig.name}`,
    description:
      "Daftar sertifikasi kompetensi, pelatihan, dan pencapaian profesional Helmi Aziz di bidang Computer Networking (CCNA), AI for Robotics, Machine Learning, Python, dan Java.",
    url: `${siteConfig.url}/certificates`,
    inLanguage: "id-ID",
    numberOfItems: count,
    author: {
      "@type": "Person",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };
}
