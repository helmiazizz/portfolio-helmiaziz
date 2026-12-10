---
name: portfolio-uiux-system
description: >-
  Use this skill when auditing, designing, or refining the UI/UX, Light and Dark
  mode color palette, typography, grid symmetry, spacing scale, accessibility
  contrast, and anti-AI-slop visual quality of the portfolio-helmiaziz project.
---

# Portfolio UI/UX & Design System Procedure

Gunakan panduan ini saat melakukan riset visual, audit antarmuka, atau perancangan ulang design system di `portfolio-helmiaziz`.

## 1. Audit Kondisi Aktual (Wajib Sebelum Desain)
1. Baca `src/styles/global.css` dan `src/layouts/Layout.astro` untuk memeriksa daftar token warna, konfigurasi tema (`data-theme`), dan pemuatan font saat ini.
2. Periksa seluruh halaman (`src/pages/index.astro`, `src/pages/certificates.astro`) dan komponen di `src/components/` untuk mencatat:
   - Inkonsistensi padding, margin, radius, atau tinggi kartu antar section.
   - Elemen visual klise AI (efek glow/spotlight berlebihan, animasi pulse tidak perlu, badge warna tidak konsisten).
   - Kontras teks yang lemah di Light Mode atau terlalu tajam/silau di Dark Mode.
   - Kemunculan karakter em dash atau copywriting generik.
3. Catat semua temuan dengan menyebut path file dan baris kode aktual.

## 2. Spesifikasi Palet Warna (Light & Dark Mode)
Susun token warna semantik di `src/styles/global.css` dengan hierarki permukaan yang jelas:
- `--color-bg`: latar kanvas utama.
- `--color-surface`: permukaan kartu dan panel.
- `--color-surface-elevated`: elemen hover, dropdown, atau container sekunder.
- `--color-border`: garis pemisah halus (berbeda kontras untuk Light vs Dark).
- `--color-text-primary`: teks utama (kontras >= 7:1 bila memungkinkan, minimal 4.5:1).
- `--color-text-secondary`: teks deskripsi dan metadata (kontras >= 4.5:1).
- `--color-accent` & `--color-accent-soft`: 1 warna aksen utama yang tenang di Light Mode dan tetap terbaca jelas tanpa silau di Dark Mode.

Pastikan perpindahan tema melalui `ThemeToggle.astro` bebas FOUC (script deteksi tema berjalan sebelum render pertama di `<head>`).

## 3. Spesifikasi Tipografi Keseluruhan
- Gunakan maksimal 2 keluarga font (sans-serif bersih + monospace teknis) yang dimuat efisien via Google Fonts atau self-hosted.
- Tetapkan type scale yang konsisten:
  - Display / Hero H1: proporsional, tracking rapat (`tracking-tight`), line-height `1.1` sampai `1.15`.
  - Section H2: seragam di seluruh section melalui `SectionHeading.astro`.
  - Card H3: seragam di seluruh kartu (Projects, Experience, Certificates).
  - Body text: `15px` sampai `16px`, line-height `1.6` sampai `1.7`, lebar maksimal `60ch` sampai `65ch`.
  - Metadata / Tags / Credential ID: font monospace, ukuran `12px` sampai `13px`, tidak berlebihan jumlahnya per kartu.

## 4. Tata Letak Presisi, Sistematis, & Simetris
- Kontainer utama seragam: `max-w-6xl mx-auto px-6`.
- Ritme vertikal seragam antar section (misalnya `py-20 md:py-24`) dengan pemisah visual halus yang konsisten.
- Grid kartu simetris:
  - Semua kartu pada baris yang sama memakai `flex flex-col justify-between h-full`.
  - Rasio gambar thumbnail/preview seragam (tidak lonjong acak antar kartu).
  - Padding header, body, dan footer kartu seragam.
  - Tidak ada overflow horizontal pada viewport mobile (`375px`), tablet (`768px`), maupun desktop (`1280px` dan `1440px`).

## 5. Checklist Verifikasi UI/UX
Sebelum menyatakan selesai, pastikan seluruh poin ini terpenuhi:
- [ ] Light Mode dan Dark Mode dicek langsung secara visual di browser.
- [ ] Tidak ada warna hardcoded di luar token semantik (kecuali warna brand resmi ikon teknologi).
- [ ] Tidak ada gradient neon, glow berlebih, atau animasi gimmicky.
- [ ] Semua grid kartu rata dan simetris di Desktop, Tablet, dan Mobile.
- [ ] Nol kemunculan em dash di seluruh file `src/`.
