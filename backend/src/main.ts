import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Mengizinkan frontend React mengakses REST API
  app.enableCors({
    origin: 'http://localhost:5173',
  });

  // Mengaktifkan validasi DTO
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  // Lifecycle shutdown
  app.enableShutdownHooks();

  await app.listen(3000);
}

bootstrap();