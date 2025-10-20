import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173'
  });
  app.setGlobalPrefix('api');
  await app.listen(3000);
}

bootstrap().catch((error) => {
  // eslint-disable-next-line no-console
  console.error('NestJS failed to start', error);
  process.exit(1);
});
