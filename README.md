Nama: Irsyad Sasmoyo Pramudito
NIM: 103082400030
Kelas: SE-07-01
Mata Kuliah: Pemrograman Web
Tugas Modul 10

## Deskripsi Aplikasi

Sistem Pengelolaan Data Mahasiswa merupakan
aplikasi berbasis web yang menggunakan NestJS
sebagai backend REST API, React sebagai frontend,
PostgreSQL sebagai database, dan Prisma sebagai ORM.

Aplikasi mendukung operasi CRUD mahasiswa dengan
penyimpanan data secara permanen.

## Teknologi

- NestJS
- TypeScript
- React
- Vite
- PostgreSQL
- Prisma ORM 6.19.0 (segaja tidak update ke ver 7 keatas)

## Fitur

- Menambahkan mahasiswa
- Menampilkan seluruh mahasiswa
- Menampilkan mahasiswa berdasarkan ID
- Mengubah data mahasiswa
- Menghapus mahasiswa
- Filter program studi
- Statistik jumlah mahasiswa
- Validasi input
- Penanganan error P2025
- Tampilan responsive

## Setup Database

Buat database PostgreSQL bernama kampus.

Salin backend/.env.example menjadi backend/.env,
kemudian sesuaikan password PostgreSQL.

## Menjalankan Backend

```bash
cd backend
npm install
npx prisma migrate dev
npx prisma generate
npm run start:dev
```

Backend berjalan pada http://localhost:3000.

## Menjalankan Frontend

```bash
cd frontend
npm install
npm run dev -- --port 5173 --strictPort
```

Frontend berjalan pada http://localhost:5173.

## Prisma Studio

```bash
cd backend
npx prisma studio
```

Prisma Studio berjalan pada http://localhost:5555.

## REST API

| GET | /students | Semua mahasiswa |
| GET | /students/:id | Mahasiswa by id |
| POST | /students | Tambah mahasiswa |
| PATCH | /students/:id | Edit mahasiswa |
| DELETE | /students/:id | Hapus mahasiswa |

## CORS

REST client tidak menerapkan Same-Origin Policy
seperti browser. Browser membatasi akses antar-origin
sehingga frontend pada port 5173 tidak dapat
mengakses backend pada port 3000 tanpa izin CORS.

CORS diaktifkan pada main.ts agar frontend dapat
mengakses REST API.

## Dokumentasi

Seluruh screenshot tahapan pengerjaan tersedia
pada folder [docs/screenshots](docs/screenshots).

## Referensi

- https://docs.nestjs.com/
- https://www.prisma.io/docs
- https://www.postgresql.org/docs/
- https://nodejs.org/docs/
- https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS