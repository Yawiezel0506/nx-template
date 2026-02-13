import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { Customer } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  CustomerManagementResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

import { RequestHeadersService } from '../../../lib/tools';

@Injectable()
export class CustomerManagementClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;
  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(CustomerManagementClient.name);
  }

  @RecordMetric(
    MetricTarget.CUSTOMER_MANAGEMENT,
    CustomerManagementResources.CUSTOMER_ID,
    HttpMethod.GET,
  )
  async getCustomerById(
    authContext: BaseAuthContext,
    id: string,
  ): Promise<Customer> {
    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/customer/${id}`;
    this.logger.debug('Searching customers', {
      url,
      tenantId: authContext.tenantId,
    });

    const response = (await firstValueFrom(
      this.httpService.get(url, { headers }),
    )) as AxiosResponse;

    this.logger.debug('Fetching customer by ID completed', {
      tenantId: authContext.tenantId,
      url: url,
    });

    this.logger.silly('Fetching customer by ID response', {
      url: url,
      response: response.data,
      statusCode: response.status,
    });
    return response.data;
  }

  @RecordMetric(
    MetricTarget.CUSTOMER_MANAGEMENT,
    CustomerManagementResources.CUSTOMER,
    HttpMethod.GET,
  )
  async searchCustomers(
    authContext: BaseAuthContext,
    queryParams: Record<string, string | number>,
  ): Promise<Customer[]> {
    const headers = await this.requestHeadersService.getHeaders(authContext);

    const url = `${this.getBaseUrl()}/customer`;
    this.logger.debug('Searching customers', {
      url,
      tenantId: authContext.tenantId,
      queryParams,
    });

    const response = (await firstValueFrom(
      this.httpService.get(url, { headers, params: queryParams }),
    )) as AxiosResponse;

    this.logger.debug('Searching customers completed', {
      tenantId: authContext.tenantId,
      url: url,
      queryParams,
    });

    this.logger.silly('Searching customers response', {
      url: url,
      queryParams,
      response: response.data,
      statusCode: response.status,
    });
    return response.data;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const customerMngUrl = requireEnvVariable('CUSTOMER_MNG_URL');
      this.baseUrl = customerMngUrl;
    }
    return this.baseUrl;
  }
}
