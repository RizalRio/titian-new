# Titian Indonesia 🚀

Platform Company Profile modern yang terintegrasi dengan **Mini LMS (Sistem Asesmen/Kuis)** dan **Content Management System (Blog)**. Dibangun untuk kebutuhan edukasi, pengembangan karir, dan tes psikologi online.

![Project Status](https://img.shields.io/badge/Status-Completed-brightgreen?style=flat-square)
![Laravel](https://img.shields.io/badge/Laravel-11-FF2D20?style=flat-square&logo=laravel)
![React](https://img.shields.io/badge/React-Inertia-61DAFB?style=flat-square&logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss)

## 🌟 Fitur Utama

### 🖥️ Public Frontend
- **Landing Page Modern:** Desain responsif dengan animasi halus.
- **Katalog Layanan:** Menampilkan produk/jasa yang ditawarkan.
- **Blog / Artikel:** Media edukasi dengan tampilan *editorial* premium (mirip Medium).
- **Sistem Asesmen (Kuis):**
  - User bisa mengerjakan tes psikologi/karir.
  - Progress bar & navigasi soal interaktif.
  - **Auto-Scoring:** Hasil dan rekomendasi muncul otomatis setelah selesai.
- **Halaman Kontak:** Formulir pesan yang terintegrasi langsung ke Admin Panel.
- **Dynamic SEO:** Meta tags otomatis menyesuaikan konten.

### 🛡️ Admin Panel (CMS)
- **Dashboard Real-time:** Statistik pengunjung, pesan masuk, dan konten.
- **Manajemen Layanan:** CRUD Layanan dengan upload gambar.
- **Manajemen Artikel:** Editor teks canggih (**Rich Text**) dengan dukungan gambar & format lengkap.
- **Assessment Builder:**
  - Pembuat soal dinamis (tambah/hapus opsi jawaban).
  - Pengaturan logika skor & hasil akhir (Outcome Logic).
- **Inbox Pesan:** Membaca pesan masuk dari pengunjung.
- **Konfigurasi Global:** Ganti logo, alamat, sosmed, dan kontak tanpa menyentuh kodingan.
- **Dark Mode Support:** Tampilan admin yang nyaman di mata.

---

## 🛠️ Teknologi yang Digunakan

- **Backend:** [Laravel 11](https://laravel.com)
- **Frontend:** [React](https://reactjs.org) + [Inertia.js](https://inertiajs.com)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com) + Typography Plugin
- **Icons:** [Lucide React](https://lucide.dev)
- **Editor:** Quill.js (Custom Wrapper)
- **Database:** MySQL / PostgreSQL

---

## ⚙️ Persyaratan Sistem

Pastikan komputer Anda sudah terinstall:
- PHP >= 8.2
- Composer
- Node.js & NPM
- Database Server (MySQL/MariaDB)

---

## 🚀 Cara Instalasi

Ikuti langkah-langkah ini untuk menjalankan project di lokal:

### 1. Clone Repository
```bash
git clone [https://github.com/username/titian-indonesia.git](https://github.com/username/titian-indonesia.git)
cd titian-indonesia
```
### 2. Install Dependencies

Install paket PHP dan JavaScript:

```bash
composer install
npm install
```

### 3. Konfigurasi Environment
Salin file .env.example menjadi .env:

```bash
cp .env.example .env

Buka file .env dan atur koneksi database:

Cuplikan kode

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=titian_db
DB_USERNAME=root
DB_PASSWORD=
```
### 4. Generate Key & Migrasi

```bash

php artisan key:generate
php artisan migrate --seed
(Perintah --seed akan mengisi database dengan data dummy awal dan konfigurasi default).
```
### 5. Jalankan Aplikasi
Buka dua terminal terpisah:

Terminal 1 (Backend):

```bash

php artisan serve
Terminal 2 (Frontend Build):
```

```bash

npm run dev
Akses website di: http://127.0.0.1:8000
```
### 🔐 Akun Admin Default
Jika Anda menggunakan seeder bawaan, gunakan akun berikut untuk login ke /login:

```bash
Email: admin@titian.id (Sesuaikan dengan seeder Anda)

Password: password
```

### 📂 Struktur Folder Penting

```bash
app/Http/Controllers/Admin -> Logika backend dashboard.

resources/js/Pages/ -> Halaman frontend (React).

Admin/ -> Halaman CMS.

Assessment/ -> Halaman Kuis Public.

Article/ -> Halaman Blog.

resources/js/Components/RichEditor.tsx -> Custom Editor Quill.

routes/web.php -> Definisi semua jalur URL.
```

### 🤝 Kontribusi
Project ini dikembangkan oleh Rizal Rio Andrian. Silakan ajukan Pull Request jika ingin menambahkan fitur baru.
