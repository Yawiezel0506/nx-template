import { NestFactory } from '@nestjs/core';

import { createLogger } from '@commerce/logger';
import { ProcessTimeInterceptor, requireEnvVariable } from '@commerce/tools';

import { AppModule } from './app.module';
import { setupApp } from './config/app-setup';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const logger = createLogger(bootstrap.name);

  logger.info('Environment variables initialized successfully');

  const portEnv = requireEnvVariable('PORT');
  const port = parseInt(portEnv, 10);
  if (isNaN(port)) {
    throw new Error('PORT environment variable must be a valid number');
  }

  app.useGlobalInterceptors(new ProcessTimeInterceptor());

  setupApp(app, port);

  await app.listen(port);
  logger.info(`Application is running on: http://localhost:${port}`);
  logger.info(`Swagger UI available at: http://localhost:${port}/api`);
  logger.info(
    `Swagger JSON available at: http://localhost:${port}/swagger-json`,
  );
}

bootstrap().catch((error) => {
  console.error('Error starting the application:', error);
  process.exit(1);
});
