import {
  CallHandler,
  ExecutionContext,
  HttpStatus,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

import { CX } from '@commerce/request';

import { reorderResponseFields } from './conversion';
import { extractHref } from './headers';

import type { Response } from 'express';

@Injectable()
export class ResponseEnrichmentInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const response = context.switchToHttp().getResponse<Response>();

    return next.handle().pipe(
      tap((data) => {
        if (!Array.isArray(data)) {
          // Set version header from requestContext
          // For single resource responses, version should always be set after document operations
          const cxReqContext = CX.getCurrentContext();
          if (cxReqContext) {
            const version = cxReqContext.requireVersion();
            response.setHeader('x-version', version.toString());
          }

          // Set Location header for 201 Created responses
          // NestJS sets response.statusCode when @HttpCode() decorator is used
          if (response.statusCode === HttpStatus.CREATED) {
            const href = extractHref(data);
            if (href) {
              response.setHeader('Location', href);
            }
          }
        }
      }),
      map((data) => {
        return reorderResponseFields(data);
      }),
    );
  }
}
