export interface BaseAuthContext {
  /** Tenant ID from JWT token (targetTenantId) */
  tenantId: string;
  /** Full authorization token string from request headers */
  authToken?: string;
  /** API key from request headers (x-api-key) */
  xApiKey?: string;
}
