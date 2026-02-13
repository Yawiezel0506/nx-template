import { DynamicModule, Type } from '@nestjs/common';

import { EnrichersModule } from '../enrichers.module';
import { IRequestPayloadEnricher } from '../interfaces/business-enricher.interface';
import { BusinessEnrichmentService } from '../services/business-enrichment.service';
import { createRequestPayloadEnrichersProvider } from '../utils/enrichment-providers.util';

export interface BusinessEnrichmentModuleConfig<T> {
  /**
   * Request payload type (e.g., ShoppingCart, ProductOrder)
   * Used for type safety - not used at runtime
   */
  requestPayloadType: Type<T>;
  /**
   * Array of enricher classes
   * These enrichers require both request context and request payload
   */
  enrichers: Type<IRequestPayloadEnricher<T>>[];
  /**
   * Modules required by enrichers
   * Each app must specify which modules its enrichers need
   * Can include gateway modules or any other modules required by enrichers
   */
  modules: Type[];
}

/**
 * Creates a complete BusinessEnrichmentModule with all providers configured
 * @param config - Configuration object with request payload type and enricher lists
 * @returns DynamicModule ready to be imported
 */
export const createBusinessEnrichmentModule = <T>(
  config: BusinessEnrichmentModuleConfig<T>,
): DynamicModule => {
  const { enrichers, modules } = config;

  // Create provider for enrichers
  const requestPayloadEnrichersProvider =
    createRequestPayloadEnrichersProvider(enrichers);

  return {
    module: class BusinessEnrichmentModule {},
    providers: [
      // Register all enricher services individually
      ...enrichers,
      // Register factory provider
      requestPayloadEnrichersProvider,
      // Register enrichment service
      BusinessEnrichmentService,
    ],
    imports: [...modules, EnrichersModule],
    exports: [BusinessEnrichmentService],
  };
};
