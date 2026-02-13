import { Provider, Type } from '@nestjs/common';

import { IRequestPayloadEnricher } from '../interfaces/business-enricher.interface';
import { REQUEST_PAYLOAD_ENRICHERS as REQUEST_PAYLOAD_ENRICHERS_TOKEN } from '../tokens/enrichers.token';

/**
 * Creates a factory provider for request payload enrichers
 * @param enrichers - Array of enricher classes
 * @returns Provider that injects all enrichers and returns them as an array
 */
export const createRequestPayloadEnrichersProvider = <T>(
  enrichers: Type<IRequestPayloadEnricher<T>>[],
): Provider => {
  return {
    provide: REQUEST_PAYLOAD_ENRICHERS_TOKEN,
    useFactory: (
      ...instances: IRequestPayloadEnricher<T>[]
    ): IRequestPayloadEnricher<T>[] => {
      return instances;
    },
    inject: enrichers,
  };
};
