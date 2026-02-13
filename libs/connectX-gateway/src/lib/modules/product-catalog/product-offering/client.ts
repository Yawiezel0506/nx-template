import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { ProductOffering, ProductOfferingRef } from '@commerce/dtos';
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

// 10 seconds in milliseconds
const PRODUCT_OFFERING_CACHE_TTL = 10 * 1000;

@Injectable()
export class ProductOfferingClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ProductOfferingClient.name);
    this.logger.debug(
      `ProductOfferingClient initialized with cache TTL of ${
        PRODUCT_OFFERING_CACHE_TTL / 1000
      } seconds.`,
    );
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_OFFERING_ID,
    HttpMethod.GET,
  )
  async getProductOfferingById(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<ProductOffering> {
    const cacheKey = this.buildCacheKey(authContext.tenantId, id);

    // Check cache first
    const cachedOffering = await this.cache.get<ProductOffering>(cacheKey);
    if (cachedOffering) {
      this.logger.debug(
        `Cache hit for product offering cache key [${cacheKey}]`,
      );
      return cachedOffering;
    }

    this.logger.debug(
      `Cache miss for product offering cache key [${cacheKey}]`,
    );

    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/productOffering/${id}`;
    this.logger.debug('Getting product offering by ID', {
      url,
      tenantId: authContext.tenantId,
    });

    const response = (await firstValueFrom(
      this.httpService.get(url, { headers }),
    )) as AxiosResponse;

    this.logger.debug('GET ProductOffering by ID completed', {
      tenantId: authContext.tenantId,
      url: url,
    });

    this.logger.silly('GET ProductOffering by ID response', {
      url: url,
      response: response.data,
      statusCode: response.status,
    });

    const productOffering = response.data as ProductOffering;

    if (productOffering.href) {
      const versionedOfferingId = productOffering.href.substring(
        productOffering.href.lastIndexOf('/') + 1,
      );

      const versionedOfferingIdCacheKey = this.buildCacheKey(
        authContext.tenantId,
        versionedOfferingId,
      );

      if (versionedOfferingIdCacheKey !== cacheKey) {
        // Also store in cache using versioned ID extracted from href
        await this.cache.set(
          versionedOfferingIdCacheKey,
          productOffering,
          PRODUCT_OFFERING_CACHE_TTL,
        );
        this.logger.debug(
          `Stored product offering in cache with key [${versionedOfferingIdCacheKey}]`,
        );
      }
    }

    // Store in cache with TTL
    await this.cache.set(cacheKey, productOffering, PRODUCT_OFFERING_CACHE_TTL);

    this.logger.debug(
      `Stored product offering in cache with key [${cacheKey}]`,
    );
    return productOffering;
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_OFFERING_ID,
    HttpMethod.GET,
  )
  async getProductOfferingByHref(
    authContext: BaseAuthContext,
    href: string,
  ): Promise<ProductOffering> {
    const offeringId = href.substring(href.lastIndexOf('/') + 1);
    return this.getProductOfferingById(authContext, offeringId);
  }

  private buildCacheKey(tenantId: string, offeringId: string): string {
    return `${tenantId}#PO#${offeringId}`;
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_OFFERING_ID,
    HttpMethod.GET,
  )
  async getProductOfferingByRef(
    authContext: BaseAuthContext,
    productOfferingRef: ProductOfferingRef,
  ): Promise<ProductOffering> {
    if (!productOfferingRef.href)
      return this.getProductOfferingById(authContext, productOfferingRef.id);

    return this.getProductOfferingByHref(authContext, productOfferingRef.href);
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const productCatalogUrl = requireEnvVariable('PRODUCT_CATALOG_URL');
      this.baseUrl = productCatalogUrl;
    }
    return this.baseUrl;
  }
}
