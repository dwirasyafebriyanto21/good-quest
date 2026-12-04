# GoodQuest

GoodQuest adalah prototipe katalog game statis berbahasa Indonesia. Katalog
bisa dijelajahi tanpa akun, keranjang tetap lokal di browser, dan pustaka demo
disimpan per akun di Supabase. Checkout hanya simulasi: tidak ada pembayaran
atau unduhan game.

## Menyiapkan Supabase

1. Buat proyek Supabase dan jalankan
   `supabase/migrations/20261204233700_user_library.sql` melalui SQL Editor.
   Migrasi membuat `user_library` dengan Row Level Security untuk membatasi
   baca dan penambahan data berdasarkan `auth.uid()`.
2. Salin `.env.example` sebagai acuan. Untuk deployment Vercel, atur
   `SUPABASE_URL` dan `SUPABASE_ANON_KEY` di **Project Settings → Environment
   Variables**, lalu jalankan deployment baru. Untuk build lokal, isi kedua
   variabel pada environment sebelum menjalankan `npm run build`.
3. Nilai yang digunakan frontend hanya URL proyek dan anon/publishable key
   Supabase. Keduanya memang terlihat di browser; jangan pernah mengatur
   `service_role` atau secret key sebagai variabel frontend.
4. Sesuaikan URL situs pada pengaturan Supabase Auth **Site URL** dan
   **Redirect URLs**. Atur konfirmasi email sesuai kebutuhan. Jika Supabase
   belum dikonfigurasi, katalog tetap dapat dijelajahi, sedangkan autentikasi
   dan pustaka memberi tahu bahwa konfigurasi belum tersedia.

Build statis menyalin situs ke `dist/` dan menghasilkan `supabase-config.js`
dari variabel environment. `dist/` diabaikan Git; tidak ada URL proyek atau key
riil yang disimpan di repository. `vercel.json` mengarahkan Vercel ke build ini.

## Arsitektur

Diagram, alur login dan pustaka demo, serta narasi singkat untuk video ada di
[docs/arsitektur.md](docs/arsitektur.md).
