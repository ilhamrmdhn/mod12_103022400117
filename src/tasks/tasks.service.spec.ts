import { Test } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { PrismaService } from '../prisma/prisma.service';
import { jest, describe, beforeEach, it, expect } from '@jest/globals';

describe('TasksService', () => {
  let service: TasksService;

  const prismaMock = {
    task: {
      findUnique: jest.fn<any>(),
      delete: jest.fn<any>(),
    },
  };

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        TasksService,
        { provide: PrismaService, useValue: prismaMock },
      ],
    }).compile();

    service = module.get(TasksService);
    jest.clearAllMocks();
  });

  // TODO tes NotFound (Bagian B): lengkapi tes ini berdasarkan kerangka TP-2 dan jawaban TP Anda,
  // sehingga tes ini memverifikasi findOne melempar NotFoundException saat task tidak ditemukan.
  it('findOne melempar NotFoundException jika task tidak ditemukan', async () => {
    // Arrange
    prismaMock.task.findUnique.mockResolvedValue(null);

    // Act & Assert
    await expect(service.findOne('non-existent-id')).rejects.toThrow(
      NotFoundException,
    );
  });

  // TODO tes AAA (Bagian B): tambahkan di sini dua tes dengan pola Arrange, Act, Assert
  // (findOne mengembalikan task jika ditemukan, dan remove memanggil delete untuk id yang ada)
  // sesuai instruksi Jurnal Bagian B.
  it('mengembalikan task jika ditemukan', async () => {
    // Arrange
    const mockTask = {
      id: 'task-1',
      title: 'Belajar NestJS',
      done: false,
    };
    prismaMock.task.findUnique.mockResolvedValue(mockTask);

    // Act
    const result = await service.findOne('task-1');

    // Assert
    expect(result).toEqual(mockTask);
    expect(prismaMock.task.findUnique).toHaveBeenCalledWith({
      where: { id: 'task-1' },
    });
  });

  it('remove memanggil delete untuk id yang ada', async () => {
    // Arrange
    const mockTask = {
      id: 'task-1',
      title: 'Hapus aku',
      done: false,
    };
    prismaMock.task.findUnique.mockResolvedValue(mockTask);
    prismaMock.task.delete.mockResolvedValue(mockTask);

    // Act
    const result = await service.remove('task-1');

    // Assert
    expect(prismaMock.task.delete).toHaveBeenCalledWith({
      where: { id: 'task-1' },
    });
    expect(result).toEqual(mockTask);
  });
});