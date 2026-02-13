import { Inject, Injectable } from '@nestjs/common';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { CXReqContext } from '@commerce/request';
import { PerformanceUtil } from '@commerce/tools';

import { IRequestPayloadEnricher } from '../interfaces/business-enricher.interface';
import { REQUEST_PAYLOAD_ENRICHERS } from '../tokens/enrichers.token';

/**
 * Generic business enrichment service that orchestrates enrichers
 * @template T - The entity type being enriched (e.g., ShoppingCart, ProductOrder)
 */
@Injectable()
export class BusinessEnrichmentService<T = unknown> {
  private readonly logger: CommerceLogger;
  private readonly enrichers: IRequestPayloadEnricher<T>[];

  constructor(
    @Inject(REQUEST_PAYLOAD_ENRICHERS)
    enrichers: IRequestPayloadEnricher<T>[],
  ) {
    this.logger = createLogger(BusinessEnrichmentService.name);
    this.enrichers = enrichers;
    this.logger.debug(`Initialized with ${this.enrichers.length} enricher(s)`);
  }

  async enrich(requestContext: CXReqContext, requestPayload: T): Promise<void> {
    this.logger.debug('Starting enrichment chain', {
      tenantId: requestContext.getAuthContext().tenantId,
      enrichersCount: this.enrichers.length,
    });

    await Promise.all(
      this.enrichers.map(async (enricher) => {
        const enricherName = enricher.constructor.name;
        this.logger.debug(`Running enricher: ${enricherName}`);
        const mark = PerformanceUtil.mark();
        await enricher.enrich(requestContext, requestPayload);
        this.logger.debug(`Enricher completed: ${enricherName}`, {
          durationMs: PerformanceUtil.msFrom(mark),
        });
      }),
    );

    this.logger.debug('Enrichment chain completed');
  }
}
