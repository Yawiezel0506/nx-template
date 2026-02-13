import { Injectable } from '@nestjs/common';

import { AuthContext } from '@commerce/auth';
import { PricingLogicAlgorithmClient } from '@commerce/connectX-gateway';
import {
  EnrichedProductOfferingPrice,
  ProductOfferingPrice,
} from '@commerce/dtos';

import { PricingEvaluationContext } from '../evaluation-context';
import { LogicAlgorithmTypesEnum } from './logic-algorith-types';

@Injectable()
export class LogicAlgorithmService {
  constructor(
    private readonly logicAlgorithmClient: PricingLogicAlgorithmClient,
  ) {}
  async evaluate(
    authContext: AuthContext,
    pop: ProductOfferingPrice | EnrichedProductOfferingPrice,
    context: PricingEvaluationContext,
  ): Promise<ProductOfferingPrice | EnrichedProductOfferingPrice> {
    const priceAlgorithms = pop.pricingLogicAlgorithm || [];
    if (!priceAlgorithms.length) return pop;
    const nonProrationAlgos =
      priceAlgorithms.filter(
        (algo) => algo['@type'] != LogicAlgorithmTypesEnum.PRORATION,
      ) || [];

    if (nonProrationAlgos[0]) {
      // should be only one for now, should we fail if many found?
      // TODO: check what other data is needed in the body
      const plaBody = {
        product: context.product,
        productOfferingPrice: pop,
        shoppingCart: context.shoppingCart,
        cartItem: context.cartItem,
      };

      return (await this.logicAlgorithmClient.evaluatePLA(
        authContext,
        nonProrationAlgos[0],
        plaBody,
      )) as ProductOfferingPrice | EnrichedProductOfferingPrice;
    }
    return pop;
  }
}
