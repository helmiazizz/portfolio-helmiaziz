# PRD — Portfolio Website Helmi

**Versi:** 1.0 (Draft)
**Tanggal:** 9 September 2026
**Tipe dokumen:** Product Requirements Document — siap dipakai sebagai spec untuk AI coding agent

## 1. Ringkasan & Latar Belakang

Helmi (mahasiswa, fokus software & web development) sedang membangun portfolio website pribadi untuk personal branding. Sudah ada prototype single-file HTML dengan light theme (cool-toned, teal accent), dan sekarang scope-nya diperluas: perlu dukungan **dark theme** juga, lengkap dengan toggle. Situs final akan dibangun ulang dengan stack Astro v7+ dan Tailwind CSS v4, lalu di-deploy sebagai static site.

Dokumen ini jadi acuan tunggal (single source of truth) sebelum dikasih ke AI coding agent untuk dieksekusi.

## 2. Tujuan

- Punya portfolio yang mencerminkan skill software/web development secara kredibel — bukan sekadar CV online.
- Tampilan modern, tapi personal & distinctive — bukan template generic yang keliatan "hasil AI".
- Mendukung light & dark mode dengan transisi mulus dan konsisten secara visual di kedua mode.
- Cepat dan enak diakses di semua device.

## 3. Target Pengguna

- Recruiter / HR teknis yang ngecek portfolio sebelum interview.
- Sesama developer / komunitas (GitHub, LinkedIn, dsb).
- Calon klien freelance (kalau ke depannya mau ambil kerjaan sampingan).
- Dosen/reviewer tugas kuliah yang relevan.

## 4. Scope

### In Scope
- Website one-page (scroll layout) dengan beberapa section.
- Light & dark theme, dengan toggle manual + deteksi preferensi sistem.
- Showcase project (minimal Deadline Reminder App, bisa ditambah lagi).
- Fully responsive (mobile, tablet, desktop).

### Out of Scope (v1)
- CMS / dashboard admin.
- Backend/database (situs sepenuhnya static).
- Blog multi-halaman (bisa jadi v2 kalau dibutuhkan).
- Multi-bahasa (i18n).
- Sistem komentar atau autentikasi user.

## 5. Prinsip Desain — "No AI Slop"

Ini bagian paling krusial. Modern boleh, tapi jangan jatuh ke default yang bikin situs kelihatan seperti template hasil generate AI generik.

**Yang harus dilakukan:**
- Pertahankan identitas visual yang sudah ada: cool-tone + teal accent, minimal animasi, warna tasteful (bukan flashy).
- Pilih SATU momen visual yang jadi "signature" (misalnya di hero), lalu biarkan bagian lain tenang & disiplin.
- Tulisan/copy pakai suara personal Helmi sendiri — bukan buzzword generik.
- Kalau pakai monospace font (IBM Plex Mono), pakai di tempat yang memang related sama "kode"/teknis (tech stack tag, snippet kode) — bukan asal ditempel di label kecil random.
- Whitespace dan hierarki tipografi yang jelas, bukan dipadetin biar keliatan "penuh konten".

**Yang harus dihindari (ciri khas tampilan generic-AI):**
- Palet warna default AI-gen: cream hangat + aksen terracotta, ATAU near-black + satu warna neon mencolok.
- "SaaS card kit": semua konten dipotong jadi card seragam, border-radius sama rata di semua elemen, shadow abu-abu lembut yang sama di tiap card, gradient cuma buat dekorasi.
- Eyebrow label ALL-CAPS di atas tiap heading, atau metadata yang digabung pakai middle dot ("2026 · Astro · Tailwind").
- Efek typewriter/cycling text di hero ("Saya seorang Developer / Designer / Freelancer...") — udah terlalu generic buat portfolio dev.
- Progress bar skill dengan persentase ("React 90%") — angkanya nggak berarti apa-apa dan kelihatan template.
- Ilustrasi flat/isometric generic "orang di depan laptop" sebagai hero image.
- Animasi fade-slide-up di SETIAP section + hover scale/shadow di SETIAP card — kalau dipakai merata di semua tempat, ini yang paling gampang ketauan generic.
- Panah "→" ditempel otomatis di akhir semua teks link/button.
- CTA banner gradient generik di akhir halaman ("Let's build something amazing together!").

