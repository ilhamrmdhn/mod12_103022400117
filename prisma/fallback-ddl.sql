-- Fallback DDL untuk tabel User dan Task.
--
-- Gunakan ini HANYA jika "npx prisma migrate dev --name init" gagal atau membingungkan,
-- dan Anda butuh tabelnya ada dulu secara manual. Isinya identik dengan migrasi resmi di
-- prisma/migrations/20261126092509_init/migration.sql.
--
-- Cara pakai:
--   psql -h localhost -U <user> -d webpro -f prisma/fallback-ddl.sql
-- atau tempel isinya langsung ke dalam sesi psql.
--
-- Setelah tabel dibuat lewat skrip ini (bukan lewat "prisma migrate"), beri tahu Prisma
-- bahwa migrasi awal sudah diterapkan, supaya "prisma migrate dev" berikutnya tidak
-- mencoba membuat ulang tabel yang sama dan gagal:
--   npx prisma migrate resolve --applied 20261126092509_init

CREATE TABLE IF NOT EXISTS "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE TABLE IF NOT EXISTS "Task" (
    "id" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "done" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Task_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "User_email_key" ON "User"("email");
