import { Injectable } from '@nestjs/common';

import { AuthContext } from '@commerce/auth';
import { EnrichedProductOfferingPrice } from '@commerce/dtos';

import { EvaluatedPop } from './evaluated-pop';
import { PricingEvaluationContext } from './evaluation-context';
import { PriceConstraintService } from './price-constraint/price-constraint.service';
import { LogicAlgorithmService } from './price-logic-algorithm/pricing-logic-algorithm.service';

@Injectable()
export class PopEvaluationService {
  constructor(
    private readonly constraintService: PriceConstraintService,
    private readonly logicAlgorithmService: LogicAlgorithmService,
  ) {}
  async evaluate(
    pop: EnrichedProductOfferingPrice,
    evaluationContext: PricingEvaluationContext,
    authContext: AuthContext,
  ): Promise<EvaluatedPop | undefined> {
    if (!(await this.isPriceApplicable(pop, evaluationContext)))
      return undefined;

    if (pop.pricingLogicAlgorithm?.length) {
      const plaEvaluatedPrice = (await this.logicAlgorithmService.evaluate(
        authContext,
        pop,
        evaluationContext,
      )) as EnrichedProductOfferingPrice;

      const priceCharacteristic = pop.prodSpecCharValueUse || [];
      const plaOutputParams = (
        plaEvaluatedPrice.prodSpecCharValueUse || []
      ).filter((ch) => !priceCharacteristic.some((pc) => pc.name === ch.name));
      return { pop: plaEvaluatedPrice, outputCharacteristic: plaOutputParams };
    }
    return { pop: pop, outputCharacteristic: [] };
  }

  async isPriceApplicable(
    pop: EnrichedProductOfferingPrice,
    context: PricingEvaluationContext,
  ): Promise<boolean> {
    const priceConstraints = pop.constraint || [];
    if (!priceConstraints.length) return true;

    return this.constraintService.isConstraintFulfilled(
      pop,
      priceConstraints,
      context,
    );
  }
}
