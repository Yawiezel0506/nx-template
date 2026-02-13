import { AsyncLocalStorage } from 'async_hooks';

import { Injectable } from '@nestjs/common';

import { CXReqContext } from './cx-req-context';

interface AsyncRequestContext {
  requestContext?: CXReqContext;
}

@Injectable()
export class AsyncRequestContextService {
  private static asyncLocalStorage =
    new AsyncLocalStorage<AsyncRequestContext>();

  /**
   * Run a function within a request context
   */
  static run<T>(context: AsyncRequestContext, callback: () => T): T {
    return this.asyncLocalStorage.run(context, callback);
  }

  /**
   * Get the current request context
   */
  static getContext(): AsyncRequestContext | undefined {
    return this.asyncLocalStorage.getStore();
  }
}
