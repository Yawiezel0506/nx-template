import { HttpService } from '@nestjs/axios';
import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Inject, Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { Cache } from 'cache-manager';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import { BillingAccount } from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  AccountManagementResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

import { RequestHeadersService } from '../../../tools/request-headers';

const BILLING_ACCOUNT_CACHE_TTL = 10 * 1000; // 10 seconds in milliseconds

@Injectable()
export class BillingAccountClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly requestHeadersService: RequestHeadersService,
    @Inject(CACHE_MANAGER) private readonly cache: Cache,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(BillingAccountClient.name);
  }

  /**
   * Get billing account by ID
   *
   * @param authContext - Authentication context for API calls
   * @param billingAccountId - Billing account ID to fetch
   * @returns BillingAccount
   */
  @RecordMetric(
    MetricTarget.ACCOUNT_MANAGEMENT,
    AccountManagementResources.BILLING_ACCOUNT_ID,
    HttpMethod.GET,
  )
  async getBillingAccountById(
    authContext: BaseAuthContext,
    billingAccountId: string,
  ): Promise<BillingAccount> {
    const cacheKey = `billingAccount:${billingAccountId}`;

    // Check cache first
    const cachedAccount = await this.cache.get<BillingAccount>(cacheKey);
    if (cachedAccount) {
      this.logger.debug(
        `Billing account [${billingAccountId}] retrieved from cache`,
      );
      return cachedAccount;
    }

    const url = `${this.getBaseUrl()}/billingAccount/${billingAccountId}`;
    const headers = await this.requestHeadersService.getHeaders(authContext);

    this.logger.debug(
      'Fetching billing account by ID from Account Management API',
      {
        url,
        billingAccountId,
      },
    );

    const response: AxiosResponse<BillingAccount> = await firstValueFrom(
      this.httpService.get<BillingAccount>(url, { headers }),
    );

    const billingAccount = response.data;

    // Cache the result
    if (billingAccount) {
      await this.cache.set(cacheKey, billingAccount, BILLING_ACCOUNT_CACHE_TTL);
    }

    this.logger.debug('Billing account fetched and cached', {
      billingAccountId,
    });

    return billingAccount;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const accountManagementUrl = requireEnvVariable('ACCOUNT_MANAGEMENT_URL');
      this.baseUrl = accountManagementUrl;
    }
    return this.baseUrl;
  }
}
