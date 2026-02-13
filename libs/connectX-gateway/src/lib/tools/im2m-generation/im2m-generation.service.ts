import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import {
  Inject,
  Injectable,
  InternalServerErrorException,
} from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { requireEnvVariable } from '@commerce/tools';

import {
  COMMERCE_CLIENT_NAME,
  M2mTokenIssuerResponse,
  TokenResponse,
} from './types';

@Injectable()
export class Im2mGenerationService {
  private m2mIssuerUrl?: string;
  private readonly logger: CommerceLogger;

  constructor(
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly httpService: HttpService,
  ) {
    this.logger = createLogger(Im2mGenerationService.name);
  }

  async handleInternalM2MToken(tenantId: string): Promise<string> {
    this.logger.info('Requesting M2M token', { tenantId });

    const cacheKey = `m2m_token_${tenantId}`;
    const cachedToken = await this.cache.get<string>(cacheKey);

    if (cachedToken) {
      this.logger.info('M2M token retrieved from cache', { tenantId });
      return cachedToken;
    }

    this.logger.info('M2M token not found in cache, fetching from issuer', {
      tenantId,
    });

    const tokenResponse = await this.fetchIm2mToken(tenantId);

    await this.cache.set(
      cacheKey,
      tokenResponse.authToken,
      tokenResponse.ttlByMS,
    );

    return tokenResponse.authToken;
  }

  private async fetchIm2mToken(tenantId: string): Promise<TokenResponse> {
    const payload = {
      tenantId,
    };
    const clientName = COMMERCE_CLIENT_NAME;
    const url = `${this.getM2mIssuerUrl()}/token/${clientName}`;
    this.logger.debug('Fetching M2M token from issuer', { url });

    this.logger.silly('M2M token request payload', { payload });

    let response: AxiosResponse;
    try {
      response = (await firstValueFrom(
        this.httpService.post(url, payload, {
          headers: {
            'Content-Type': 'application/json',
          },
        }),
      )) as AxiosResponse;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error';
      const axiosError = error as {
        response?: { status?: number; data?: unknown };
        request?: unknown;
        code?: string;
      };
      this.logger.error('Failed to fetch M2M token from issuer', {
        url,
        tenantId,
        error: errorMessage,
        statusCode: axiosError.response?.status,
        responseData: axiosError.response?.data,
        errorCode: axiosError.code,
      });
      throw error;
    }

    const responseData = response.data as M2mTokenIssuerResponse;

    this.logger.silly('M2M token issuer response', { response: responseData });

    if (!responseData.access_token || !responseData.expires_in) {
      this.logger.error('Missing fields in IM2M token issuer response', {
        tenantId,
      });
      throw new InternalServerErrorException();
    }

    const expireInByMS = responseData.expires_in * 1000;
    return {
      authToken: responseData.access_token,
      ttlByMS: expireInByMS,
    };
  }

  private getM2mIssuerUrl(): string {
    if (!this.m2mIssuerUrl) {
      const m2mIssuerUrl = requireEnvVariable('M2M_ISSUER_URL');
      this.m2mIssuerUrl = m2mIssuerUrl;
    }
    return this.m2mIssuerUrl;
  }
}
