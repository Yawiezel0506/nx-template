import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

import { Request } from 'express';
import * as jwt from 'jsonwebtoken';

import { createLogger } from '@commerce/logger';

import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  private readonly logger = createLogger(RolesGuard.name);

  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<
      Request & {
        authContext?: jwt.JwtPayload & { businessRoles?: string[] };
      }
    >();

    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [context.getHandler(), context.getClass()],
    );

    // If no roles are required, allow access
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    if (!request.authContext) {
      return false;
    }

    // Check if user has businessRoles array
    const userRoles =
      request.authContext?.businessRoles &&
      Array.isArray(request.authContext.businessRoles)
        ? request.authContext.businessRoles
        : [];

    // Check if user has required role
    const hasRequiredRole = requiredRoles.some((role) =>
      userRoles.includes(role),
    );

    if (!hasRequiredRole) {
      this.logger.error('User does not have required role', {
        requiredRoles,
        userRoles,
      });
    }

    // Return false if no matching role - NestJS will throw ForbiddenException automatically
    return hasRequiredRole;
  }
}
