# Photo Output Template

Antarmuka untuk menulis prompt dan melihat gambar hasil. Mode demo memakai ilustrasi lokal yang sama pada setiap permintaan, sehingga alur bisa dicoba tanpa akun penyedia.

![Panel hasil yang menampilkan ilustrasi contoh lokal](docs/preview.webp)

## Coba mode demo

1. Pasang Node.js 22 atau lebih baru, lalu klon repo dan buka foldernya.
2. Jalankan `node server.mjs` dan buka [http://127.0.0.1:8080](http://127.0.0.1:8080).
3. Isi prompt dan tekan **Buat foto**. Panel hasil menampilkan ilustrasi contoh dengan label demo.

## Hubungkan penyedia foto

1. Salin `.env.example` ke `.env`. Isi `PHOTO_PROVIDER_URL` dengan endpoint HTTPS yang kamu kelola. Isi `PHOTO_PROVIDER_TOKEN` jika endpoint memakai Bearer token.
2. Jalankan `node --env-file=.env server.mjs`. Server meneruskan POST JSON dengan kolom `prompt`.
3. Endpoint harus mengembalikan JSON seperti `{"image":"data:image/webp;base64,..."}` dengan data gambar yang valid. Format PNG, JPEG, dan WebP didukung. Adaptasikan `server.mjs` jika kontrak penyedia berbeda.
4. Isi `PORT` jika ingin memakai port selain 8080. Simpan `.env` secara lokal. Aplikasi berjalan di loopback dan memerlukan autentikasi serta pembatasan permintaan untuk penggunaan publik.
