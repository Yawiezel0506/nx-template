import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { LogicalResource } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  ResourceInventoryResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

import { RequestHeadersService } from '../../../tools/request-headers';

const RESOURCE_CACHE_TTL = 10 * 1000; // 10 seconds in milliseconds

@Injectable()
export class ResourceClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ResourceClient.name);
  }

  /**
   * Get resource by ID
   *
   * @param authContext - Authentication context for API calls
   * @param resourceId - Resource ID to fetch
   * @returns LogicalResource
   */
  @RecordMetric(
    MetricTarget.RESOURCE_INVENTORY,
    ResourceInventoryResources.RESOURCE_ID,
    HttpMethod.GET,
  )
  async getResourceById(
    authContext: BaseAuthContext,
    resourceId: string,
  ): Promise<LogicalResource> {
    const cacheKey = `resource:${resourceId}`;

    const cachedResource = await this.cache.get<LogicalResource>(cacheKey);
    if (cachedResource) {
      this.logger.debug(`Resource [${resourceId}] retrieved from cache`);
      return cachedResource;
    }

    const url = `${this.getBaseUrl()}/resource/${resourceId}`;
    const headers = await this.requestHeadersService.getHeaders(authContext);

    this.logger.debug('Fetching resource by ID from Resource Inventory API', {
      url,
      resourceId,
    });

    const response: AxiosResponse<LogicalResource> = await firstValueFrom(
      this.httpService.get<LogicalResource>(url, { headers }),
    );

    const resource = response.data;

    if (resource) {
      await this.cache.set(cacheKey, resource, RESOURCE_CACHE_TTL);
    }

    this.logger.debug('Resource fetched and cached', {
      resourceId,
    });

    return resource;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const resourceInventoryUrl = requireEnvVariable('RESOURCE_INVENTORY_URL');
      this.baseUrl = resourceInventoryUrl;
    }
    return this.baseUrl;
  }
}
