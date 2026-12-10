---
description: Standar wajib proyek portofolio Helmi Aziz (anti AI slop, anti em dash, desain Light/Dark, tipografi, simetri layout, dan disiplin Git).
---

# Portfolio Engineering & Design Rules (Helmi Aziz)

Aturan ini berlaku otomatis untuk seluruh agen dan sub-agent yang bekerja di repository `portfolio-helmiaziz` (Astro 7 + Tailwind CSS v4, production di `https://helmiaziz.vercel.app`).

## 1. Anti Em Dash & Standar Copywriting
- **Dilarang keras** menggunakan karakter em dash atau en dash di seluruh teks antarmuka, judul halaman (`<title>`), heading, deskripsi proyek, judul sertifikat, bio, footer, dan metadata SEO.
- Gunakan tanda baca yang bersih: titik, koma, titik dua (`:`), tanda kurung, atau pemisah UI terpisah (seperti `|` pada title halaman atau dot separator visual).
- **Dilarang menggunakan klise copywriting AI**: hindari kata hiperbolis generik seperti "passionate", "cutting-edge", "seamless", "transforming ideas into reality", "crafting digital experiences", atau kalimat promosi kosong.
- Gunakan bahasa Indonesia dan istilah teknis yang lugas, objektif, padat, dan berbasis bukti proyek atau kredensial nyata.

## 2. Anti AI Slop (Standar Visual)
- Tidak ada gradient neon ungu/cyan berlebihan, efek glow berlebihan, glassmorphism murahan, atau dekorasi background acak yang menurunkan keterbacaan.
- Tidak ada animasi `pulse`, `bounce`, atau efek hover agresif (seperti pergeseran kartu ekstrem atau spotlight gimmicky) yang mengganggu fokus membaca.
- Dilarang menambahkan dekorasi pola template AI tanpa fungsi seperti latar grid kotak-kotak (`linear-gradient` grid/dot-matrix wallpaper), lingkaran aura glow di belakang foto, nomor indeks palsu (`01 / PROFILE`, `01 / ...` yang tidak konsisten di seluruh section), atau garis strip horizontal dekoratif di depan teks yang menyerupai dash.
- Setiap elemen visual harus memiliki fungsi hierarki atau navigasi yang jelas.

## 3. Palet Warna Light Mode & Dark Mode
- Semua warna wajib dikelola melalui semantic CSS tokens di `src/styles/global.css` untuk kedua tema (`light` dan `dark`), bukan hardcoded warna acak di komponen.
- **Light Mode**: gunakan latar netral lembut (bukan putih menyilaukan di semua lapisan), kartu terang dengan border tipis yang jelas, dan teks gelap lembut ber kontras tinggi.
- **Dark Mode**: gunakan latar gelap bertingkat (canvas, surface, elevated) tanpa hitam pekat `#000000` dengan border kontras ekstrem, serta teks terang lembut (bukan putih penuh `#FFFFFF` untuk paragraf panjang).
- **Aksen**: batasi maksimal 1 warna aksen utama yang konsisten dan terukur kontrasnya di kedua tema (standar minimum WCAG AA untuk teks normal dan AAA untuk heading/teks utama).

## 4. Tipografi & Simetri Tata Letak
- Batasi maksimal 2 keluarga font (1 sans-serif bersih untuk display/body + 1 monospace khusus label teknis, angka, dan Credential ID).
- Terapkan kontainer lebar maksimum seragam (`max-w-6xl mx-auto px-6`) dan skala spacing konsisten (kelipatan 4px/8px) di seluruh halaman.
- Seluruh grid kartu wajib simetris: tinggi kartu sejajar dalam satu baris (`flex flex-col justify-between`), padding internal identik, dan posisi tombol aksi rata bawah.
- Jaga lebar bacaan paragraf (`max-w-[60ch]` hingga `max-w-[65ch]`) agar nyaman dibaca di layar lebar.

## 5. Tanpa Halusinasi & Verifikasi Wajib
- Setiap temuan audit, perubahan kode, atau klaim konten wajib merujuk pada file aktual di workspace. Jangan mengarang proyek, sertifikat, atau metrik.
- Setiap perubahan wajib diverifikasi dengan `npm run build` tanpa error dan pengecekan visual Light Mode serta Dark Mode (Desktop dan Mobile).

## 6. Disiplin Git Branching
- Jangan melakukan eksperimen atau pekerjaan paralel langsung di branch `main`.
- Gunakan branch fitur/audit terpisah per peran atau modul, integrasikan melalui `develop`, dan lakukan merge ke `main` hanya setelah lolos audit QA.
