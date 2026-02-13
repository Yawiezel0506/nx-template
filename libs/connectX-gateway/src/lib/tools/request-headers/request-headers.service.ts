import { Injectable, InternalServerErrorException } from '@nestjs/common';

import { BaseAuthContext } from '@commerce/auth';
import { CommerceLogger, createLogger } from '@commerce/logger';

import { Im2mGenerationService } from '../im2m-generation';

@Injectable()
export class RequestHeadersService {
  private readonly logger: CommerceLogger;

  constructor(private readonly im2mGenerationService: Im2mGenerationService) {
    this.logger = createLogger(RequestHeadersService.name);
  }

  async getHeaders(
    authContext: BaseAuthContext,
  ): Promise<Record<string, string>> {
    const env = process.env.ENV;
    const isLocalOrDev = env === 'local' || env === 'dev';

    const baseHeaders: Record<string, string> = {
      'Content-Type': 'application/json;charset=utf-8',
    };

    if (isLocalOrDev)
      return this.getHeaderForPublicCall(authContext, baseHeaders, env);

    return await this.getHeaderForInternalCall(
      authContext.tenantId,
      baseHeaders,
    );
  }

  private getHeaderForPublicCall(
    authContext: BaseAuthContext,
    baseHeaders: Record<string, string>,
    env: string,
  ): Record<string, string> {
    const tenantId = authContext.tenantId;
    this.logger.debug('Preparing headers for public call', { tenantId, env });
    if (authContext.authToken) {
      baseHeaders['Authorization'] = `${authContext.authToken}`;
      this.logger.debug('Using provided token for Authorization header');
      return baseHeaders;
    }

    if (authContext.xApiKey) {
      baseHeaders['x-api-key'] = authContext.xApiKey;
      this.logger.debug('Using provided API key for x-api-key header');
      return baseHeaders;
    }

    this.logger.error(
      'Neither token nor API key provided for local/dev environment',
      {
        tenantId: authContext.tenantId,
        env,
      },
    );
    throw new InternalServerErrorException();
  }

  private async getHeaderForInternalCall(
    tenantId: string,
    baseHeaders: Record<string, string>,
  ): Promise<Record<string, string>> {
    this.logger.debug('Fetching M2M token for request', { tenantId });
    const token =
      await this.im2mGenerationService.handleInternalM2MToken(tenantId);
    this.logger.debug('M2M token retrieved successfully', { tenantId });
    baseHeaders['Authorization'] = `Bearer ${token}`;
    return baseHeaders;
  }
}
