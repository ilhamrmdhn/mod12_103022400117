# Task Manager — Proyek Baseline Modul 12

> Dipakai oleh **semua mahasiswa** untuk TP dan Jurnal Modul 12.
> Proyek ini setara dengan kondisi **akhir Modul 11**: CRUD Task dan auth register/login sudah jalan,
> tapi **belum dioptimasi** — belum ada `select`, pagination, index, atau cache. Itulah yang akan Anda
> tambahkan sendiri lewat TP dan Jurnal Modul 12.
>
> Sebelum mulai, sempatkan baca ulang materi Modul 10-11 (NestJS, Prisma, JWT auth) supaya paham kode
> yang ada di proyek ini — TP-1 s.d. TP-4 menguji pemahaman Anda atas kode `TasksService` di sini.

## Setup

1. `npm install`
2. Siapkan PostgreSQL. Buat dua database: `webpro` (dev) dan `webpro_test` (untuk E2E).
3. Salin `.env.example` menjadi `.env`, sesuaikan `DATABASE_URL` dengan user/password PostgreSQL Anda.
4. `npx prisma migrate dev --name init` — membuat tabel `User` dan `Task`.
   Jika perintah ini gagal atau membingungkan, jalankan `prisma/fallback-ddl.sql` secara manual
   (`psql -h localhost -U <user> -d webpro -f prisma/fallback-ddl.sql`), lalu lihat komentar di
   file itu untuk langkah `prisma migrate resolve` berikutnya.
5. `npm run start:dev` — server jalan di `http://localhost:3001`.

Cek cepat:
```
curl -X POST http://localhost:3001/auth/register -H "Content-Type: application/json" -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```
Harus mengembalikan `{ "accessToken": "..." }`.

## Apa yang sudah ada

- `src/auth` — register & login dengan JWT (`passport-jwt`), password di-hash dengan bcrypt.
- `src/tasks` — CRUD dasar: `GET /tasks`, `GET /tasks/stats`, `POST /tasks`, `PATCH /tasks/:id`, `DELETE /tasks/:id`.
  Semua rute `/tasks` dilindungi `JwtAuthGuard` (kirim `Authorization: Bearer <token>`).
- `prisma/schema.prisma` — model `User` dan `Task` tanpa index tambahan (lihat TP-7).
- `QueryTasksDto` sudah punya validasi `skip`/`take`/`done` termasuk `@Max(100)` pada `take`, tapi
  `TasksService.findAll` **belum memakainya** — itu bagian dari TP-6.

## Apa yang BELUM ada (sengaja, untuk dikerjakan di Modul 12)

- `src/tasks/tasks.service.spec.ts` — sudah berisi kerangka (import, `prismaMock`, `beforeEach`) dengan
  tanda `// TODO`; `npm test` sejak awal akan menunjukkan 1 tes lulus. Anda melengkapi bagian TODO dan
  menambah tes lain di Bagian B Jurnal.
- `test/tasks.e2e-spec.ts` — sudah berisi kerangka (import, `describe`, deklarasi `app`) dengan tanda
  `// TODO`; `npm run test:e2e` sejak awal akan menunjukkan 2 tes berstatus `todo` (belum lulus). Anda
  melengkapinya di Bagian C.
- Optimisasi `findAll` (select kolom, pagination), `@@index` pada `schema.prisma`, dan `CacheInterceptor`
  pada endpoint `/tasks/stats` — ini isi TP-5 s.d. TP-8 dan Bagian D Jurnal.

## Catatan

Proyek ini menyamakan titik awal semua mahasiswa, bukan pengganti belajar materi Modul 10-11 itu
sendiri. Pastikan Anda bisa menjelaskan apa yang dilakukan `AuthService` dan
`TasksService` sebelum mengerjakan TP, karena soal TP-1 s.d. TP-4 langsung merujuk ke kode ini.
