import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';

import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Interceptor that adds x-process-time-ms header to responses
 * indicating the time taken to process the request in milliseconds
 */
@Injectable()
export class ProcessTimeInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    const startTime = Date.now();
    const response = context.switchToHttp().getResponse();

    return next.handle().pipe(
      tap(() => {
        const elapsedTime = Date.now() - startTime;
        response.setHeader('x-process-time-ms', `${elapsedTime}`);
      }),
    );
  }
}
