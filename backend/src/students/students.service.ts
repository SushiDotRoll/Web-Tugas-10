import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateStudentDto } from './dto/create-student.dto.js';
import { UpdateStudentDto } from './dto/update-student.dto.js';

@Injectable()
export class StudentsService {
  // Dependency Injection PrismaService
  constructor(
    private readonly prisma: PrismaService,
  ) {}

  // POST Mahasiswa ke PostgreSQL
  async create(createStudentDto: CreateStudentDto) {
    return this.prisma.student.create({
      data: createStudentDto,
    });
  }

  // GET Mahasiswa
  async findAll() {
    return this.prisma.student.findMany({
      orderBy: {
        name: 'asc',
      },
    });
  }

  // GET Mahasiswa berdasarkan ID
  async findOne(id: string) {
    const student =
      await this.prisma.student.findUnique({
        where: { id },
      });

    if (!student) {
      throw new NotFoundException(
        'Mahasiswa tidak ditemukan',
      );
    }

    return student;
  }

  // PATCH Mahasiswa
  async update(
    id: string,
    updateStudentDto: UpdateStudentDto,
  ) {
    try {
      return await this.prisma.student.update({
        where: { id },
        data: updateStudentDto,
      });
    } catch (error) {
      // Menangani Prisma error P2025
      if (
        error instanceof
          Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(
          'Mahasiswa tidak ditemukan',
        );
      }

      throw error;
    }
  }

  // DELETE Mahasiswa
  async remove(id: string) {
    try {
      await this.prisma.student.delete({
        where: { id },
      });
    } catch (error) {
      // Menangani Prisma error P2025
      if (
        error instanceof
          Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException(
          'Mahasiswa tidak ditemukan',
        );
      }

      throw error;
    }
  }
}