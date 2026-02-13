/**
 * Response structure from the M2M token issuer API.
 * This matches the actual API response format.
 */
export interface M2MTokenApiResponse {
  access_token: string;
  expires_in?: number;
  token_type?: string;
  jwt_generation_duration_ms?: number;
  issuer_service_total_duration_ms?: number;
}
