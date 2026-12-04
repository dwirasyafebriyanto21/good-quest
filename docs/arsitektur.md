# Arsitektur GoodQuest

## Blueprint saat ini

```mermaid
flowchart LR
  User["Pengguna"] <--> Browser["Browser<br/>GoodQuest HTML/CSS/JS<br/>Keranjang: localStorage"]
  Browser -->|"HTTPS: minta halaman"| Vercel["Vercel Static Hosting<br/>CDN/cache untuk file statis"]
  Vercel -->|"HTML, CSS, JS, aset"| Browser
  Browser -->|"Supabase JS SDK + HTTPS"| Auth["Supabase Auth<br/>Daftar, masuk, sesi"]
  Auth <-->|"identitas dan sesi"| AuthDB[("PostgreSQL<br/>auth.users")]
  Browser -->|"Data API + JWT pengguna<br/>select / upsert pustaka demo"| API["Supabase Data API"]
  API --> RLS["Row Level Security<br/>auth.uid() = user_id"]
  RLS <--> Library[("PostgreSQL<br/>public.user_library")]
  API -->|"hasil dibatasi RLS"| Browser
  Browser -->|"gambar katalog"| ImageCDN["CDN gambar pihak ketiga<br/>saat ini: aset Steam"]
```

GoodQuest adalah situs statis: browser berbicara langsung ke Supabase melalui
SDK dan HTTPS. Tidak ada server API khusus di repository ini. URL proyek dan
anon/publishable key adalah konfigurasi publik untuk browser; JWT sesi dipakai
untuk permintaan pengguna dan RLS membatasi baris pustaka. Keranjang tetap
disimpan lokal di browser. Vercel mengirim aset statis melalui CDN; permintaan
data Supabase tidak melewati atau menggunakan cache Vercel.

## Contoh alur login dan pustaka demo

```mermaid
sequenceDiagram
  actor P as Pengguna
  participant B as Browser GoodQuest
  participant A as Supabase Auth
  participant D as Supabase Data API
  participant DB as PostgreSQL + RLS
  P->>B: Isi email dan kata sandi
  B->>A: signInWithPassword melalui HTTPS
  A->>DB: Validasi identitas di auth.users
  DB-->>A: Hasil validasi
  A-->>B: Sesi dan JWT pengguna
  B->>D: GET pustaka dengan JWT
  D->>DB: SELECT game_id
  DB->>DB: Terapkan auth.uid() = user_id
  DB-->>B: Hanya game milik pengguna
  P->>B: Selesaikan checkout demo
  B->>D: UPSERT game_id + user_id dengan JWT
  D->>DB: INSERT demo ke public.user_library
  DB->>DB: RLS memeriksa pemilik baris
  DB-->>B: Hasil simpan
  B-->>P: Perbarui pustaka dan tampilkan konfirmasi demo
```

Saat daftar, Supabase dapat meminta konfirmasi email sesuai pengaturan proyek.
Setelah masuk, browser membaca `user_library`; RLS mengembalikan hanya baris
dengan `user_id` yang sama dengan `auth.uid()`. Checkout demo menambahkan
baris kepemilikan demo ke pustaka akun. Ini bukan pesanan berbayar: tidak ada
payment gateway, verifikasi pembayaran, atau unduhan game. Kebijakan insert
mengizinkan pengguna menambahkan kepemilikan demo untuk dirinya sendiri,
sehingga tabel ini tidak boleh digunakan sebagai bukti entitlement berbayar.

## Catatan untuk video dan batas produksi

**Narasi singkat:** “Pengguna membuka GoodQuest yang dikirim Vercel CDN ke
browser. Browser menangani katalog dan keranjang lokal. Untuk login, browser
mengirim kredensial melalui HTTPS ke Supabase Auth dan menerima sesi. Saat
membuka pustaka atau menyelesaikan checkout demo, browser memanggil Supabase
Data API dengan JWT; PostgreSQL menerapkan RLS berdasarkan `auth.uid()`, lalu
mengirim hanya data milik pengguna kembali ke browser. Checkout di prototipe
ini hanya simulasi, bukan pembayaran atau unduhan.”

CDN/cache Vercel membantu distribusi file situs statis dan gambar katalog
berasal dari CDN pihak ketiga. Skalabilitas data mengikuti kuota dan kapasitas
Supabase yang dipilih; beban API, batas koneksi database, rate limit, serta
pengiriman email autentikasi tetap menjadi batas operasional. Bila Supabase
atau jaringan gagal, katalog dan keranjang lokal masih dapat digunakan, tetapi
login, pustaka tersimpan, dan checkout demo tidak tersedia. Bila CDN gambar
gagal, ilustrasi eksternal dapat hilang. Produksi yang menjual game sungguhan
memerlukan backend tepercaya untuk memvalidasi pembayaran dan menerbitkan
entitlement; komponen itu belum ada di aplikasi ini.
