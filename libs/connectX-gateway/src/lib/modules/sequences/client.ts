import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { AxiosRequestConfig } from 'axios';
import { firstValueFrom } from 'rxjs';

import { CommerceLogger, createLogger } from '@commerce/logger';
import {
  MetricsClientService,
  RecordMetric,
  MetricTarget,
  SequencesResources,
  HttpMethod,
} from '@commerce/metrics';
import { requireEnvVariable } from '@commerce/tools';

/**
 * Client for the Sequences API running on DynamoDB
 * Provides generic sequence ID generation for any sequence type
 */
@Injectable()
export class SequencesClient {
  private readonly logger: CommerceLogger;
  private baseUrl?: string;
  private isLocal?: boolean;

  constructor(
    private readonly httpService: HttpService,
    private readonly metricsClient: MetricsClientService,
  ) {
    this.logger = createLogger(SequencesClient.name);
  }

  /**
   * Generate a mock sequence for local development
   * Returns a timestamp-based sequence like "20250127-001"
   */
  private generateLocalSequence(): string {
    const now = new Date();
    const timestamp = now.toISOString().slice(0, 10).replace(/-/g, ''); // YYYYMMDD
    const random = Math.floor(Math.random() * 999)
      .toString()
      .padStart(3, '0');
    return `${timestamp}-${random}`;
  }

  /**
   * Get next sequence value for a tenant
   * No caching - each call fetches from the API directly
   *
   * The API returns the complete formatted sequence value including any
   * prefix/suffix configured on the server side (e.g., "PO-20280" or "20280")
   *
   * @param tenantId - The tenant identifier
   * @param sequenceId - The sequence identifier (e.g., "product_order", "shopping_cart")
   * @returns The next sequence value as a string (may include prefix/suffix)
   */
  @RecordMetric(
    MetricTarget.SEQUENCES,
    SequencesResources.SEQ_NEXT,
    HttpMethod.GET,
  )
  async getNext(tenantId: string, sequenceId: string): Promise<string> {
    // For local development, generate mock sequences
    if (this.getIsLocal()) {
      const sequenceValue = this.generateLocalSequence();
      this.logger.debug(
        `[LOCAL MODE] Generated mock sequence "${sequenceValue}" for ${tenantId}/${sequenceId}`,
      );
      return sequenceValue;
    }

    const url = `${this.getBaseUrl()}/seq/${tenantId}/${sequenceId}/next`;

    this.logger.debug(
      `Fetching next sequence for tenant: ${tenantId}, sequence: ${sequenceId}`,
    );

    const config: AxiosRequestConfig = {
      method: 'GET',
      url,
      timeout: 10000, // 10s for DynamoDB operations
      responseType: 'text',
    };

    const response = await firstValueFrom(this.httpService.request(config));

    // Validate response
    const sequenceValue = response.data as string;

    this.logger.debug(
      `Successfully fetched sequence "${sequenceValue}" for ${tenantId}/${sequenceId}`,
      {
        statusCode: response.status,
      },
    );

    return sequenceValue;
  }

  private getIsLocal(): boolean {
    if (this.isLocal === undefined) {
      const env = requireEnvVariable('ENV');
      this.isLocal = env === 'local';
    }
    return this.isLocal;
  }

  private getBaseUrl(): string {
    if (!this.baseUrl) {
      const sequencesApiUrl = requireEnvVariable('SEQUENCES_API_URL');
      this.baseUrl = sequencesApiUrl;
    }
    return this.baseUrl;
  }
}
