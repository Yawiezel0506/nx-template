import { BaseAuthContext } from './base-auth-context';

/**
 * Request context information extracted from JWT token payload and request headers.
 * Contains caller information, tenant details, authentication token, and request metadata.
 */
export interface AuthContext extends BaseAuthContext {
  /** Caller type from JWT token (e.g., 'USER', 'M2M', 'CUSTOMER') */
  callerType: string;

  /** Engaged party identifier from JWT token */
  engagedParty?: string;

  /** Principal ID from JWT token (sub or principalId) */
  principalId: string;

  /** Session ID from JWT token */
  sessionId?: string;

  /** User agent string from request headers */
  userAgent?: string;

  /** Channel identifier from request headers */
  channel: string;

  /** Organization ID from JWT token */
  organizationId?: string;

  businessRoles?: string[];

  businessScopes?: string[];
}
