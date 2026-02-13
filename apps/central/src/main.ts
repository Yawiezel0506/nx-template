import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

import { requireEnvVariable } from '@commerce/tools';

import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const portEnv = requireEnvVariable('PORT');
  const port = parseInt(portEnv, 10);
  if (isNaN(port)) {
    throw new Error('PORT environment variable must be a valid number');
  }
  await app.listen(port);
  Logger.log(`🚀 Application is running on: http://localhost:${port}`);
}

bootstrap().catch((error) => {
  console.error('Error starting the central application:', error);
  process.exit(1);
});
