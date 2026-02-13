import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import { CXReqContext } from './cx-req-context';

export const CXReqContextParam = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): CXReqContext => {
    const request = ctx.switchToHttp().getRequest();
    return request.cxReqContext;
  },
);
