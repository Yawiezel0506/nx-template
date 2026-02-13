import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import {
  ProductOfferingQualification,
  ProductOfferingQualification_Create,
} from '@commerce/dtos';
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
export class ProductOfferingQualificationClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ProductOfferingQualificationClient.name);
  }

  @RecordMetric(
    MetricTarget.PRODUCT_CATALOG,
    ProductCatalogResources.PRODUCT_OFFERING_QUALIFICATION,
    HttpMethod.POST,
  )
  async createProductOfferingQualification(
    poqRequest: ProductOfferingQualification_Create,
    authContext: BaseAuthContext,
  ): Promise<ProductOfferingQualification> {
    this.logger.info('Creating product offering qualification', {
      tenantId: authContext.tenantId,
    });
    this.logger.silly('POQ request body', { requestBody: poqRequest });

    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/productOfferingQualification`;
    this.logger.debug('Sending POST request to POQ API', {
      url,
      tenantId: authContext.tenantId,
    });

    const response: AxiosResponse<ProductOfferingQualification> =
      await firstValueFrom(
        this.httpService.post<ProductOfferingQualification>(url, poqRequest, {
          headers,
        }),
      );

    this.logger.debug('POQ API request completed', {
      tenantId: authContext.tenantId,
      statusCode: response.status,
    });

    return this.handleResponse(response.data);
  }

  private handleResponse(
    response: ProductOfferingQualification,
  ): ProductOfferingQualification {
    this.logger.silly('POQ API response', {
      response,
    });

    this.logger.info('Product offering qualification created successfully', {
      poqId: response.id,
    });

    return response;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const poqBaseUrl = requireEnvVariable('PRODUCT_CATALOG_URL');
      this.baseUrl = poqBaseUrl;
    }
    return this.baseUrl;
  }
}
