import { Test } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { randomUUID } from 'crypto';
import { AppModule } from '../src/app.module';

describe('Tasks (e2e)', () => {
  let app: INestApplication;

  // TODO setup (Bagian C): ketik beforeAll dan afterAll dari TP-4 di sini,
  // dengan isian (a) dan (b) sesuai jawaban TP Anda.

  // TODO tes 401 (Bagian C): ganti baris it.todo di bawah ini dengan tes 401 dari Jurnal.
  it.todo('GET /tasks tanpa token menghasilkan 401');

  // TODO alur lengkap (Bagian C): ganti baris it.todo di bawah ini dengan tes alur lengkap dari Jurnal.
  it.todo('register lalu GET /tasks mengembalikan array');
});
