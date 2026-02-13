import { Controller, Get, UseGuards, Req, Res } from '@nestjs/common';
import type { OpenAPIObject } from '@nestjs/swagger';

import { Request, Response } from 'express';

import { RolesGuard, Roles } from '@commerce/auth';

@Controller()
@UseGuards(RolesGuard)
export class SwaggerController {
  private swaggerDocument: OpenAPIObject | null = null;

  setSwaggerDocument(document: OpenAPIObject): void {
    this.swaggerDocument = document;
  }

  @Get('swagger-json')
  @Roles() // Role will be set dynamically via Reflect.defineMetadata
  getSwaggerJson(@Req() req: Request, @Res() res: Response): void {
    if (!this.swaggerDocument) {
      res.status(500).json({ error: 'Swagger document not initialized' });
      return;
    }
    res.setHeader('Content-Type', 'application/json');
    res.json(this.swaggerDocument);
  }
}
