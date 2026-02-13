import { randomUUID } from 'crypto';

import { BadRequestException } from '@nestjs/common';

import { Request } from 'express';

import { AuthContext } from '@commerce/auth';

export interface RequestWithAuthContext extends Request {
  authContext: AuthContext;
  cxReqContext?: CXReqContext;
}

export class CXReqContext {
  private authContext: AuthContext;
  private authRoles?: Set<string>;
  private authScopes?: Set<string>;
  private requestId: string;
  private version?: number;

  constructor(private req: RequestWithAuthContext) {
    this.req = req;

    this.authContext = this.req.authContext;

    this.authRoles = new Set(this.authContext?.businessRoles || []);

    this.authScopes = new Set(this.authContext?.businessScopes || []);

    this.requestId = (this.req.headers['requestid'] || // API Gateway
      this.req.headers['x-amzn-requestid'] || // Alternative API Gateway header
      this.req.headers['x-amzn-trace-id'] || // ALB trace ID
      randomUUID()) as string; // random UUID
  }

  getRequest() {
    return this.req;
  }

  getHeader(name: string) {
    return this.req.get(name);
  }

  requiredHeader(name: string): string {
    const header = this.req.get(name);
    if (!header) {
      throw new BadRequestException(`Required header ${name} is missing`);
    }
    return header;
  }

  getPath() {
    return this.req.path;
  }

  getMethod() {
    return this.req.method;
  }

  getRequestBody() {
    return this.req.body;
  }

  getParams() {
    return this.req.params;
  }

  getCallerType(): string {
    return this.authContext?.callerType || 'Unknown';
  }

  getTenantId(): string {
    return this.authContext?.tenantId || 'Unknown';
  }

  getUserId(): string {
    return this.authContext?.principalId || 'Unknown';
  }

  getPrincipalId(): string {
    return this.authContext?.principalId || 'Unknown';
  }

  hasRole(role: string): boolean {
    return this.authRoles?.has(role) || false;
  }

  getRoles(): Set<string> {
    return this.authRoles || new Set();
  }

  hasScope(scope: string): boolean {
    return this.authScopes?.has(scope) || false;
  }

  getScopes(): Set<string> {
    return this.authScopes || new Set();
  }

  getAuthContext() {
    return this.authContext;
  }

  getContentType(): string {
    return this.getHeader('content-type') || 'unknown';
  }

  hasTotalCountHeader(): boolean {
    return this.getHeader('x-total-count') === 'true';
  }

  requireChannelId(): string {
    return this.requiredHeader('x-channel-id');
  }

  getChannelId(): string | undefined {
    return this.getHeader('x-channel-id');
  }

  getRequestId(): string {
    return this.requestId;
  }

  setVersion(version: number): void {
    this.version = version;
  }

  getVersion(): number | undefined {
    if (this.version !== undefined) {
      return this.version;
    }
    const versionHeader = this.getHeader('x-version');
    if (!versionHeader) {
      return undefined;
    }
    const version = parseInt(versionHeader, 10);
    return isNaN(version) ? undefined : version;
  }

  requireVersion(): number {
    const version = this.getVersion();
    if (version === undefined) {
      throw new BadRequestException(
        'Required header x-version is missing. Include the x-version header from the GET response in your PATCH request.',
      );
    }
    return version;
  }
}
