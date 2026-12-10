# JOGJA IP — Pratinjau website

Halaman website terpisah menggunakan `site.css` dan `app.js` bersama. Jalankan lewat server lokal agar halaman berbagi penyimpanan browser dan pustaka peta dapat dimuat dengan konsisten.

## Menjalankan pada macOS / Linux

1. Ekstrak ZIP ini.
2. Buka Terminal di folder hasil ekstrak.
3. Jalankan `python3 -m http.server 8000`.
4. Buka `http://localhost:8000` di browser.

Pada Windows, gunakan `py -m http.server 8000`, lalu buka alamat yang sama. Peramban perlu koneksi internet untuk font, peta jalan, dan citra satelit. Video intro, gambar, dan logo disertakan secara lokal.

## Halaman

- `index.html` — Beranda
- `profil.html` — Profil Jogja IP
- `informasi.html` — Berita, agenda, BIMTEK, panduan, dan FAQ
- `data.html` — Data HKI, Co-Branding, KIK, dan peta
- `pendaftaran.html` — Formulir HKI dan Co-Branding
- `penelusuran.html` — Lacak status dengan kode atau nama karya/produk
- `ruang-takon.html` — Kirim pertanyaan

## Batasan pratinjau statis

- Formulir dan perubahan status disimpan di `localStorage` browser, bukan di server. Lampiran hanya diperiksa nama/ekstensi dan ukuran; isi file tidak diunggah atau disimpan. Untuk penggunaan lintas perangkat, diperlukan backend, basis data, dan penyimpanan file.
- Login `admin` / `admin` adalah kredensial demo yang diperiksa di JavaScript. Ini bukan autentikasi aman dan dashboard belum dilindungi di server. Ganti dengan autentikasi backend sebelum dipakai publik.
- Pesan TAKON tampil pada kotak masuk demo admin di browser yang sama. Pengiriman email/WhatsApp belum terhubung.
- Peta jalan dan citra satelit bisa digeser dan diperbesar. Titik KIK belum ditampilkan karena dataset koordinat resmi belum disediakan.
- Agenda, berita, galeri, dokumen, serta data publik menampilkan status informasi sampai materi resmi tersedia.

## Titik pengembangan backend

Sediakan API untuk membuat pengajuan, unggah dokumen, mencari status berdasarkan kode referensi, memperbarui status admin, membaca pesan TAKON, serta menyediakan dataset data publik dan titik KIK. Validasi otorisasi, format/ukuran file, kode referensi, dan riwayat status harus ditegakkan di server.


## Dashboard admin (pratinjau)

Masuk melalui tombol **Masuk** dengan kredensial demo yang tercantum pada dialog login (`admin` / `admin`). Dashboard menyediakan ringkasan statistik lokal, antrean status, aktivitas terbaru, filter daftar pengajuan, detail data dan nama lampiran, riwayat perubahan status, tindak lanjut pesan TAKON, serta status kesiapan area Data KIK/Co-Branding, informasi publik, dan BIMTEK. Catatan revisi dan penolakan wajib diisi.

Dashboard ini masih berupa prototipe browser: login demo tidak aman untuk produksi, data berada di localStorage perangkat yang sama, dan file lampiran tidak diunggah/disimpan. Pengelolaan konten resmi, koordinat KIK, BIMTEK, audit log, notifikasi, akun/role, serta penyimpanan server memerlukan backend dan data yang disetujui.
\nDashboard admin terbuka penuh setelah login. Sidebar navy menyediakan navigasi fitur; tombol hamburger mengecilkan/membuka sidebar pada desktop dan membuka drawer pada ponsel. Area kerja utama menggunakan latar putih.\n