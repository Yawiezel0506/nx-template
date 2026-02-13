import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { PricingLogicAlgorithm, ProductOfferingPrice } from '@commerce/dtos';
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

@Injectable()
export class PricingLogicAlgorithmClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(PricingLogicAlgorithmClient.name);
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRICING_LOGIC_ALGORITHM_ID,
    HttpMethod.POST,
  )
  async evaluatePlaById(
    authContext: BaseAuthContext,
    id: string,
    body: Record<string, unknown>,
  ): Promise<ProductOfferingPrice> {
    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/logicAlgorithm/${id}`;

    this.logger.debug('Evaluating PLA', {
      url,
      tenantId: authContext.tenantId,
    });

    const response = (await firstValueFrom(
      this.httpService.post(url, body, { headers }),
    )) as AxiosResponse;

    this.logger.debug('Evaluating PLA request completed', {
      tenantId: authContext.tenantId,
      url: url,
    });

    this.logger.silly('Evaluating PLA response', {
      url: url,
      response: response.data,
      statusCode: response.status,
    });

    return response.data as ProductOfferingPrice;
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRICING_LOGIC_ALGORITHM_ID,
    HttpMethod.POST,
  )
  async evaluatePlaByHref(
    authContext: BaseAuthContext,
    href: string,
    body: Record<string, unknown>,
  ): Promise<ProductOfferingPrice> {
    const offeringId = href.substring(href.lastIndexOf('/') + 1);
    return this.evaluatePlaById(authContext, offeringId, body);
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRICING_LOGIC_ALGORITHM_ID,
    HttpMethod.POST,
  )
  async evaluatePLA(
    authContext: BaseAuthContext,
    pricingLogicAlgorithm: PricingLogicAlgorithm,
    body: Record<string, unknown>,
  ): Promise<ProductOfferingPrice | undefined> {
    if (!pricingLogicAlgorithm) return undefined;

    if (!pricingLogicAlgorithm.href)
      return this.evaluatePlaById(authContext, pricingLogicAlgorithm.id, body);

    return this.evaluatePlaByHref(
      authContext,
      pricingLogicAlgorithm.href,
      body,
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
