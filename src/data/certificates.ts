import type { ImageMetadata } from "astro";

import ciscoCcnaPreview from "../assets/certificates/cisco-ccna-enterprise-networking.png";
import aiRoboticsKompetensiPreview from "../assets/certificates/Sertifikat_HELMI_AZIZ_ROB-UC1-20260822-19H9O.png";
import aiRoboticsPenyelesaianPreview from "../assets/certificates/Sertifikat_HELMI_AZIZ_ROB-UC1-20260822-P32FE.png";
import dicodingMlPreview from "../assets/certificates/preview-machine-learning.png";
import dicodingPythonPreview from "../assets/certificates/preview-pemrograman-python.png";
import dicodingAiPreview from "../assets/certificates/preview-dasar-ai.png";
import sololearnJavaIntermediatePreview from "../assets/certificates/sololearn-java-intermediate.jpg";
import sololearnJavaIntroPreview from "../assets/certificates/sololearn-java-introduction.jpg";

export interface Certificate {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verificationUrl: string;
  fileUrl: string;
  type: "PDF" | "Gambar";
  hours?: string;
  previewImage: ImageMetadata;
  skills: string[];
  description: string;
}

export const certificates: Certificate[] = [
  {
    title: "CCNA: Enterprise Networking, Security, and Automation",
    issuer: "Cisco Networking Academy",
    date: "September 2026",
    credentialId: "99ea2f6b-def8-47d6-8767-21886eb2b1f7",
    verificationUrl:
      "https://www.credly.com/badges/99ea2f6b-def8-47d6-8767-21886eb2b1f7",
    fileUrl: "/certificates/cisco-ccna-enterprise-networking.pdf",
    previewImage: ciscoCcnaPreview,
    type: "PDF",
    hours: "Student Level Credential",
    skills: [
      "Computer Networks",
      "OSPFv2",
      "Network Security",
      "ACLs",
      "NAT",
      "WAN",
      "QoS",
      "Network Virtualization",
      "Automation",
    ],
    description:
      "Sertifikasi penyelesaian kursus tingkat lanjut CCNA dari Cisco Networking Academy yang memverifikasi kecakapan dalam konfigurasi routing single-area OSPFv2, mitigasi ancaman keamanan jaringan melalui ACLs, konfigurasi NAT pada edge router, skalabilitas arsitektur WAN, Quality of Service (QoS), serta implementasi virtualisasi jaringan, Software-Defined Networking (SDN), dan otomasi jaringan.",
  },
  {
    title: "AI for Robotics: Sertifikat Kompetensi",
    issuer: "Ioda Academy · Univ. Cakrawala",
    date: "Agustus 2026",
    credentialId: "ROB-UC1-20260822-19H9O",
    verificationUrl:
      "https://app.iodacademy.id/portal-belajar/verify/ROB-UC1-20260822-19H9O",
    fileUrl: "/certificates/Sertifikat_HELMI_AZIZ_ROB-UC1-20260822-19H9O.pdf",
    previewImage: aiRoboticsKompetensiPreview,
    type: "PDF",
    hours: "Skor 100/100 · Kompeten",
    skills: [
      "ROS",
      "Robot Control",
      "Computer Vision",
      "YOLO",
      "Agentic AI",
      "System Evaluation",
    ],
    description:
      "Sertifikasi kompetensi pelatihan intensif AI for Robotics dengan nilai sempurna (100) di seluruh unit: Pengenalan ROS & Robot Control, Robot Perception (Computer Vision), YOLO & ROS Integration, Agentic AI Implementation, dan Overall System Evaluation.",
  },
  {
    title: "AI for Robotics: Sertifikat Penyelesaian",
    issuer: "Ioda Academy · Univ. Cakrawala",
    date: "Agustus 2026",
    credentialId: "ROB-UC1-20260822-P32FE",
    verificationUrl:
      "https://app.iodacademy.id/portal-belajar/verify/ROB-UC1-20260822-P32FE",
    fileUrl: "/certificates/Sertifikat_HELMI_AZIZ_ROB-UC1-20260822-P32FE.pdf",
    previewImage: aiRoboticsPenyelesaianPreview,
    type: "PDF",
    hours: "Pelatihan Intensif",
    skills: ["ROS", "Robot Perception", "Computer Vision", "YOLO", "Agentic AI"],
    description:
      "Penyelesaian program pelatihan intensif AI for Robotics yang diselenggarakan oleh Ioda Academy (LPK Terdaftar Kemnaker) bersama Universitas Cakrawala, mencakup implementasi sistem kontrol robotik, computer vision, integrasi model YOLO, hingga Agentic AI.",
  },
  {
    title: "Belajar Machine Learning untuk Pemula",
    issuer: "Dicoding Indonesia",
    date: "Desember 2025",
    credentialId: "JMZVVW8NRZN9",
    verificationUrl: "https://www.dicoding.com/certificates/JMZVVW8NRZN9",
    fileUrl: "/certificates/belajar-machine-learning.pdf",
    previewImage: dicodingMlPreview,
    type: "PDF",
    hours: "90 Jam Pembelajaran",
    skills: [
      "Machine Learning",
      "Scikit-Learn",
      "Supervised Learning",
      "Clustering",
      "Feature Engineering",
    ],
    description:
      "Standar kompetensi industri machine learning: alur kerja ML komprehensif, klasifikasi (KNN, Decision Tree), regresi linear, K-Means clustering, feature engineering, penanganan over/underfitting, dan optimasi hyperparameter tuning pada data tabular.",
  },
  {
    title: "Memulai Pemrograman dengan Python",
    issuer: "Dicoding Indonesia",
    date: "November 2025",
    credentialId: "NVP7JW6YVXR0",
    verificationUrl: "https://www.dicoding.com/certificates/NVP7JW6YVXR0",
    fileUrl: "/certificates/memulai-pemrograman-python.pdf",
    previewImage: dicodingPythonPreview,
    type: "PDF",
    hours: "60 Jam Pembelajaran",
    skills: ["Python", "OOP", "Data Structures", "PEP8", "Unit Testing"],
    description:
      "Fondasi pemrograman Python berstandar industri: manipulasi data, control flow percabangan dan perulangan, array & matriks, modularisasi fungsi/prosedur, Object-Oriented Programming (OOP), konvensi PEP8, dan otomatisasi pengujian unit testing.",
  },
  {
    title: "Belajar Dasar AI (Artificial Intelligence)",
    issuer: "Dicoding Indonesia",
    date: "November 2025",
    credentialId: "1OP8J7LKLPQK",
    verificationUrl: "https://www.dicoding.com/certificates/1OP8J7LKLPQK",
    fileUrl: "/certificates/belajar-dasar-ai.pdf",
    previewImage: dicodingAiPreview,
    type: "PDF",
    hours: "10 Jam Pembelajaran",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Data for AI",
    ],
    description:
      "Pemahaman konsep fundamental kecerdasan buatan (AI), pemanfaatan data untuk AI, pengantar algoritma machine learning, serta implementasi dasar deep learning beserta contoh penerapannya di industri.",
  },
  {
    title: "Java Intermediate",
    issuer: "Sololearn",
    date: "April 2026",
    credentialId: "CC-NRVDYMYT",
    verificationUrl: "https://www.sololearn.com/certificates/CC-NRVDYMYT",
    fileUrl: "/certificates/sololearn-java-intermediate.jpg",
    previewImage: sololearnJavaIntermediatePreview,
    type: "Gambar",
    skills: [
      "Java",
      "OOP Lanjutan",
      "Collections",
      "Generics",
      "Exception Handling",
      "Threads",
    ],
    description:
      "Sertifikasi kompetensi Java tingkat menengah yang menguji pemahaman teoritis dan praktis tentang konsep Object-Oriented Programming lanjutan, exception handling, data collections framework, dan concurrency/multithreading.",
  },
  {
    title: "Introduction to Java",
    issuer: "Sololearn",
    date: "April 2026",
    credentialId: "CC-HYBBXXOZ",
    verificationUrl: "https://www.sololearn.com/certificates/CC-HYBBXXOZ",
    fileUrl: "/certificates/sololearn-java-introduction.jpg",
    previewImage: sololearnJavaIntroPreview,
    type: "Gambar",
    skills: [
      "Java",
      "Syntax & Types",
      "Control Flow",
      "Methods",
      "Basic OOP",
      "Algorithms",
    ],
    description:
      "Fondasi dasar bahasa pemrograman Java: variabel, tipe data primitif, percabangan logika, perulangan, metode/fungsi, pemecahan masalah algoritma dasar, dan pengantar pemrograman berorientasi objek.",
  },
];
