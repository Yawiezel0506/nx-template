import * as jwt from 'jsonwebtoken';

/**
 * Extended JWT payload with custom claims used in the commerce platform.
 * This interface extends the standard JWT payload with business-specific fields.
 */
export interface AuthenticatedUser extends jwt.JwtPayload {
  /** Caller type (e.g., 'USER', 'M2M', 'CUSTOMER', 'M2M_INTERNAL') */
  callerType?: string;

  /** Target tenant ID */
  targetTenantId?: string;

  /** Principal ID (sub or principalId) */
  principalId?: string;

  /** Organization ID */
  organizationId?: string;

  /** Engaged party identifier */
  engagedParty?: string;

  /** Session ID */
  sessionId?: string;

  /** Business roles assigned to the user */
  businessRoles?: string[];
}
