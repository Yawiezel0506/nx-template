import { CXReqContext } from '@commerce/request';

/**
 * Interface for enrichers that require both request context and request payload
 * @template T - The entity type being enriched (e.g., ShoppingCart, ProductOrder)
 */
export interface IRequestPayloadEnricher<T = unknown> {
  enrich(requestContext: CXReqContext, requestPayload: T): Promise<void>;
}
