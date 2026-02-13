export interface TokenResponse {
  authToken: string;
  ttlByMS: number;
}

export interface M2mTokenIssuerResponse {
  access_token: string;
  expires_in: number;
}

export const COMMERCE_CLIENT_NAME = 'commerce';
