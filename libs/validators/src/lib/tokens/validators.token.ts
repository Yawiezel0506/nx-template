/**
 * Dependency injection token for request payload validators (require request payload)
 * Used to inject an array of validators into BusinessValidationService
 */
export const REQUEST_PAYLOAD_VALIDATORS = Symbol('REQUEST_PAYLOAD_VALIDATORS');

/**
 * Dependency injection token for request context validators (no entity payload)
 * Used to inject an array of validators into BusinessValidationService
 */
export const REQUEST_CONTEXT_VALIDATORS = Symbol('REQUEST_CONTEXT_VALIDATORS');
