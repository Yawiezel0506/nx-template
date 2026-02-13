import * as fastJsonPatch from 'fast-json-patch';

/**
 * Generic type for patch operations.
 * Domain-agnostic type that works with any object structure.
 * Uses Record<string, any> for strict typing.
 */
export type Mapper = Record<string, any>;

/**
 * Union type for all possible update payloads (JSON Merge Patch or JSON Patch)
 */
export type UpdatePayload = Mapper | fastJsonPatch.Operation[];
