import type { TechKey } from "./tech";

export interface ProjectLink {
  label: string;
  url: string;
}

export interface Project {
  title: string;
  type: string;
  context: string;
  approach: string;
  tech: TechKey[];
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    title: "Sistem Booking Berbasis Web",
    type: "Web Application",
    context:
      "Dikembangkan selama magang di PT Panca Sari Jaya. Perusahaan membutuhkan sistem pemesanan online untuk menggantikan pencatatan manual.",
    approach:
      "Membangun aplikasi web full stack dengan fitur pemesanan, manajemen jadwal, notifikasi WhatsApp, dan dashboard admin yang digunakan dalam operasional harian.",
    tech: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Vanilla JavaScript",
      "CSS3",
      "Fonnte WhatsApp API",
      "RESTful API",
    ],
    links: [
      { label: "Kunjungi Web", url: "https://pancasarijaya.com/" },
    ],
  },
  {
    title: "SPK Pemilihan Mentor Magang (AHP & SAW)",
    type: "Web Application",
    context:
      "Proses pemilihan mentor untuk program magang internal masih dilakukan secara manual dan subjektif sehingga memerlukan penilaian yang terukur.",
    approach:
      "Mengimplementasikan metode Analytical Hierarchy Process (AHP) dan Simple Additive Weighting (SAW) dalam aplikasi web untuk menghasilkan rekomendasi mentor berdasarkan bobot kriteria.",
    tech: ["PHP", "MySQL", "Bootstrap 5", "JavaScript", "Git", "XAMPP"],
    links: [
      { label: "Repository", url: "https://github.com/helmiazizz/spkAHP-SAW" },
    ],
  },
  {
    title: "Sistem Kasir",
    type: "Desktop Application",
    context:
      "Toko ritel skala kecil membutuhkan aplikasi point-of-sale sederhana yang dapat dijalankan secara lokal tanpa koneksi internet.",
    approach:
      "Membangun aplikasi kasir desktop berbasis Java dengan fitur manajemen produk, pencatatan transaksi penjualan, dan laporan harian.",
    tech: ["Java (SE)", "Java Swing", "MySQL", "JDBC", "Apache Ant", "Git"],
    links: [
      { label: "Repository", url: "https://github.com/helmiazizz/toko-berkah-jaya" },
    ],
  },
  {
    title: "Aplikasi Layanan Klinik",
    type: "Desktop Application",
    context:
      "Proyek mata kuliah pemrograman yang mensimulasikan sistem administrasi klinik untuk mengelola data pasien dan jadwal dokter.",
    approach:
      "Mengembangkan aplikasi desktop yang mencakup autentikasi terenkripsi, pendaftaran pasien, penjadwalan kunjungan, serta rekam medis sederhana.",
    tech: ["Java", "Java Swing", "MySQL", "JDBC", "jBCrypt", "XAMPP"],
    links: [
      { label: "Repository", url: "https://github.com/helmiazizz/aplikasi-klinik" },
    ],
  },
  {
    title: "Reservasi Hotel",
    type: "Web Application",
    context:
      "Kebutuhan sistem reservasi kamar hotel yang memungkinkan tamu memeriksa ketersediaan kamar dan melakukan pemesanan secara daring.",
    approach:
      "Membangun aplikasi web dengan fitur pencarian kamar, pemesanan real-time, pengelolaan data tamu, dan konfirmasi reservasi.",
    tech: ["Spring Boot", "JPA", "MySQL", "Thymeleaf", "Bootstrap 5"],
    links: [
      { label: "Repository", url: "https://github.com/helmiazizz/aplikasi-reservasi-hotel" },
    ],
  },
  {
    title: "Deteksi Anomali & Fraud Transaksi Keuangan",
    type: "Data Science & Machine Learning",
    context:
      "Analisis lebih dari 2.500 entri data transaksi nasabah untuk mengidentifikasi pola anomali, segmentasi perilaku transaksi, dan indikasi penipuan.",
    approach:
      "Menerapkan alur kerja machine learning: eksplorasi data (EDA), Principal Component Analysis (PCA) untuk reduksi dimensi, K-Means clustering, serta evaluasi klasifikasi Decision Tree dan Random Forest dengan hyperparameter tuning.",
    tech: [
      "Python",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Jupyter Notebook",
      "K-Means Clustering",
      "Random Forest",
    ],
    links: [
      {
        label: "Repository",
        url: "https://github.com/helmiazizz/financial-transaction-fraud-detection",
      },
    ],
  },
];
