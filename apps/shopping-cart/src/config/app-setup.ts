import { INestApplication } from '@nestjs/common';

import { json } from 'express';

import { setupSwagger } from '@commerce/swagger';

import { getShoppingCartSwaggerConfig } from './swagger.config';

/**
 * Configures the NestJS application with middleware and Swagger setup.
 * @param app - The NestJS application instance
 * @param port - The port number for Swagger configuration
 */
export function setupApp(app: INestApplication, port: number): void {
  // Configure body parser to handle both application/json and application/json-patch+json
  app.use(
    json({
      type: ['application/json', 'application/json-patch+json'],
    }),
  );

  setupSwagger(app, getShoppingCartSwaggerConfig(port));
}
