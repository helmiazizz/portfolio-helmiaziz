import {
  siApacheant,
  siAstro,
  siBootstrap,
  siCisco,
  siCss,
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siHibernate,
  siHtml5,
  siJavascript,
  siJupyter,
  siLaravel,
  siLinux,
  siMysql,
  siNodedotjs,
  siNumpy,
  siOpencv,
  siOpenjdk,
  siPandas,
  siPhp,
  siPostgresql,
  siPostman,
  siPython,
  siReact,
  siRos,
  siScikitlearn,
  siSpringboot,
  siTailwindcss,
  siThymeleaf,
  siTypescript,
  siVercel,
  siWhatsapp,
  siXampp,
} from "simple-icons";

export type CustomTechIcon =
  | "api"
  | "database"
  | "yolo"
  | "agentic"
  | "window"
  | "lock"
  | "cluster"
  | "tree";

export interface TechIconEntry {
  path?: string;
  color: string;
  customIcon?: CustomTechIcon;
  darkModeInvert?: boolean;
}

const VS_CODE_PATH =
  "M23.15 2.587L18.21.21a1.494 1.494 0 0 0-1.705.29l-9.46 8.63-4.12-3.128a.999.999 0 0 0-1.276.057L.327 7.261A1 1 0 0 0 .326 8.74L3.899 12 .326 15.26a1 1 0 0 0 .001 1.479L1.65 17.94a.999.999 0 0 0 1.276.057l4.12-3.128 9.46 8.63a1.492 1.492 0 0 0 1.704.29l4.942-2.377A1.5 1.5 0 0 0 24 20.06V3.939a1.5 1.5 0 0 0-.85-1.352zm-5.146 14.861L10.826 12l7.178-5.448v10.896z";

export const techIconRegistry = {
  JavaScript: { path: siJavascript.path, color: "#D4A017" },
  "Vanilla JavaScript": { path: siJavascript.path, color: "#D4A017" },
  TypeScript: { path: siTypescript.path, color: "#3178C6" },
  PHP: { path: siPhp.path, color: "#777BB4" },
  "Java (SE)": { path: siOpenjdk.path, color: "#EA2D2E" },
  Java: { path: siOpenjdk.path, color: "#EA2D2E" },
  Python: { path: siPython.path, color: "#3776AB" },
  HTML5: { path: siHtml5.path, color: "#E34F26" },
  CSS3: { path: siCss.path, color: "#1572B6" },
  React: { path: siReact.path, color: "#0284C7" },
  Astro: { path: siAstro.path, color: "#BC52EE" },
  "Tailwind CSS": { path: siTailwindcss.path, color: "#06B6D4" },
  "Bootstrap 5": { path: siBootstrap.path, color: "#7952B3" },
  Thymeleaf: { path: siThymeleaf.path, color: "#005F0F" },
  "Node.js": { path: siNodedotjs.path, color: "#5FA04E" },
  "Express.js": { path: siExpress.path, color: "#18181B", darkModeInvert: true },
  Laravel: { path: siLaravel.path, color: "#FF2D20" },
  "Spring Boot": { path: siSpringboot.path, color: "#6DB33F" },
  "RESTful API": { color: "#0F766E", customIcon: "api" },
  MySQL: { path: siMysql.path, color: "#4479A1", darkModeInvert: true },
  PostgreSQL: { path: siPostgresql.path, color: "#4169E1" },
  "JPA / Hibernate": { path: siHibernate.path, color: "#59666C" },
  JPA: { path: siHibernate.path, color: "#59666C" },
  JDBC: { color: "#D97706", customIcon: "database" },
  "ROS (Robot OS)": { path: siRos.path, color: "#22314E", darkModeInvert: true },
  "Machine Learning": { path: siScikitlearn.path, color: "#F7931E" },
  "Scikit-Learn": { path: siScikitlearn.path, color: "#F7931E" },
  "Computer Vision": { path: siOpencv.path, color: "#5C3EE8" },
  "YOLO (Object Detection)": { color: "#0891B2", customIcon: "yolo" },
  "Agentic AI": { color: "#7C3AED", customIcon: "agentic" },
  Git: { path: siGit.path, color: "#F03C2E" },
  GitHub: { path: siGithub.path, color: "#18181B", darkModeInvert: true },
  Postman: { path: siPostman.path, color: "#FF6C37" },
  Docker: { path: siDocker.path, color: "#2496ED" },
  Linux: { path: siLinux.path, color: "#D97706" },
  "VS Code": { path: VS_CODE_PATH, color: "#007ACC" },
  "Apache Ant": { path: siApacheant.path, color: "#A81C7D" },
  "Cisco Networking": { path: siCisco.path, color: "#1BA0D7" },
  XAMPP: { path: siXampp.path, color: "#FB7A24" },
  Figma: { path: siFigma.path, color: "#F24E1E" },
  Vercel: { path: siVercel.path, color: "#18181B", darkModeInvert: true },
  "Fonnte WhatsApp API": { path: siWhatsapp.path, color: "#25D366" },
  "Java Swing": { color: "#EA2D2E", customIcon: "window" },
  jBCrypt: { color: "#059669", customIcon: "lock" },
  Pandas: { path: siPandas.path, color: "#E70488" },
  NumPy: { path: siNumpy.path, color: "#4DABCF" },
  "Jupyter Notebook": { path: siJupyter.path, color: "#F37626" },
  "K-Means Clustering": { color: "#7C3AED", customIcon: "cluster" },
  "Random Forest": { color: "#059669", customIcon: "tree" },
} satisfies Record<string, TechIconEntry>;

export type TechKey = keyof typeof techIconRegistry;

export interface TechCategory {
  name: string;
  description: string;
  items: TechKey[];
}

export const techCategories: TechCategory[] = [
  {
    name: "Languages",
    description: "Bahasa pemrograman utama yang digunakan dalam pengembangan aplikasi.",
    items: [
      "JavaScript",
      "TypeScript",
      "PHP",
      "Java (SE)",
      "Python",
      "HTML5",
      "CSS3",
    ],
  },
  {
    name: "Frontend Development",
    description: "Library dan framework untuk membangun antarmuka web yang terstruktur dan responsif.",
    items: [
      "React",
      "Astro",
      "Tailwind CSS",
      "Bootstrap 5",
      "Thymeleaf",
    ],
  },
  {
    name: "Backend & Architecture",
    description: "Pengembangan sisi server, perancangan RESTful API, dan pengelolaan logika bisnis.",
    items: [
      "Node.js",
      "Express.js",
      "Laravel",
      "Spring Boot",
      "RESTful API",
    ],
  },
  {
    name: "Database & Persistence",
    description: "Pengelolaan basis data relasional, pemodelan skema, ORM, dan akses data.",
    items: [
      "MySQL",
      "PostgreSQL",
      "JPA / Hibernate",
      "JDBC",
    ],
  },
  {
    name: "AI & Robotics",
    description: "Implementasi Machine Learning, Robot Operating System, dan Computer Vision.",
    items: [
      "ROS (Robot OS)",
      "Machine Learning",
      "Computer Vision",
      "YOLO (Object Detection)",
      "Agentic AI",
    ],
  },
  {
    name: "Tools, DevOps & Industry Standards",
    description: "Perangkat kerja untuk version control, pengujian API, jaringan, dan deployment.",
    items: [
      "Git",
      "GitHub",
      "Postman",
      "Docker",
      "Linux",
      "VS Code",
      "Apache Ant",
      "Cisco Networking",
      "XAMPP",
      "Figma",
      "Vercel",
    ],
  },
];
