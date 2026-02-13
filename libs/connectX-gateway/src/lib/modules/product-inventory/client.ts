import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { Product } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  ProductInventoryResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

import { RequestHeadersService } from '../../tools/request-headers';

// 10 seconds in milliseconds
const PRODUCT_INVENTORY_CACHE_TTL = 10 * 1000;

@Injectable()
export class ProductInventoryClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ProductInventoryClient.name);
    this.logger.debug(
      `ProductInventoryClient initialized with cache TTL of ${
        PRODUCT_INVENTORY_CACHE_TTL / 1000
      } seconds.`,
    );
  }

  @RecordMetric(
    MetricTarget.PRODUCT_INVENTORY,
    ProductInventoryResources.PRODUCT_ID,
    HttpMethod.GET,
  )
  async getProductById(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<Product> {
    const cacheKey = this.buildCacheKey(authContext.tenantId, id);

    // Check cache first
    const cachedProduct = await this.cache.get<Product>(cacheKey);
    if (cachedProduct) {
      this.logger.debug(`Cache hit for product [${cacheKey}]`);
      return cachedProduct;
    }

    this.logger.debug(`Cache miss for product [${cacheKey}]`);

    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/product/${id}`;
    this.logger.debug('Getting product by ID', {
      url,
      tenantId: authContext.tenantId,
    });

    const response = (await firstValueFrom(
      this.httpService.get(url, { headers }),
    )) as AxiosResponse<Product>;

    this.logger.debug('GET Product by ID completed', {
      tenantId: authContext.tenantId,
      url: url,
    });

    this.logger.silly('GET Product by ID response', {
      url: url,
      response: response.data,
      statusCode: response.status,
    });

    const product = response.data;

    if (product?.id) {
      // Store in cache with TTL
      await this.cache.set(cacheKey, product, PRODUCT_INVENTORY_CACHE_TTL);
      this.logger.debug(`Stored product in cache with key [${cacheKey}]`);
    }

    return product;
  }

  @RecordMetric(
    MetricTarget.PRODUCT_INVENTORY,
    ProductInventoryResources.PRODUCTS,
    HttpMethod.GET,
  )
  async listProducts(
    authContext: BaseAuthContext,
    queryParams?: Record<string, string>,
  ): Promise<Product[]> {
    const headers = await this.requestHeadersService.getHeaders(authContext);
    const url = `${this.getBaseUrl()}/product`;
    this.logger.debug('Listing products with query', {
      url,
      tenantId: authContext.tenantId,
      queryParams,
    });
    const response = (await firstValueFrom(
      this.httpService.get<Product | Product[]>(url, {
        headers,
        params: queryParams,
      }),
    )) as AxiosResponse<Product | Product[]>;
    const data = response.data;
    const list = Array.isArray(data)
      ? data
      : (data as { data?: Product[] })?.data ?? [];
    const products = Array.isArray(list) ? list : [];
    this.logger.debug('List products completed', {
      tenantId: authContext.tenantId,
      count: products.length,
    });
    return products;
  }

  private buildCacheKey(tenantId: string, productId: string): string {
    return `${tenantId}#product#${productId}`;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const productInventoryUrl = requireEnvVariable('PRODUCT_INVENTORY_URL');
      this.baseUrl = productInventoryUrl;
    }
    return this.baseUrl;
  }
}