## 6. Design System

### 6.1 Warna

> Ini starting point yang konsisten sama identitas teal/cool-tone yang udah ada — sesuaikan lagi kalau pas dilihat langsung kurang pas, terutama cek kontrasnya (misal pakai WebAIM contrast checker).

**Light Theme**

| Token | Hex | Pemakaian |
|---|---|---|
| `bg` | `#F6F9F9` | Background utama |
| `surface` | `#FFFFFF` | Card/panel |
| `text-primary` | `#142226` | Teks utama |
| `text-secondary` | `#55686B` | Teks sekunder/caption |
| `border` | `#DDE7E7` | Divider, outline |
| `accent` | `#0E7C86` | Aksen teal utama (link, tombol, highlight) |
| `accent-hover` | `#0B646C` | State hover aksen |
| `accent-soft` | `#E1F1F1` | Background tag/badge |

**Dark Theme**

| Token | Hex | Pemakaian |
|---|---|---|
| `bg` | `#0E1B1D` | Background utama |
| `surface` | `#16292C` | Card/panel |
| `text-primary` | `#E7F3F3` | Teks utama |
| `text-secondary` | `#9FB4B6` | Teks sekunder/caption |
| `border` | `#24393C` | Divider, outline |
| `accent` | `#3FD0C7` | Aksen teal utama (dicerahkan biar kontras di background gelap) |
| `accent-hover` | `#63DAD3` | State hover aksen |
| `accent-soft` | `#1B3336` | Background tag/badge |

Catatan: sengaja nggak pakai near-black polos (`#0B0B0B`/`#111`) buat dark background — dipilih dark teal-charcoal biar identitas warnanya tetap nyambung antara kedua mode, bukan sekadar invert warna doang.

### 6.2 Tipografi

| Font | Role |
|---|---|
| **Space Grotesk** | Display/heading (H1–H3), elemen yang butuh personality |
| **IBM Plex Sans** | Body text, navigasi, UI label |
| **IBM Plex Mono** | Tech stack tag, snippet kode, elemen yang related teknis |

- Line length body text idealnya di bawah 80 karakter.
- Set type scale yang jelas antar heading level — jangan cuma beda ukuran dikit-dikit.
- Hindari nge-bold/italic/warna beda cuma buat satu kata doang di headline (ciri khas AI-gen).

### 6.3 Layout & Motion

- One-page scroll, section dipisah dengan jarak vertikal yang konsisten (bukan dipadetin).
- Tentukan satu gaya alignment utama (left-aligned buat teks panjang lebih gampang dibaca; center-aligned oke buat hero).
- Animasi: satu momen signature aja (misal reveal di hero saat load), sisanya instant/simple. Hover state cukup subtle (ubah warna/underline, bukan scale+shadow di semua card).
- Hormati `prefers-reduced-motion` — kalau user set itu, animasi dimatikan/diminimalkan.

## 7. Struktur Konten (Sitemap — One Page)

| Section | Isi | Catatan |
|---|---|---|
| Hero | Nama, role/tagline, satu elemen visual yang khas (bukan ilustrasi generic atau typewriter effect) | Perlu diputuskan: foto asli, atau elemen typografis/kode kecil yang jujur (bukan "Hello World" template) |
| About | Narasi singkat tentang Helmi — background, fokus (software/web dev), minat | Tulis dengan suara sendiri, hindari buzzword ("passionate, dedicated, results-driven") |
| Tech Stack / Skills | Dikelompokkan per kategori (bahasa, framework, tools) — bukan progress bar persentase | Bisa pakai tag/badge dengan IBM Plex Mono |
| Projects | Minimal: Deadline Reminder App (tugas akhir kuliah) sebagai case study nyata — problem, pendekatan, tech yang dipakai, hasil | **[Perlu diisi: project lain yang mau ditampilkan?]** |
| Experience/Education *(opsional)* | Info kuliah/pengalaman relevan | **[Perlu dikonfirmasi: mau dimasukkan atau nggak?]** |
| Contact/Footer | Email, link GitHub/LinkedIn, dsb — langsung & simpel, tanpa banner CTA gradient | **[Perlu diisi: link kontak aktual]** |

