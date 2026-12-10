# Photo Output Template

Ruang kerja foto dengan input prompt dan layar hasil kosong. Foto dibuat oleh penyedia yang Anda konfigurasi.

## Menjalankan

Node.js 20+. Jalankan node server.mjs, lalu buka http://127.0.0.1:8080.

## Konfigurasi

Atur PHOTO_PROVIDER_URL ke endpoint HTTPS. Simpan token (opsional) di PHOTO_PROVIDER_TOKEN. Endpoint menerima JSON dengan field prompt dan mengembalikan field image berupa data URI PNG, JPEG, atau WebP. Jalankan di jaringan privat atau tambahkan autentikasi dan batas permintaan sebelum membuka ke publik.

## Contoh penggunaan

1. Buat .env dengan PHOTO_PROVIDER_URL dan, bila diperlukan, PHOTO_PROVIDER_TOKEN. Jalankan node --env-file=.env server.mjs.
2. Endpoint penyedia menerima POST dengan JSON {"prompt":"Pemandangan pegunungan"}.
3. Penyedia mengembalikan {"image":"data:image/png;base64,..."} dengan gambar asli. Bentuk respons penyedia yang berbeda perlu diadaptasi di server.mjs.
4. Buka UI, isi prompt, lalu klik Buat foto. Saat penyedia belum dikonfigurasi, UI menampilkan pesan koneksi yang jelas.

## Hosting

Node.js diperlukan untuk menyimpan token penyedia dan meneruskan permintaan. Untuk hosting eksternal, letakkan proses di belakang proxy HTTPS dengan autentikasi dan pembatasan permintaan. Static hosting dapat dipakai untuk pratinjau tampilan saja.
