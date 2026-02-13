import { Injectable, UnauthorizedException } from '@nestjs/common';

import { Request } from 'express';
import * as jwt from 'jsonwebtoken';
import { JwtPayload } from 'jsonwebtoken';
import { JwksClient } from 'jwks-rsa';

import { CommerceLogger, createLogger } from '@commerce/logger';
import { getEnvVariable } from '@commerce/tools';

import { AuthContext } from '../types';

const jwksClients: Record<string, JwksClient> = {};

interface JwtHeader {
  alg: string;
  typ: string;
  kid: string;
}

interface DecodedToken {
  header: JwtHeader;
  payload: JwtPayload;
}

interface VerifiedPayload extends JwtPayload {
  callerType: string;
  businessRoles?: string[];
  businessScopes?: string[];
  targetTenantId: string;
  displayName?: string;
  client_id?: string;
  token_use?: string;
}

@Injectable()
export class TokenService {
  private readonly logger: CommerceLogger;
  constructor() {
    this.logger = createLogger(TokenService.name);
  }
  async authenticate(req: Request, token?: string): Promise<AuthContext> {
    if (!token) throw new UnauthorizedException();
    const decoded = jwt.decode(token, {
      complete: true,
    }) as DecodedToken | null;

    if (!decoded) {
      throw new UnauthorizedException('Invalid authentication token');
    }

    const { header, payload } = decoded;
    const jwksUri = this.getJwksUri(payload.iss);
    const cacheKey = jwksUri;

    if (!jwksClients[cacheKey]) {
      jwksClients[cacheKey] = new JwksClient({
        jwksUri,
        cache: true,
        cacheMaxEntries: 5,
        cacheMaxAge: 60 * 60 * 1000, // 1 hour
      });
    }

    const publicKey = await this.getSigningKey(cacheKey, header.kid);

    const audienceParam = Array.isArray(payload.aud)
      ? payload.aud[0]
      : payload.aud;

    const verifyOptions: jwt.VerifyOptions = {
      algorithms: ['RS256'],
      audience: audienceParam,
      clockTolerance: 300,
    };

    const isM2MToken = payload.iss && payload.iss.includes('m2m');
    const m2mIssuerUrl = getEnvVariable('M2M_ISSUER_URL');

    if (isM2MToken) {
      if (!m2mIssuerUrl) {
        throw new Error(
          'M2M_ISSUER_URL not configured for M2M token validation',
        );
      }
      verifyOptions.issuer = m2mIssuerUrl;
    }

    try {
      const verifiedPayload = jwt.verify(
        token,
        publicKey,
        verifyOptions,
      ) as VerifiedPayload;
      return this.populateAuthorizer(req, verifiedPayload);
    } catch (error) {
      if (error instanceof jwt.TokenExpiredError) {
        this.logger.info('Authentication token has expired');
        throw new UnauthorizedException();
      }
      throw error;
    }
  }

  extractToken(req: Request): string | undefined {
    const authHeader = req.headers.authorization;
    if (!authHeader) return;
    if (!authHeader.startsWith('Bearer ')) {
      this.logger.info('Not a Bearer token');
      return;
    }

    return authHeader.substring(7);
  }

  private getJwksUri(issuer: string | undefined): string {
    if (!issuer) {
      throw new Error('Token issuer not found');
    }

    const isM2MToken = issuer.includes('m2m');
    const m2mIssuerUrl = getEnvVariable('M2M_ISSUER_URL');

    if (isM2MToken) {
      if (!m2mIssuerUrl) {
        throw new Error(
          'M2M_ISSUER_URL not configured for M2M token validation',
        );
      }
      const cloudfrontUrl = getEnvVariable('CLOUDFRONT_PUBLIC_KEY_URL');
      if (!cloudfrontUrl) {
        throw new Error(
          'CLOUDFRONT_PUBLIC_KEY_URL not configured for M2M token validation',
        );
      }
      return `${cloudfrontUrl}/public-key`;
    }
    return `${issuer}/.well-known/jwks.json`;
  }

  private async getSigningKey(issuer: string, kid: string): Promise<string> {
    const client = jwksClients[issuer];
    if (!client) {
      throw new Error(`JWKS client not initialized for issuer: ${issuer}`);
    }

    const key = await client.getSigningKey(kid);
    return key.getPublicKey();
  }

  private populateAuthorizer(
    req: Request,
    verifiedPayload: VerifiedPayload,
  ): AuthContext {
    const authContext: AuthContext = {
      callerType: verifiedPayload.callerType,
      tenantId: verifiedPayload?.targetTenantId || '',
      engagedParty: verifiedPayload?.engagedParty,
      authToken: req.headers.authorization,
      principalId: verifiedPayload?.sub || verifiedPayload.principalId,
      sessionId: verifiedPayload?.sessionId,
      organizationId: verifiedPayload?.organizationId,
      businessRoles: verifiedPayload?.businessRoles,
      businessScopes: verifiedPayload?.businessScopes,
      xApiKey:
        typeof req.headers['x-api-key'] === 'string'
          ? req.headers['x-api-key']
          : undefined,
      channel:
        typeof req.headers['x-channel-id'] === 'string'
          ? req.headers['x-channel-id']
          : 'unknown',
    };
    return authContext;
  }
}
