import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // 1. Create the application instance first 👈
  const app = await NestFactory.create(AppModule);

  // 2. Apply global configurations next 👈
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
   app.enableCors({
    origin: 'http://localhost:3000',
    credentials: true,
  });

  // 3. Start listening on the port last 👈
  await app.listen(process.env.PORT ?? 4000);
}
bootstrap();
