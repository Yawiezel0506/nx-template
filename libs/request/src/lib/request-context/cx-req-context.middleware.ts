import { NextFunction, Response } from 'express';

import { CX } from './cx-context';
import { CXReqContext, RequestWithAuthContext } from './cx-req-context';

/**
 * Middleware to create and store CXReqContext for each request
 */
export function cxReqContextMiddleware(
  req: RequestWithAuthContext,
  res: Response,
  next: NextFunction,
) {
  const cxReqContext = new CXReqContext(req);
  req.cxReqContext = cxReqContext;

  // Store in AsyncLocalStorage for logger and other utilities
  CX.run({ cxReqContext }, () => {
    next();
  });
}
