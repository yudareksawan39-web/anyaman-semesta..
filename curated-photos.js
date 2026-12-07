/* ==========================================================================
   Foto kurasi untuk Galeri Motif.

   Cara menambahkan foto dari Google Images:
   1. Buka kartu motif, tekan "Google Images", lalu pilih foto yang sesuai.
   2. Buka halaman sumber foto dan periksa lisensi serta izin pemakaiannya.
      Foto dari Google Images umumnya tidak berlisensi terbuka; hanya
      tambahkan foto yang boleh Anda gunakan untuk tujuan aplikasi ini.
   3. Klik kanan foto > "Salin alamat gambar" untuk url, dan salin alamat
      halaman sumbernya untuk pageUrl.
   4. Isi title, license, dan author sesuai sumber.
   5. Kunci harus sama persis dengan nama motif di script.js.

   Biarkan kosong jika belum ada foto yang sudah diperiksa. Aplikasi lalu
   mencoba Wikimedia Commons, dan jika tidak ada yang cocok, kartu
   menampilkan statusnya tanpa gambar pengganti.
   ========================================================================== */

window.ANYAMAN_FOTO_KURASI = {
  // Contoh:
  // 'Paqbarre Allo': [
  //   {
  //     url: 'https://contoh.org/foto-paqbarre-allo.jpg',
  //     pageUrl: 'https://contoh.org/halaman-foto',
  //     title: 'Judul foto dari sumbernya',
  //     license: 'CC BY-SA 4.0',
  //     author: 'Nama fotografer'
  //   }
  // ],
};
