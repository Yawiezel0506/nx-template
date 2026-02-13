import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { TaxGatewayPayload, TaxGatewayResponse } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  TaxEngineResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

@Injectable()
export class TaxEngineClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(TaxEngineClient.name);
  }

  @RecordMetric(
    MetricTarget.TAX_ENGINE,
    TaxEngineResources.TAX_CALCULATE,
    HttpMethod.POST,
  )
  async calculateTax(
    authContext: BaseAuthContext,
    request: TaxGatewayPayload,
  ): Promise<TaxGatewayResponse> {
    const url = `${this.getBaseUrl()}/tax/calculate`;

    this.logger.debug('Calling tax engine', {
      url,
      invoiceNumber: request.invoiceNumber,
      priceCount: request.prices.length,
      status: request.status,
    });

    const response: AxiosResponse<TaxGatewayResponse> = await firstValueFrom(
      this.httpService.post<TaxGatewayResponse>(url, request, {
        headers: {
          'Content-Type': 'application/json',
          'x-tenant-id': authContext.tenantId,
        },
      }),
    );

    this.logger.debug('Tax calculation completed', {
      invoiceNumber: request.invoiceNumber,
      responsePriceCount: response.data.prices?.length,
    });

    return response.data;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      this.baseUrl = requireEnvVariable('TAX_GATEWAY_URL');
    }
    return this.baseUrl;
  }
}
