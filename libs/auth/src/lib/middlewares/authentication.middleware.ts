import {
  Injectable,
  NestMiddleware,
  UnauthorizedException,
} from '@nestjs/common';

import { NextFunction, Request, Response } from 'express';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { PerformanceUtil } from '@commerce/tools';

import { ApiKeyService } from '../services/api-key.service';
import { TokenService } from '../services/token.service';
import { AuthContext } from '../types';

@Injectable()
export class AuthenticationMiddleware implements NestMiddleware {
  private readonly logger: CommerceLogger;

  constructor(
    private readonly tokenService: TokenService,
    private readonly apiKeyService: ApiKeyService,
  ) {
    this.logger = createLogger(this.constructor.name);
  }

  async use(
    req: Request & { authContext?: AuthContext },
    res: Response,
    next: NextFunction,
  ) {
    const mark = PerformanceUtil.mark();
    const token = this.tokenService.extractToken(req);
    const targetTenantId = req.headers.tenantId as string;
    const apiKey = req.headers['x-api-key'] as string;

    if (!token && !apiKey && !targetTenantId) throw new UnauthorizedException();

    // validate tenantId header authorization method
    if (!token && targetTenantId) {
      // to be implemented based on the need
      throw new UnauthorizedException();
    }

    // validate api key authorization method
    if (!token && apiKey) {
      req.authContext = await this.apiKeyService.authenticate(req, apiKey);
      this.logger.info('API key authentication completed', {
        tenantId: req.authContext.tenantId,
        elapsedTimeMs: PerformanceUtil.msFrom(mark),
      });
      next();
      return;
    }
    // validate token authorization method
    req.authContext = await this.tokenService.authenticate(req, token);
    this.logger.info('Token authentication completed', {
      tenantId: req.authContext.tenantId,
      callerType: req.authContext.callerType,
      elapsedTimeMs: PerformanceUtil.msFrom(mark),
    });
    next();
  }
}
