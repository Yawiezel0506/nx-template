import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  mixin,
  Type,
} from '@nestjs/common';

import { Request } from 'express';

import { CALLER_TYPES } from './caller-types';
import { AuthenticatedUser } from '../types/authenticated-user.types';

export const AuthGuard = (
  allowedRole: string,
  allowedCallers: string[],
): Type<CanActivate> => {
  class GuardMixin implements CanActivate {
    async canActivate(context: ExecutionContext) {
      const request = context
        .switchToHttp()
        .getRequest<Request & { authContext?: AuthenticatedUser }>();
      const callerType = request.authContext?.callerType;

      if (!callerType || !allowedCallers.includes(callerType)) {
        throw new ForbiddenException(
          `${callerType || 'Unknown'} callers are not allowed`,
        );
      }

      if (callerType === CALLER_TYPES.CUSTOMER) {
        return true;
      }

      const roleBasedCallers = [
        CALLER_TYPES.USER,
        CALLER_TYPES.M2M,
        CALLER_TYPES.M2M_INTERNAL,
      ];
      if (
        roleBasedCallers.includes(
          callerType as (typeof roleBasedCallers)[number],
        )
      ) {
        const roles = request.authContext?.businessRoles || [];
        const hasPermission = roles.includes(allowedRole);

        if (!hasPermission) {
          throw new ForbiddenException(
            `${callerType} does not have the required role: ${allowedRole}`,
          );
        }
      }

      return true;
    }
  }

  return mixin(GuardMixin);
};
