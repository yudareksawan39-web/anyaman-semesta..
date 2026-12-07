<<<<<<< HEAD
# Anyaman Semesta — Versi 10

Aplikasi belajar interaktif berbasis web yang menjadikan motif tekstil dan ragam hias Sulawesi Selatan sebagai pintu masuk ke matematika: pola, simetri, refleksi, rotasi, translasi, dan dilatasi. Aplikasi ini dijalankan di VS Code melalui Live Server. Pembungkusan menjadi APK Android belum dilakukan.

## Isi aplikasi

- **Ruang Belajar**: enam bab materi dari buku Anyaman Semesta, lengkap dengan aktivitas dan rujukan.
- **Galeri Motif**: sembilan motif Sulawesi Selatan dengan cerita budaya, pertanyaan matematika, dan foto nyata (lihat bagian Galeri Foto).
- **Studio Kreasi**: eksplorasi pola dengan rotasi, refleksi, translasi, dan dilatasi. Foto motif dapat dipakai sebagai unit pola dan disimpan sebagai PNG.
=======
# Anyaman Semesta — Versi 11

Aplikasi belajar interaktif berbasis web yang menjadikan motif tekstil dan ragam hias Sulawesi Selatan sebagai pintu masuk ke matematika: simetri, refleksi, rotasi, translasi, dan dilatasi. Aplikasi ini dijalankan di VS Code melalui Live Server.

## Isi aplikasi

- **Ruang Belajar**: enam bab materi dari buku Anyaman Semesta, dengan aktivitas dan rujukan.
- **Galeri Motif**: sembilan motif Sulawesi Selatan dengan gambar dari web, cerita budaya, dan pertanyaan matematika.
- **Studio Kreasi**: merancang pola dari satu unit dalam dua mode (rosette dan ubin), dengan analisis transformasinya.
>>>>>>> 8cf3e54 (Update aplikasi dan perbaikan fitur)
- **Game**: kuis, pasangan istilah, tebak transformasi, pengubinan, dan urutan langkah GeoGebra.
- **Glosarium**, **Referensi**, dan **Tentang Aplikasi**.

## Menjalankan di VS Code

1. Ekstrak file ZIP ke folder yang mudah ditemukan.
2. Buka folder tersebut di VS Code.
3. Pasang ekstensi **Live Server**, lalu klik kanan `index.html` dan pilih **Open with Live Server**.

<<<<<<< HEAD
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
=======
Jalankan melalui Live Server, bukan dengan membuka `index.html` langsung. Gambar galeri dimuat dari internet.

## Galeri Motif: gambar dari web

Setiap motif menampilkan gambar dari dua sumber web:

1. **Foto kurasi** (`curated-photos.js`). Gambar yang sudah diperiksa, dengan sumber dan tautan halaman asalnya. Saat ini berisi gambar motif dari **iWareBatik** untuk Paqbarre Allo, Aksara Lontara, La Galigo, dan Tongkonan, serta beberapa gambar terkait.
2. **Wikimedia Commons**. Aplikasi mencari berkas gambar berdasarkan nama motif. Setiap hasil diberi label:
   - **cocok**: judul berkasnya memuat kata khas motif (misalnya "tedong" untuk Pa’tedong).
   - **terkait**: gambar dengan tema yang sama (misalnya ukiran Toraja), tetapi bukan motif itu secara khusus.

Gambar utama ditentukan dengan urutan: foto kurasi yang cocok, lalu hasil Commons yang cocok, lalu foto terkait. Di bawah foto utama ada deretan thumbnail. Klik thumbnail untuk memilih foto lain; pilihan Anda disimpan di perangkat.

Di bagian atas galeri ada status yang menyebutkan berapa motif sudah bergambar. Jika Wikimedia Commons tidak dapat dihubungi, status akan menjelaskannya. Jika suatu gambar gagal dimuat, aplikasi otomatis mencoba kandidat berikutnya. Tombol **Coba lagi** mengulang pencarian untuk motif tersebut.

