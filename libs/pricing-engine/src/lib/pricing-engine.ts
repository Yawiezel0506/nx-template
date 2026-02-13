import { CXReqContext } from '@commerce/request';

export interface IPricingEngine<T> {
  price(entity: T, cxReqContext: CXReqContext): Promise<void>;
}
