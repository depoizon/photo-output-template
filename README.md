# Photo Output Template

Ruang kerja foto dengan input prompt dan layar hasil kosong. Foto dibuat oleh penyedia yang Anda konfigurasi.

## Menjalankan

Node.js 20+. Jalankan node server.mjs, lalu buka http://127.0.0.1:8080.

## Konfigurasi

Atur PHOTO_PROVIDER_URL ke endpoint HTTPS. Simpan token (opsional) di PHOTO_PROVIDER_TOKEN. Endpoint menerima JSON dengan field prompt dan mengembalikan field image berupa data URI PNG, JPEG, atau WebP. Jalankan di jaringan privat atau tambahkan autentikasi dan batas permintaan sebelum membuka ke publik.
