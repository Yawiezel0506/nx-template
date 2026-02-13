import { AsyncLocalStorage } from 'async_hooks';

import { CXReqContext } from './cx-req-context';

interface ContextData {
  cxReqContext?: CXReqContext;
}

export class CX {
  private static asyncLocalStorage = new AsyncLocalStorage<ContextData>();

  /**
   * Get the current CXReqContext from AsyncLocalStorage
   */
  static getCurrentContext(): CXReqContext | undefined {
    return CX.asyncLocalStorage.getStore()?.cxReqContext;
  }

  /**
   * Run a function within a new async context
   */
  static run<T>(context: ContextData, callback: () => T): T {
    return CX.asyncLocalStorage.run(context, callback);
  }

  /**
   * Get the entire context store
   */
  static getStore(): ContextData | undefined {
    return CX.asyncLocalStorage.getStore();
  }
}
