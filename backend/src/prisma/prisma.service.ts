import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';

import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy
{
  // Membuka koneksi ketika backend dijalankan
  async onModuleInit() {
    await this.$connect();

    console.log('PostgreSQL berhasil terhubung');
  }

  // Menutup koneksi ketika backend dihentikan
  async onModuleDestroy() {
    await this.$disconnect();
  }
}