---
name: portfolio-team-workflow
description: >-
  Use this skill when coordinating a multi-role, end-to-end portfolio revamp or
  audit using parallel sub-agents and isolated Git branches across PO, SA, UI/UX,
  Frontend, Backend/Data, QA, and DevOps roles without file conflicts or blocking.
---

# Portfolio Multi-Role Team & Git Branching Workflow

Gunakan SOP ini untuk mengorkestrasi pekerjaan lintas peran secara paralel, terukur, tanpa saling tunggu, dan tanpa tumpang tindih file.

## 1. Struktur Peran & Matriks Kepemilikan File

Setiap sub-agent hanya boleh mengubah file di wilayah kepemilikannya:

| Peran | Mode Sub-Agent | Branch Git | Kepemilikan File / Tanggung Jawab |
| :--- | :--- | :--- | :--- |
| **Project Owner (PO)** | Koordinator Utama | `develop` / `main` | Scope, prioritas, blueprint approval, final sign-off |
| **System Analyst (SA)** | `research` (read-only) | `audit/sa-system` | Audit arsitektur, struktur data, SEO, dan spesifikasi teknis |
| **UI/UX Designer** | `self` / `research` | `design/uiux-system` | Token warna Light/Dark, font, grid simetris, `src/styles/global.css` |
| **Backend & Data Engineer** | `self` (`workspace: "branch"` / `"share"`) | `feat/be-data-seo` | Pemisahan data ke `src/data/*.ts`, `public/robots.txt`, `public/sitemap.xml`, JSON-LD di `Layout.astro` |
| **Frontend Developer** | `self` (`workspace: "branch"` / `"share"`) | `feat/fe-layout-ui` | Komponen di `src/components/**`, `src/pages/index.astro`, `src/pages/certificates.astro` |
| **Quality Assurance (QA)** | `browser` + audit script | `qa/e2e-audit` | Uji visual Light/Dark, Desktop/Mobile, kontras, link, build, dan cek 0 em dash |
| **DevOps / IT Infrastructure** | `self` | `chore/devops-infra` | Integrasi merge ke `develop` & `main`, `astro.config.mjs`, `vercel.json` (headers/cache), verifikasi deploy |

## 2. Alur Eksekusi 5 Tahap (End-to-End)

### Tahap 1: Discovery & Deep Audit (Paralel, Read-Only)
1. Pastikan working tree bersih (`git status`) dan buat branch `develop` dari `main` jika belum ada.
2. Jalankan sub-agent **SA** dan **UI/UX** secara paralel untuk membaca seluruh kode aktual (`src/`, `public/`, `astro.config.mjs`, `package.json`).
3. Jalankan sub-agent **QA (browser)** untuk memotret tampilan aktual Desktop & Mobile pada Light Mode dan Dark Mode.
4. Gabungkan temuan berbasis bukti file dan baris kode (dilarang berasumsi).

### Tahap 2: Blueprint & Persetujuan User
1. **PO** menyusun dokumen rencana terpadu:
   - Palet warna Light & Dark final (beserta rasio kontras).
   - Skala tipografi dan font final.
   - Rencana perbaikan simetri layout per section.
   - Rencana refactor data dan SEO.
   - Urutan merge branch.
2. Minta persetujuan user sebelum memulai modifikasi kode besar di Tahap 3.

### Tahap 3: Eksekusi Paralel di Branch Terisolasi
1. Jalankan sub-agent secara paralel sesuai dependensi:
   - Wave A (paralel): `design/uiux-system` (`src/styles/global.css`) dan `feat/be-data-seo` (`src/data/`, SEO metadata).
   - Merge Wave A ke `develop`.
   - Wave B (paralel): `feat/fe-layout-ui` (memakai token dan data terbaru dari `develop`) dan `chore/devops-infra` (`vercel.json` / optimasi build).
2. Setiap sub-agent wajib menjalankan `npm run build` di branch masing-masing sebelum melapor selesai.

### Tahap 4: Integrasi & QA Audit End-to-End
1. **DevOps** melakukan merge seluruh branch fitur ke `develop` dan menyelesaikan potensi konflik secara bersih.
2. Jalankan pemeriksaan otomatis:
   - `npm run build` harus lolos tanpa error atau warning kritis.
   - Scan seluruh file di `src/` untuk memastikan **0 kemunculan em dash** (`\u2014`) dan en dash (`\u2013`).
3. **QA (browser)** menjalankan preview lokal (`npm run preview`) dan menguji:
   - Halaman `/` dan `/certificates` di Light Mode dan Dark Mode.
   - Viewport Desktop (`1440px`), Tablet (`768px`), dan Mobile (`375px`).
   - Simetri kartu, tidak ada horizontal scroll, tombol salin Credential ID, dan semua link eksternal/PDF valid.
4. Jika ada temuan, kembalikan ke branch terkait untuk diperbaiki lalu uji ulang.

### Tahap 5: Release & Verifikasi Production
1. Setelah **PO** dan **QA** memberi sign-off, **DevOps** melakukan merge `develop` ke `main` dan push ke `origin main`.
2. Tunggu auto-deploy Vercel selesai, lalu verifikasi halaman live `https://helmiaziz.vercel.app` dan `https://helmiaziz.vercel.app/certificates`.