## 8. Functional Requirements

**Theme Toggle**
- Tombol toggle jelas kelihatan (icon sun/moon), accessible (keyboard-operable, ada `aria-label`).
- Default awal ikut `prefers-color-scheme` sistem user.
- Kalau user klik toggle manual, preferensi disimpan di `localStorage` dan lebih diprioritaskan daripada system preference di kunjungan berikutnya.
- Tidak boleh ada flash warna salah saat halaman pertama kali render (set tema sebelum paint — inline script kecil di `<head>`).
- Transisi warna saat switch theme: singkat & halus, tapi nonaktif kalau `prefers-reduced-motion` menyala.

**Navigasi**
- Smooth scroll ke tiap section lewat anchor link (karena one-page).
- Nav tetap accessible & jelas strukturnya di mobile (misal jadi menu ringkas, bukan hamburger generic tanpa label).

**Project Showcase**
- Tiap project ditulis sebagai mini case-study (bukan cuma judul + icon), minimal ada: konteks masalah, pendekatan, tech stack, link (demo/repo kalau ada).

**SEO & Meta**
- Title, meta description, Open Graph tags dasar biar preview link bagus saat di-share.
- Struktur heading semantik (h1 → h2 → h3, jangan lompat level).

## 9. Technical Requirements

- **Framework:** Astro v7+
- **Styling:** Tailwind CSS v4
- **Rendering:** Static site (SSG), tanpa backend/database.
- **Tema:** implementasi via CSS custom properties + `data-theme` attribute, dikombinasikan dengan Tailwind `dark:` variant.
- **Breakpoints:** ikut default Tailwind (`sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px).
- **Deployment:** **[Perlu diputuskan — Vercel, Netlify, Cloudflare Pages, atau GitHub Pages? Semua cocok untuk static Astro site.]**

## 10. Non-Functional Requirements

- **Performance:** target Lighthouse Performance score 90+, gambar dioptimasi (format modern seperti WebP/AVIF, lazy-load di bawah fold).
- **Accessibility:** target WCAG AA — kontras warna dicek (termasuk dark theme), keyboard focus state kelihatan jelas, alt text di semua gambar.
- **Responsive:** mulus di mobile, tablet, desktop — bukan cuma "menyempit" tanpa penyesuaian layout.
- **Browser support:** 2 versi terbaru Chrome, Firefox, Safari, Edge.

## 11. Fase Pengerjaan

1. **Prototype** — *(selesai)* single-file HTML, light theme.
2. **Finalisasi design token** — perluas ke dark theme, konfirmasi palet & font (dokumen ini).
3. **Build di Astro + Tailwind v4** — struktur komponen, implementasi theme toggle, responsive layout.
4. **Isi konten final** — bio asli, detail project, link kontak.
5. **QA** — accessibility check, performance audit, test di berbagai device/browser.
6. **Deploy**.

## 12. Metrik Keberhasilan

- Lighthouse score 90+ di ke-4 kategori (Performance, Accessibility, Best Practices, SEO).
- Theme toggle berfungsi tanpa flash/bug di semua browser yang disupport.
- Tampilan tetap enak dilihat & terbaca di breakpoint terkecil (mobile).
- Feedback kualitatif positif dari peer/recruiter — nggak ada yang bilang "kayak template AI".

## 13. Asumsi & Hal yang Perlu Dikonfirmasi

- Palet warna dark theme di atas masih proposal — perlu dicek visual langsung, terutama kontrasnya.
- Project selain Deadline Reminder App yang mau ditampilkan.
- Section Experience/Education dimasukkan atau tidak.
- Link kontak aktual (email, GitHub, LinkedIn, dll).
- Platform deployment.
- Treatment hero (foto asli vs elemen tipografis/kode) belum diputuskan.

---

*Dokumen ini draft — gampang disesuaikan. Kasih tau bagian mana yang mau diubah, ditambah, atau dihapus.*
