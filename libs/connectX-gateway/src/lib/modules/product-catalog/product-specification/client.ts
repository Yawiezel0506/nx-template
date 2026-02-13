import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { ProductSpecification, ProductSpecificationRef } from '@commerce/dtos';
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
const PRODUCT_SPECIFICATION_CACHE_TTL = 10 * 1000;

@Injectable()
export class ProductSpecificationClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ProductSpecificationClient.name);
    this.logger.debug(
      `ProductSpecificationClient initialized with cache TTL of ${
        PRODUCT_SPECIFICATION_CACHE_TTL / 1000
      } seconds.`,
    );
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_SPECIFICATION_ID,
    HttpMethod.GET,
  )
  async getProductSpecificationById(
    authContext: BaseAuthContext,
    id: string,
    queryParams?: Record<string, string | number>,
  ): Promise<ProductSpecification> {
    const cacheKey = this.buildCacheKey(authContext.tenantId, id, queryParams);

    // Check cache first
    const cachedSpecification =
      await this.cache.get<ProductSpecification>(cacheKey);
    if (cachedSpecification) {
      this.logger.debug(
        `Cache hit for product specification cache key [${cacheKey}]`,
      );
      return cachedSpecification;
    }

    this.logger.debug(
      `Cache miss for product specification cache key [${cacheKey}]`,
    );

    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/productSpecification/${id}`;
    this.logger.debug('Getting product specification by ID', {
      url,
      tenantId: authContext.tenantId,
    });

    const response = (await firstValueFrom(
      this.httpService.get(url, { headers, params: queryParams }),
    )) as AxiosResponse;

    this.logger.debug('GET ProductSpecification by ID completed', {
      tenantId: authContext.tenantId,
      url: url,
    });

    this.logger.silly('GET ProductSpecification by ID response', {
      url: url,
      response: response.data,
      statusCode: response.status,
    });

    const productSpecification = response.data as ProductSpecification;

    if (productSpecification.href) {
      const versionedSpecId = productSpecification.href.substring(
        productSpecification.href.lastIndexOf('/') + 1,
      );

      const versionedSpecIdCacheKey = this.buildCacheKey(
        authContext.tenantId,
        versionedSpecId,
        queryParams,
      );

      if (versionedSpecIdCacheKey !== cacheKey) {
        // Also store in cache using versioned ID extracted from href
        await this.cache.set(
          versionedSpecIdCacheKey,
          productSpecification,
          PRODUCT_SPECIFICATION_CACHE_TTL,
        );
        this.logger.debug(
          `Stored product specification in cache with key [${versionedSpecIdCacheKey}]`,
        );
      }
    }

    // Store in cache with TTL
    await this.cache.set(
      cacheKey,
      productSpecification,
      PRODUCT_SPECIFICATION_CACHE_TTL,
    );

    this.logger.debug(
      `Stored product specification in cache with key [${cacheKey}]`,
    );

    return productSpecification;
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_SPECIFICATION_ID,
    HttpMethod.GET,
  )
  async getProductSpecificationByHref(
    authContext: BaseAuthContext,
    href: string,
    queryParams?: Record<string, string | number>,
  ): Promise<ProductSpecification> {
    const specificationId = href.substring(href.lastIndexOf('/') + 1);
    return this.getProductSpecificationById(
      authContext,
      specificationId,
      queryParams,
    );
  }

  private buildCacheKey(
    tenantId: string,
    psId: string,
    queryParams?: Record<string, string | number>,
  ): string {
    let key = `${tenantId}#PS#${psId}`;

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
    ProductCatalogResources.PRODUCT_SPECIFICATION_ID,
    HttpMethod.GET,
  )
  async getProductSpecificationByRef(
    authContext: BaseAuthContext,
    productSpecificationRef: ProductSpecificationRef,
    queryParams?: Record<string, string | number>,
  ): Promise<ProductSpecification> {
    if (!productSpecificationRef.href) {
      return this.getProductSpecificationById(
        authContext,
        productSpecificationRef.id,
        queryParams,
      );
    }

    return this.getProductSpecificationByHref(
      authContext,
      productSpecificationRef.href,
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
