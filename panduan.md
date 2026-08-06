# Panduan UangPintar — Cara Menerbitkan & Menghasilkan Uang

Blog ini dibangun tanpa platform berbayar. Semua file bisa dihosting GRATIS. Ikuti langkah-langkah berikut sesuai level kemampuanmu.

---

## 1. Cara Melihat Website di Komputermu (Offline)

1. Buka folder `blog`.
2. Klik dua kali file `index.html`.
3. Selesai — website tampil di browser.

---

## 2. Cara Menerbitkan Online (Gratis)

### Opsi A — GitHub Pages (disarankan, gratis)
1. Daftar di https://github.com (gratis).
2. Buat repository baru dengan nama `username.github.io` (ganti `username` dengan nama akunmu).
3. Upload seluruh isi folder `blog` ke repository itu.
4. Buka `https://username.github.io` — website sudah online!
5. Setiap kali kamu mengganti file, upload ulang file yang berubah.

### Opsi B — Vercel atau Netlify (gratis, drag & drop)
1. Daftar di https://vercel.com atau https://netlify.com.
2. Pilih "New Project" → "Deploy" → drag folder `blog` ke sana.
3. Website langsung online dan mendapat link gratis.

---

## 3. Cara Menambah Artikel Baru

1. Salin file `posts/tips-hemat-anak-kos.html`.
2. Rename menjadi judul artikelmu, misalnya `posts/cara-menabung-untuk-liburan.html`.
3. Ganti isi di bagian `<article class="article">` (judul, tanggal, dan isi).
4. Di `index.html`, salin salah satu blok `<article class="post-card">` dan ganti:
   - link `href` → nama file artikelmu
   - judul, kategori, dan ringkasan
   - emoji di thumbnail (💵, 📈, dll) dan warna gradient
   - atribut `data-category` → salah satu dari: `gaji`, `investasi`, `tabungan`, `utang`, `tips`
5. Simpan, lalu upload ulang ke hosting.

---

## 4. Cara Menghasilkan Uang dari Blog Ini

### A. Google AdSense (iklan)
Syarat: blog punya konten yang cukup (sekitar 10–20 artikel), punya halaman Kebijakan Privasi, dan trafik mulai stabil.

1. Buka https://adsense.google.com → daftar.
2. Setelah disetujui, salin kode iklan yang diberikan.
3. Tempel kode itu di file `index.html` dan tiap artikel (misalnya di tengah konten artikel — posisi ini paling bagus).
4. Iklan otomatis muncul dan kamu dibayar per tampilan/klik.

> Penting: sejak awal 2026 penghasilan AdSense di Indonesia bisa fluktuatif. Jangan jadikan AdSense satu-satunya sumber.

### B. Afiliasi (komisi per pembelian)
Blog keuangan paling cocok dimonetisasi dengan afiliasi aplikasi investasi Indonesia, contoh:
- **Bibit** (program afiliasi reksa dana) — komisi saat user deposit
- **Ajaib** dan **Stockbit** (saham)
- Marketplace seperti **Tokopedia** untuk artikel "tips belanja hemat"
- Program afiliasi kartu kredit / tabungan

Cara:
1. Cari "program afiliasi [nama aplikasi]" dan daftar.
2. Dapat link khusus ber-identitas akunmu.
3. Pasang link itu di artikel yang relevan (contoh: di artikel investasi, tautkan aplikasi Bibit).
4. Dapat komisi setiap ada yang daftar/deposit lewat linkmu.

### C. Produk Digital
Setelah blog punya pembaca setia, jual:
- Ebook "Panduan Mengatur Gaji untuk Anak Muda"
- Template catatan keuangan / budget planner (Excel/Notion)
- Kelas/kursus dasar investasi (via berbayar sederhana)

### D. Konten Bersponsor
Brand/UMKM akan membayar untuk ditulis di blogmu begitu trafiknya bagus. Mulai dari Rp100.000–1.000.000+ per artikel tergantung ukuran blog.

---

## 5. Tips agar Cepat Mendapat Trafik (SEO)

1. Tulis 1 artikel baru minimal seminggu sekali, fokus ke 1 topik.
2. Gunakan judul yang berisi kata kunci yang dicari orang, contoh: "cara mengatur gaji", "investasi untuk pemula", "cara keluar dari pinjol".
3. Bagikan artikel di media sosial (WhatsApp, Instagram, Facebook, TikTok).
4. Buat halaman "Kebijakan Privasi" dan "Tentang Kami" (wajib untuk AdSense).
5. Konsisten 6 bulan adalah kuncinya. Trafik organik biasanya mulai naik setelah 3–6 bulan.

---

## 6. Yang Perlu Diganti Sendiri Sebelum Online

| Bagian | Lokasi | Ganti dengan |
|---|---|---|
| Nama blog | Semua file | Nama blogmu sendiri |
| Copyright | Semua file | Tahun + nama |
| Tombol "Langganan Gratis" | index.html | Link form langganan (contoh: Google Form / Mailchimp) |
| Halaman Kebijakan Privasi | Buat file baru | Isi sesuai kebijakanmu |
| Warna tema | assets/css/style.css (variabel di bagian atas) | Sesuaikan selera |

---

Selamat membangun! Mulai dari menerbitkan blog dulu, lalu tulis artikel rutin, baru pasang AdSense dan afiliasi.
