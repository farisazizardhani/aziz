# BIZORA — Landing Page Bisnis/UMKM

Website ini dibuat sebagai contoh proyek Ujian Praktik Informatika kelas XII dengan tema Landing Page Bisnis/UMKM.

## Konsep bisnis
BIZORA adalah konsep toko fashion dengan beragam jenis pakaian dan pilihan warna. Nama produk, harga, lokasi, dan testimoni pada proyek ini merupakan data ilustratif untuk demonstrasi, bukan klaim usaha atau ulasan pelanggan nyata.

## Struktur folder
```text
BIZORA-Website/
├── index.html
├── assets/
│   └── favicon.svg
├── css/
│   └── style.css
├── js/
│   └── script.js
├── dokumentasi/
│   └── log-prompt-ai.md
└── README.md
```

## Fitur
- Navigasi ke bagian Beranda, Produk, Tentang, Testimoni, dan Kontak.
- Tata letak responsif untuk desktop dan ponsel.
- Menu navigasi mobile dengan tombol yang memiliki status aksesibel.
- Kartu enam produk fashion, harga contoh, galeri, dan testimoni ilustratif.
- Formulir kontak dengan validasi sisi browser dan pesan status.
- Teks alternatif gambar, label formulir, tautan lewati navigasi, dan dukungan reduced motion.
- Tahun footer diperbarui otomatis dengan JavaScript.

## Cara menjalankan
1. Ekstrak folder proyek.
2. Buka `index.html` menggunakan browser, atau gunakan ekstensi Live Server di Visual Studio Code.
3. Pastikan koneksi internet tersedia untuk memuat Google Fonts dan gambar Unsplash.

## Hal yang perlu disesuaikan sebelum dipakai sebagai bisnis nyata
- Ganti email contoh `hello@bizora.example` dengan alamat email bisnis yang aktif.
- Ganti lokasi, nama paket, harga, gambar, dan seluruh informasi ilustratif dengan data yang benar.
- Ganti testimoni contoh dengan ulasan asli yang telah mendapat izin.
- Formulir saat ini hanya melakukan validasi di browser. Hubungkan ke backend atau layanan formulir sebelum menerima pesanan sungguhan.
- Tambahkan tautan media sosial resmi jika sudah tersedia.

## Publikasi gratis dengan GitHub Pages
1. Masuk atau daftar di https://github.com/.
2. Klik **New repository**. Beri nama `bizora-website`, pilih **Public**, lalu buat repository.
3. Di halaman repository, pilih **Add file → Upload files**.
4. Unggah isi folder proyek (file `index.html`, folder `css`, `js`, `dokumentasi`, dan `README.md`), bukan folder ZIP-nya saja.
5. Klik **Commit changes**.
6. Buka **Settings → Pages**.
7. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
8. Pilih branch **main** dan folder **/(root)**, lalu klik **Save**.
9. Tunggu proses publikasi selesai. URL biasanya berbentuk `https://USERNAME.github.io/bizora-website/`.
10. Buka URL tersebut di browser. Uji menu, tautan, formulir, tampilan ponsel, dan gambar.

## Checklist pengujian
- [ ] Semua menu mengarah ke bagian yang benar.
- [ ] Tombol produk menuju bagian kontak.
- [ ] Menu mobile dapat dibuka dan ditutup.
- [ ] Formulir menolak data kosong atau format email tidak valid.
- [ ] Website terbaca pada lebar layar ponsel dan desktop.
- [ ] Gambar memiliki alt text.
- [ ] URL GitHub Pages dapat dibuka tanpa login.
- [ ] Uji di minimal dua browser (misalnya Chrome dan Firefox/Edge).

## Katalog fashion
Katalog contoh memuat Kaos Basic, Kemeja Casual, Hoodie, Blouse, Celana Jeans, dan Jaket. Filter kategori (Semua, Atasan, Outer, Bawahan) bekerja dengan JavaScript. Lingkaran warna hanya menampilkan contoh variasi warna; pastikan warna dan stok sebenarnya diperbarui sebelum website digunakan.

## Ikon tab browser (favicon)
Ikon tab menggunakan `assets/favicon.svg`, berupa huruf B putih pada latar hijau gelap dengan aksen emas. Pastikan folder `assets` ikut diunggah ke GitHub Pages bersama `index.html`.
