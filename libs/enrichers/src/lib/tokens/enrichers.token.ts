/**
 * Dependency injection token for request payload enrichers
 * Used to inject an array of enrichers into BusinessEnrichmentService
 */
export const REQUEST_PAYLOAD_ENRICHERS = Symbol('REQUEST_PAYLOAD_ENRICHERS');
