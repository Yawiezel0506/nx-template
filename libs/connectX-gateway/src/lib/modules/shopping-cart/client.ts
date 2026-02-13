import { HttpService } from '@nestjs/axios';
import { Injectable, NotFoundException } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { ShoppingCart } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  ShoppingCartResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

import { RequestHeadersService } from '../../tools/request-headers';

@Injectable()
export class ShoppingCartClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ShoppingCartClient.name);
  }

  @RecordMetric(
    MetricTarget.SHOPPING_CART,
    ShoppingCartResources.SHOPPING_CART_ID,
    HttpMethod.GET,
  )
  async getShoppingCartById(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<ShoppingCart> {
    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/shoppingCart/${id}`;
    this.logger.debug('Getting shopping cart by ID', {
      url,
      tenantId: authContext.tenantId,
    });

    const response = (await firstValueFrom(
      this.httpService.get(url, { headers }),
    )) as AxiosResponse<ShoppingCart>;

    this.logger.debug('GET Shopping cart by ID completed', {
      tenantId: authContext.tenantId,
      url,
    });

    this.logger.silly('GET Shopping cart by ID response', {
      url,
      response: response.data,
      statusCode: response.status,
    });

    const cart = response.data;

    if (!cart) {
      throw new NotFoundException(`Shopping cart ${id} was not found`);
    }

    return cart;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      this.baseUrl = requireEnvVariable('SHOPPING_CART_URL');
    }
    return this.baseUrl;
  }
}
