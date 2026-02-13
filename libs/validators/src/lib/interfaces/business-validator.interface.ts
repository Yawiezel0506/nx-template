import { CXReqContext } from '@commerce/request';

/**
 * Interface for validators that require both request context and request payload
 * @template T - The entity type being validated (e.g., ShoppingCart, ProductOrder)
 */
export interface IRequestPayloadValidator<T = unknown> {
  validate(requestContext: CXReqContext, requestPayload: T): Promise<void>;
}

/**
 * Interface for validators that only require request context (no request payload)
 * Used for validators like ChannelValidator that validate based on request context only
 */
export interface IRequestContextValidator {
  validate(requestContext: CXReqContext): Promise<void>;
}
