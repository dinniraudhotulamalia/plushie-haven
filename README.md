# Plushie Haven 🧸

Aplikasi full-stack UMKM toko boneka: **Next.js (App Router) + TypeScript + Tailwind CSS + PostgreSQL**, siap di-deploy ke **Vercel Hobby**.

## Struktur folder

```
plushie-haven/
├── .env.example
├── .gitignore
├── package.json
├── tsconfig.json
├── next.config.mjs
├── postcss.config.mjs
├── tailwind.config.ts
└── src/
    ├── lib/db.ts                  # koneksi pg, auto-init tabel + seed
    ├── app/
    │   ├── layout.tsx
    │   ├── globals.css
    │   ├── page.tsx               # halaman utama (server component)
    │   ├── health/route.ts        # GET /health
    │   └── api/products/route.ts  # GET & POST /api/products
    └── components/
        ├── Navbar.tsx
        ├── Hero.tsx               # pemilih 6 tema interaktif
        ├── ProductCatalog.tsx
        ├── ProductForm.tsx
        ├── Reviews.tsx
        └── Footer.tsx             # isi NAMA & NIM di sini
```

## Jalankan lokal

1. `npm install`
2. `cp .env.example .env.local`, lalu isi `DATABASE_URL` dengan connection string Postgres (Neon/Supabase).
3. Buka `src/components/Footer.tsx` dan ganti `NAMA_MAHASISWA` dan `NIM`.
4. `npm run dev`, lalu buka http://localhost:3000
5. Cek koneksi di http://localhost:3000/health

Tabel `products` dibuat otomatis beserta 6 data awal saat halaman/API pertama kali diakses.

## Deploy ke Vercel + Neon/Supabase

1. Push proyek ke GitHub (`.env.local` sudah ada di `.gitignore`).
2. Di Vercel: **Add New → Project**, impor repo tersebut.
3. Buat database: tab **Storage → Marketplace → Neon** (atau Supabase), lalu hubungkan ke project.
   Vercel otomatis menambah env var seperti `DATABASE_URL` / `POSTGRES_URL`.
   Jika tidak, tambahkan manual di **Settings → Environment Variables** (`DATABASE_URL`).
4. Klik **Deploy** (atau **Redeploy** setelah env var ditambahkan).
5. Verifikasi `https://<domain-kamu>.vercel.app/health` mengembalikan `{"status":"ok","database":"connected",...}`.

Tips: untuk Supabase pakai connection string **pooler** (port 6543) agar aman untuk serverless.
