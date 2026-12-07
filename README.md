# Anyaman Semesta — Versi 10

Aplikasi belajar interaktif berbasis web yang menjadikan motif tekstil dan ragam hias Sulawesi Selatan sebagai pintu masuk ke matematika: pola, simetri, refleksi, rotasi, translasi, dan dilatasi. Aplikasi ini dijalankan di VS Code melalui Live Server. Pembungkusan menjadi APK Android belum dilakukan.

## Isi aplikasi

- **Ruang Belajar**: enam bab materi dari buku Anyaman Semesta, lengkap dengan aktivitas dan rujukan.
- **Galeri Motif**: sembilan motif Sulawesi Selatan dengan cerita budaya, pertanyaan matematika, dan foto nyata (lihat bagian Galeri Foto).
- **Studio Kreasi**: eksplorasi pola dengan rotasi, refleksi, translasi, dan dilatasi. Foto motif dapat dipakai sebagai unit pola dan disimpan sebagai PNG.
- **Game**: kuis, pasangan istilah, tebak transformasi, pengubinan, dan urutan langkah GeoGebra.
- **Glosarium**, **Referensi**, dan **Tentang Aplikasi**.

## Menjalankan di VS Code

1. Ekstrak file ZIP ke folder yang mudah ditemukan.
2. Buka folder tersebut di VS Code.
3. Pasang ekstensi **Live Server**, lalu klik kanan `index.html` dan pilih **Open with Live Server**.

Jalankan melalui Live Server, bukan dengan membuka `index.html` langsung. Foto galeri dimuat dari internet, dan sebagian browser membatasi skrip serta penyimpanan lokal saat dibuka dari `file://`.

## Galeri Foto

Galeri menampilkan foto nyata, bukan gambar buatan aplikasi. Foto dicari dengan urutan berikut:

1. **Foto kurasi.** Foto yang Anda pilih sendiri dan sudah diperiksa lisensinya. Disimpan di `curated-photos.js`.
2. **Wikimedia Commons.** Dicari otomatis berdasarkan nama motif. Foto hanya dipakai jika judulnya memuat kata khas dari nama motif. Judul, lisensi, dan pencipta ditampilkan di bawah foto.
3. **Tidak ditemukan.** Kartu menampilkan "Foto belum ditemukan" dan tombol **Google Images** untuk mencari sendiri. Aplikasi tidak menampilkan gambar pengganti.

### Mengapa tidak ada pencarian Google Images otomatis

Google tidak menyediakan jalur resmi bagi pengembang baru untuk mengambil hasil Google Images. Custom Search JSON API, yang dulu dapat dipakai untuk pencarian gambar, tidak tersedia untuk pelanggan baru dan dijadwalkan dihentikan pada 1 Januari 2027. Mengambil hasil langsung dari halaman Google Images bertentangan dengan ketentuan layanan Google, sehingga tidak dilakukan di aplikasi ini.

### Menambahkan foto dari Google Images (kurasi)

1. Pada kartu motif, tekan **Google Images**, lalu pilih foto yang sesuai dengan nama motif.
2. Buka halaman sumber foto tersebut dan periksa lisensi serta izin pemakaiannya. Foto di Google Images umumnya dilindungi hak cipta, jadi hanya tambahkan foto yang memang boleh digunakan.
3. Buka `curated-photos.js` dan isi entri untuk motif tersebut:
   - `url`: klik kanan foto, lalu pilih **Salin alamat gambar**
   - `pageUrl`: alamat halaman sumbernya
   - `title`, `license`, `author`: sesuai keterangan di sumber
4. Kunci entri harus sama persis dengan nama motif di `script.js`, termasuk tanda kutip seperti `Pa’tedong`.
5. Simpan, lalu muat ulang halaman Live Server.

Foto kurasi dimuat langsung dari situs asalnya. Situs tersebut dapat mengubah atau menghapus gambarnya, dan sebagian situs memblokir pemuatan dari luar. Jika gagal dimuat, aplikasi mencoba mencarinya di Wikimedia Commons.

### Hak cipta dan keterbatasan

- Setiap foto Commons memiliki lisensinya sendiri. Periksa halaman sumbernya sebelum menerbitkan atau mengutip.
- Pencocokan nama tidak membuktikan bahwa suatu foto menggambarkan motif yang tepat. Periksa juga keterangan motif dengan sumber budayanya.
- Sebelum aplikasi dibagikan luas atau dipublikasikan, termasuk sebagai APK, pastikan setiap foto yang dipakai memiliki izin yang jelas dan cantumkan atribusinya.

### Cache dan batas permintaan

Hasil pencarian Commons disimpan di perangkat selama 30 hari jika foto ditemukan, atau 1 hari jika tidak. Pencarian berjalan maksimal tiga sekaligus. Tombol **Coba lagi** memaksa pencarian ulang.

## Perbaikan pada Versi 10

- Antrean foto sekarang berjalan saat halaman galeri dibuka. Sebelumnya antrean dijalankan sebelum kartu dibuat, sehingga foto tidak pernah dimuat.
- Tombol **Studio** pada kartu galeri kembali berfungsi. Sebelumnya klik pada tombol tersebut dihentikan oleh kode lain.
- Sketsa SVG buatan aplikasi dihapus dari galeri, dan folder `assets/gallery/` tidak lagi dipakai.
- Kode galeri dipindahkan ke `gallery.js` agar lebih mudah dirawat.
- Judul di manifest disamakan dengan judul aplikasi: "Menyibak Simetri dan Tauhid".
- Navigasi halaman tidak lagi terpicu dua kali.
- Referensi menambahkan Wikimedia Commons sebagai sumber foto.

## Catatan tentang katalog motif

README versi sebelumnya menyebut galeri berisi 142 entri. Kode yang dikirim sebenarnya hanya memuat 9 motif Sulawesi Selatan, sesuai cakupan buku. Katalog se-Indonesia dengan sekitar 134 entri masih tersimpan di riwayat git (commit `7a84475`) jika suatu saat ingin dipulihkan.

## Struktur proyek

```
index.html            halaman utama
style.css             tampilan
script.js             materi, studio, game, glosarium, referensi, tentang
gallery.js            galeri motif dan pemuatan foto
curated-photos.js     foto kurasi (diisi sendiri)
manifest.webmanifest  pengaturan web app
assets/               logo, sampul, ikon, dan musik
```

## Pengujian

- Sintaks `script.js`, `gallery.js`, dan `curated-photos.js` diperiksa dengan `node --check`.
- Aplikasi diuji di Chromium: seluruh halaman dibuka tanpa error, pencarian galeri, modal detail, tombol Studio, foto kurasi, pemuatan dari Commons, kondisi offline, dan tombol Coba lagi.
- Respons Wikimedia dalam pengujian disimulasikan, karena pengujian tidak dijalankan dengan koneksi internet nyata. Belum diuji di perangkat Android.

## Langkah berikutnya

Setelah galeri diuji dengan koneksi internet dan kurasi foto selesai, aplikasi dapat dibungkus menjadi APK dengan Capacitor atau WebView Android. Foto dari web memerlukan internet. Jika ingin galeri tetap berfungsi tanpa internet, unduh foto yang izinnya jelas dan simpan di folder `assets/`.
