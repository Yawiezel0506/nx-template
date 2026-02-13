import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { AxiosResponse } from 'axios';
import { firstValueFrom } from 'rxjs';

import { BaseAuthContext } from '@commerce/auth';
import {
  ExitPointInvokeRequest,
  ExitPointInvokeResponse,
} from '@commerce/dtos';
import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  ExitPointResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

@Injectable()
export class ExitPointClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;

  constructor(
    private readonly httpService: HttpService,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(ExitPointClient.name);
  }

  @RecordMetric(
    MetricTarget.EXIT_POINT,
    ExitPointResources.EXIT_POINT_INVOKE,
    HttpMethod.POST,
  )
  async invokeExitPoint(
    payload: ExitPointInvokeRequest,
    authContext: BaseAuthContext,
  ): Promise<ExitPointInvokeResponse> {
    if (process.env.ENV === 'local') {
      this.logger.info('Skipping exit-point invocation in local env');
      return { isExitPointDefined: false };
    }
    const url = `${this.getBaseUrl()}/exitPoint/invoke`;

    this.logger.info(
      `Invoking exit-point service for external-validation with url: ${url} and data: ${payload.callbackType},${payload.eventType}`,
    );

    let response: AxiosResponse;
    try {
      response = (await firstValueFrom(
        this.httpService.post<ExitPointInvokeResponse>(url, payload, {
          headers: {
            tenantId: authContext.tenantId,
            'Content-Type': 'application/json;charset=utf-8',
          },
        }),
      )) as AxiosResponse;
    } catch (error: unknown) {
      this.logger.error('Failed to invoke exit-point', {
        tenantId: authContext.tenantId,
        url,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
      throw error;
    }

    this.logger.debug('Exit-point invoke API request completed', {
      tenantId: authContext.tenantId,
      url: url,
    });

    this.logger.silly('Exit-point invoke API response', {
      url: url,
      response: response.data,
      statusCode: response.status,
    });

    return response.data;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const exitPointBaseUrl = requireEnvVariable('EXIT_POINT_URL');
      this.baseUrl = exitPointBaseUrl;
    }
    return this.baseUrl;
  }
}
