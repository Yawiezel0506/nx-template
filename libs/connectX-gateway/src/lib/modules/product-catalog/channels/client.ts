import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { Channel } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  ProductCatalogResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

import { RequestHeadersService } from '../../../tools/request-headers';

const CHANNELS_CACHE_TTL = 10 * 1000; // 10 seconds in milliseconds

@Injectable()
export class ChannelsClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ChannelsClient.name);
  }

  /**
   * Get channel by ID
   *
   * @param authContext - Authentication context for API calls
   * @param channelId - Channel ID to fetch
   * @returns Channel
   */
  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.CHANNEL_ID,
    HttpMethod.GET,
  )
  async getChannelById(
    authContext: BaseAuthContext,
    channelId: string,
  ): Promise<Channel> {
    const cacheKey = `channel:${channelId}`;

    // Check cache first
    const cachedChannel = await this.cache.get<Channel>(cacheKey);
    if (cachedChannel) {
      this.logger.debug(`Channel [${channelId}] retrieved from cache`);
      return cachedChannel;
    }

    const url = `${this.getBaseUrl()}/channel/${channelId}`;
    const headers = await this.requestHeadersService.getHeaders(authContext);

    this.logger.debug('Fetching channel by ID from Product Catalog API', {
      url,
      channelId,
    });

    const response: AxiosResponse<Channel> = await firstValueFrom(
      this.httpService.get<Channel>(url, { headers }),
    );

    const channel = response.data;

    // Cache the result
    if (channel) {
      await this.cache.set(cacheKey, channel, CHANNELS_CACHE_TTL);
    }

    this.logger.debug('Channel fetched and cached', {
      channelId,
    });

    return channel;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const productCatalogUrl = requireEnvVariable('PRODUCT_CATALOG_URL');
      this.baseUrl = productCatalogUrl;
    }
    return this.baseUrl;
  }
}
