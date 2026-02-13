import { INestApplication } from '@nestjs/common';
import {
  DocumentBuilder,
  SwaggerDocumentOptions,
  SwaggerModule,
} from '@nestjs/swagger';

import { ROLES_KEY, AuthenticationMiddleware } from '@commerce/auth';

import { SwaggerController } from '../controllers/swagger.controller';

import type { Request, Response, NextFunction } from 'express';

export interface SwaggerConfigOptions {
  title: string;
  description: string;
  version: string;
  tags: Array<{ name: string; description: string }>;
  port: number;
  apiGatewayUrl?: string;
  apiGatewayPrefix?: string;
  requiredRole: string;
  contact?: {
    name?: string;
    email?: string;
    url?: string;
  };
}

export function createSwaggerConfig(
  options: SwaggerConfigOptions,
): DocumentBuilder {
  const builder = new DocumentBuilder()
    .setTitle(options.title)
    .setDescription(options.description)
    .setVersion(options.version);

  // Add API Gateway server first (primary, for production use)
  if (options.apiGatewayUrl && options.apiGatewayPrefix) {
    const prefix = options.apiGatewayPrefix.startsWith('/')
      ? options.apiGatewayPrefix
      : `/${options.apiGatewayPrefix}`;
    const apiGatewayUrl = options.apiGatewayUrl.endsWith('/')
      ? options.apiGatewayUrl.slice(0, -1)
      : options.apiGatewayUrl;
    builder.addServer(`${apiGatewayUrl}${prefix}`, 'API Gateway');
  } else {
    // Only show localhost server when API Gateway is not configured (dev mode)
    builder.addServer(`http://localhost:${options.port}`, 'Local Development');
  }

  options.tags.forEach((tag) => {
    builder.addTag(tag.name, tag.description);
  });

  if (options.contact) {
    builder.setContact(
      options.contact.name || 'API Support',
      options.contact.url || '',
      options.contact.email || '',
    );
  }

  return builder;
}

export function setupSwagger(
  app: INestApplication,
  swaggerConfig: SwaggerConfigOptions,
): void {
  const config = createSwaggerConfig(swaggerConfig).build();

  const document = SwaggerModule.createDocument(
    app,
    config,
    swaggerDocumentOptions,
  );

  // Get SwaggerController instance and set document
  const swaggerController = app.get(SwaggerController);
  swaggerController.setSwaggerDocument(document);

  // Set role metadata on swagger-json endpoint
  Reflect.defineMetadata(
    ROLES_KEY,
    [swaggerConfig.requiredRole],
    SwaggerController.prototype,
    'getSwaggerJson',
  );

  // Apply JWT middleware to /api routes before Swagger setup
  // This ensures Swagger UI routes are protected
  const httpAdapter = app.getHttpAdapter();
  const jwtMiddlewareInstance = app.get(AuthenticationMiddleware);

  httpAdapter.use(
    '/api',
    async (
      req: Request & { user?: { businessRoles?: string[] } },
      res: Response,
      next: NextFunction,
    ) => {
      await jwtMiddlewareInstance.use(req, res, () => {
        // Check if user is authenticated (AuthenticationMiddleware populates req.user)
        if (!req.user) {
          res.status(401).json({ error: 'Authentication required' });
          return;
        }
        next();
      });
    },
  );

  // Setup Swagger UI
  SwaggerModule.setup('api', app, document);
}

export const swaggerDocumentOptions: SwaggerDocumentOptions = {
  operationIdFactory: (controllerKey: string, methodKey: string) => methodKey,
  extraModels: [],
};