### Menambahkan foto sendiri

Buka `curated-photos.js` dan tambahkan entri pada kunci dengan nama motif yang sama persis (termasuk tanda kutip seperti `Pa’tedong`):

- `url`: alamat gambar langsung (klik kanan gambar, lalu **Salin alamat gambar**), atau
- `commonsFile`: judul berkas di Wikimedia Commons, misalnya `"File:Nama berkas.jpg"`. Aplikasi mengambil alamat gambar dan lisensinya sendiri.
- `pageUrl`, `title`, `license`, `author`, `sumber`, dan `match` (`"cocok"` atau `"terkait"`).

Tambahkan hanya gambar yang izinnya jelas.

### Catatan hak cipta

- Situs iWareBatik menyatakan bahwa gambarnya boleh dipakai dengan merujuk ke situs asal. Aplikasi menampilkan sumber dan tautan halaman asal untuk setiap gambar iWareBatik. Pertahankan atribusi ini.
- Setiap berkas Commons memiliki lisensinya sendiri. Lisensi dan pencipta ditampilkan di bawah foto. Periksa halaman sumbernya sebelum menerbitkan atau mengutip.
- Pencocokan judul tidak membuktikan keaslian budaya suatu gambar. Periksa keterangan motif dengan sumber budayanya.
- Sebelum aplikasi dibagikan luas atau dibungkus menjadi APK, pastikan setiap gambar memiliki izin yang jelas.

## Studio Kreasi

**Mode rosette** menyusun unit secara melingkar di sekitar pusat. Parameter yang tersedia:
- jumlah unit dan jarak dari pusat;
- putaran unit sendiri (berbeda dari putaran seluruh pola);
- pencerminan unit ganjil terhadap garis radialnya, yang menghasilkan pola bergantian.

Analisis menjelaskan sudut antarunit (360° dibagi jumlah unit) dan jenis simetri yang terbentuk.

**Mode ubin** mengisi kisi persegi dengan transformasi berikut:
- **Translasi**: semua unit sama arah.
- **Refleksi**: kolom ganjil adalah pencerminan kolom sebelahnya terhadap garis batas ubin.
- **Rotasi 180°**: petak ganjil diputar 180° terhadap pusatnya.
- **Geser setengah**: baris ganjil digeser setengah ubin.

Analisis menampilkan vektor translasi dasar, misalnya (130, 0) dan (0, 130).

Unit dasar dapat berupa bunga, belah ketupat, gelombang, bintang, lingkaran, sirip (asimetris, sehingga pencerminan terlihat jelas), atau foto motif dari galeri.

Fitur lainnya:
- **Batalkan dan Ulangi** untuk setiap perubahan parameter.
- **Acak** untuk menghasilkan kombinasi baru.
- **Contoh cepat** untuk memulai dari pola yang sudah disiapkan.
- **Garis bantu**: kisi, garis radial, dan batas ubin.
- **Simpan karya**: menyimpan rancangan beserta pratinjaunya. Karya dapat dibuka kembali atau dihapus dari daftar **Karya saya**.
- **Unduh PNG**. Jika unit berasal dari gambar yang tidak mengizinkan akses lintas-situs, ekspor PNG dinonaktifkan dan aplikasi menjelaskan alasannya.

## Perbaikan pada Versi 11

- Galeri menampilkan gambar dari web untuk motif yang memiliki sumbernya. Sebelumnya pencocokan terlalu ketat sehingga hampir semua kartu kosong.
- Setiap kandidat gambar diberi label cocok atau terkait, dan pengguna dapat memilih gambar lain.
- Status pemuatan galeri menjelaskan jumlah motif yang sudah bergambar dan penyebab gambar yang belum tampil.
- Slider putar pada Studio sebelumnya tidak mengubah gambar. Sekarang berfungsi.
- Studio ditulis ulang dengan mode ubin, pencerminan yang benar, undo/redo, karya tersimpan, dan ekspor PNG.
- Kanvas yang pernah menampilkan gambar tanpa izin lintas-situs sekarang diganti sebelum digambar ulang, sehingga ekspor PNG tidak ikut gagal untuk gambar lain.
- Gambar yang tidak mengizinkan akses lintas-situs terdeteksi langsung, bukan dari perkiraan.
>>>>>>> 8cf3e54 (Update aplikasi dan perbaikan fitur)

