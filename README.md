# LabLoan — Sistem Peminjaman Alat Laboratorium

Aplikasi full-stack **LabLoan** yang terdiri dari **Front-End (React + Vite)** dan **Back-End (Node.js + Express)** yang berkomunikasi menggunakan **protokol HTTP (REST API)**.

## Struktur Proyek

```text
week11/
├── backend/                     # Express HTTP REST API (port 5000)
│   ├── data/
│   │   └── db.json              # Data awal & penyimpanan JSON lokal
│   ├── src/
│   │   ├── middleware/
│   │   │   └── auth.js          # Middleware autentikasi JWT
│   │   ├── routes/
│   │   │   ├── auth.js          # Login, register, dan profil sesi
│   │   │   ├── borrowers.js     # CRUD daftar peminjam
│   │   │   ├── dashboard.js     # Statistik ringkasan & tren
│   │   │   ├── loans.js         # Transaksi peminjaman & pengembalian
│   │   │   └── tools.js         # CRUD daftar alat
│   │   └── db.js                # Utilitas baca/tulis database JSON
│   ├── package.json
│   ├── server.js
│   └── vercel.json              # Konfigurasi deploy Express ke Vercel
├── frontend/                    # React + Vite SPA (port 5173)
│   ├── src/
│   │   ├── api/
│   │   │   └── httpClient.js    # HTTP client (fetch) ke REST API
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx     # Halaman Login & Register
│   │   │   ├── BorrowersPage.jsx# Halaman Daftar Peminjam
│   │   │   ├── DashboardPage.jsx# Halaman Dashboard Ringkasan
│   │   │   ├── LoansPage.jsx    # Halaman Transaksi Peminjaman
│   │   │   ├── OverduePage.jsx  # Halaman Monitoring Keterlambatan
│   │   │   ├── ProfilePage.jsx  # Halaman Profil Anggota Kelompok (/profil)
│   │   │   └── ToolsPage.jsx    # Halaman Daftar Alat
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── vercel.json              # Rewrite SPA agar route /profil aktif di Vercel
│   └── vite.config.js
├── .gitignore
└── README.md
```

## Cara Menjalankan Secara Lokal

### 1. Jalankan Back-End (HTTP Server)
```bash
cd backend
npm install
npm start
```
Server berjalan di `http://localhost:5000`.

### 2. Jalankan Front-End
Buka terminal baru:
```bash
cd frontend
npm install
npm run dev
```
Aplikasi web berjalan di `http://localhost:5173` (halaman profil kelompok tersedia di `http://localhost:5173/profil`).

### Akun Demo Default
- **Email:** `admin@labloan.id`
- **Password:** `admin123`
*(Atau daftar akun baru melalui halaman Register)*

## Endpoint HTTP REST API (`/api`)

| Method | Endpoint | Deskripsi |
| :--- | :--- | :--- |
| `GET` | `/api/health` | Cek status server HTTP |
| `POST` | `/api/auth/register` | Registrasi akun baru |
| `POST` | `/api/auth/login` | Login & mendapatkan JWT token |
| `GET` | `/api/auth/me` | Data user yang sedang login |
| `GET` | `/api/dashboard` | Ringkasan statistik, tren, dan peminjaman terbaru |
| `GET` | `/api/tools` | Daftar alat (mendukung `?q=` dan `?category=`) |
| `POST` | `/api/tools` | Tambah alat baru |
| `PUT` | `/api/tools/:id` | Ubah data alat |
| `DELETE` | `/api/tools/:id` | Hapus alat |
| `GET` | `/api/borrowers` | Daftar peminjam |
| `POST` | `/api/borrowers` | Tambah peminjam |
| `PUT` | `/api/borrowers/:id` | Ubah data peminjam |
| `DELETE` | `/api/borrowers/:id` | Hapus peminjam |
| `GET` | `/api/loans` | Riwayat peminjaman & filter status |
| `POST` | `/api/loans` | Catat peminjaman baru |
| `PATCH` | `/api/loans/:id/return` | Proses pengembalian alat |
