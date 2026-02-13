import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { ProductOfferingPrice, ProductOfferingRef } from '@commerce/dtos';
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
const PRODUCT_OFFERING_PRICE_CACHE_TTL = 10 * 1000;

@Injectable()
export class ProductOfferingPriceClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ProductOfferingPriceClient.name);
    this.logger.debug(
      `ProductOfferingPriceClient initialized with cache TTL of ${
        PRODUCT_OFFERING_PRICE_CACHE_TTL / 1000
      } seconds.`,
    );
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_OFFERING_PRICE_ID,
    HttpMethod.GET,
  )
  async getProductOfferingPriceById(
    authContext: BaseAuthContext,
    id: string,
    queryParams?: Record<string, string | number>,
  ): Promise<ProductOfferingPrice> {
    const cacheKey = this.buildCacheKey(authContext.tenantId, id, queryParams);

    // Check cache first
    const cachedOfferingPrice =
      await this.cache.get<ProductOfferingPrice>(cacheKey);
    if (cachedOfferingPrice) {
      this.logger.debug(
        `Cache hit for product offering price cache key [${cacheKey}]`,
      );
      return cachedOfferingPrice;
    }

    this.logger.debug(
      `Cache miss for product offering price cache key [${cacheKey}]`,
    );

    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/productOfferingPrice/${id}`;
    this.logger.debug('Getting product offering price by ID', {
      url,
      tenantId: authContext.tenantId,
    });

    const response = (await firstValueFrom(
      this.httpService.get(url, { headers, params: queryParams }),
    )) as AxiosResponse;

    this.logger.debug('GET ProductOfferingPrice by ID completed', {
      tenantId: authContext.tenantId,
      url: url,
    });

    this.logger.silly('GET ProductOfferingPrice by ID response', {
      url: url,
      response: response.data,
      statusCode: response.status,
    });

    const productOfferingPrice = response.data as ProductOfferingPrice;

    if (productOfferingPrice.href) {
      const versionedOfferingId = productOfferingPrice.href.substring(
        productOfferingPrice.href.lastIndexOf('/') + 1,
      );

      const versionedOfferingIdCacheKey = this.buildCacheKey(
        authContext.tenantId,
        versionedOfferingId,
        queryParams,
      );

      if (versionedOfferingIdCacheKey !== cacheKey) {
        // Also store in cache using versioned ID extracted from href
        await this.cache.set(
          versionedOfferingIdCacheKey,
          productOfferingPrice,
          PRODUCT_OFFERING_PRICE_CACHE_TTL,
        );
        this.logger.debug(
          `Stored product offering price in cache with key [${versionedOfferingIdCacheKey}]`,
        );
      }
    }

    // Store in cache with TTL
    await this.cache.set(
      cacheKey,
      productOfferingPrice,
      PRODUCT_OFFERING_PRICE_CACHE_TTL,
    );

    this.logger.debug(
      `Stored product offering price price in cache with key [${cacheKey}]`,
    );

    return productOfferingPrice;
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_OFFERING_PRICE_ID,
    HttpMethod.GET,
  )
  async getProductOfferingPriceByHref(
    authContext: BaseAuthContext,
    href: string,
    queryParams?: Record<string, string | number>,
  ): Promise<ProductOfferingPrice> {
    const offeringPriceId = href.substring(href.lastIndexOf('/') + 1);
    return this.getProductOfferingPriceById(
      authContext,
      offeringPriceId,
      queryParams,
    );
  }

  private buildCacheKey(
    tenantId: string,
    popId: string,
    queryParams?: Record<string, string | number>,
  ): string {
    let key = `${tenantId}#POP#${popId}`;

    if (queryParams && Object.keys(queryParams).length > 0) {
      const sortedParams = Object.keys(queryParams)
        .sort()
        .map((k) => `${k}=${queryParams[k]}`)
        .join('&');
      key += `#${sortedParams}`;
    }

    return key;
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_OFFERING_PRICE_ID,
    HttpMethod.GET,
  )
  async getProductOfferingPriceByRef(
    authContext: BaseAuthContext,
    productOfferingPriceRef: ProductOfferingRef,
    queryParams?: Record<string, string | number>,
  ): Promise<ProductOfferingPrice> {
    if (!productOfferingPriceRef.href)
      return this.getProductOfferingPriceById(
        authContext,
        productOfferingPriceRef.id,
        queryParams,
      );

    return this.getProductOfferingPriceByHref(
      authContext,
      productOfferingPriceRef.href,
      queryParams,
    );
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const productCatalogUrl = requireEnvVariable('PRODUCT_CATALOG_URL');
      this.baseUrl = productCatalogUrl;
    }
    return this.baseUrl;
  }
}