## Struktur proyek

```
index.html            halaman utama
style.css             tampilan
<<<<<<< HEAD
script.js             materi, studio, game, glosarium, referensi, tentang
gallery.js            galeri motif dan pemuatan foto
curated-photos.js     foto kurasi (diisi sendiri)
=======
script.js             materi, game, glosarium, referensi, tentang, dan navigasi
gallery.js            galeri motif, kandidat gambar, dan pemilih foto
studio.js             Studio Kreasi (rosette, ubin, undo, karya, ekspor)
curated-photos.js     foto kurasi (iWareBatik dan Commons, serta tambahan sendiri)
>>>>>>> 8cf3e54 (Update aplikasi dan perbaikan fitur)
manifest.webmanifest  pengaturan web app
assets/               logo, sampul, ikon, dan musik
```

## Pengujian

<<<<<<< HEAD
- Sintaks `script.js`, `gallery.js`, dan `curated-photos.js` diperiksa dengan `node --check`.
- Aplikasi diuji di Chromium: seluruh halaman dibuka tanpa error, pencarian galeri, modal detail, tombol Studio, foto kurasi, pemuatan dari Commons, kondisi offline, dan tombol Coba lagi.
- Respons Wikimedia dalam pengujian disimulasikan, karena pengujian tidak dijalankan dengan koneksi internet nyata. Belum diuji di perangkat Android.

## Langkah berikutnya

Setelah galeri diuji dengan koneksi internet dan kurasi foto selesai, aplikasi dapat dibungkus menjadi APK dengan Capacitor atau WebView Android. Foto dari web memerlukan internet. Jika ingin galeri tetap berfungsi tanpa internet, unduh foto yang izinnya jelas dan simpan di folder `assets/`.
=======
- Sintaks `script.js`, `gallery.js`, `studio.js`, dan `curated-photos.js` diperiksa dengan `node --check`.
- Aplikasi diuji di Chromium dengan 48 pemeriksaan, meliputi:
  - galeri dengan gambar dari kurasi dan Commons, label cocok dan terkait, pemilihan thumbnail, dan modal;
  - gambar yang rusak beralih ke kandidat berikutnya;
  - kondisi offline dengan status yang jelas dan tombol Coba lagi;
  - Studio: parameter, mode ubin, undo/redo, contoh, acak, simpan dan buka karya, persistensi setelah muat ulang, dan ekspor PNG;
  - deteksi gambar lintas-situs tanpa izin, memakai server kedua di port terpisah.
- Respons Wikimedia dalam pengujian disimulasikan karena lingkungan pengujian tidak memiliki akses internet. Gambar motif iWareBatik dalam pengujian juga diganti dengan berkas lokal. Pemeriksaan ini tidak membuktikan bahwa tautan langsung di internet masih aktif.

## Batasan

- Hanya empat motif yang memiliki gambar khusus dari iWareBatik. Motif lain bergantung pada hasil Commons, yang bisa jadi hanya menghasilkan gambar terkait atau tidak ada sama sekali. Tambahkan foto kurasi untuk motif tersebut.
- Google Images tidak memiliki jalur resmi yang tersedia untuk pengembang baru. Tombol **Google Images** tetap disediakan untuk pencarian manual.
- Belum diuji di perangkat Android.

## Langkah berikutnya

Setelah gambar dan Studio diuji dengan koneksi internet, aplikasi dapat dibungkus menjadi APK dengan Capacitor atau WebView Android. Jika ingin galeri tetap berfungsi tanpa internet, unduh gambar yang izinnya jelas dan simpan di folder `assets/`.
>>>>>>> 8cf3e54 (Update aplikasi dan perbaikan fitur)
