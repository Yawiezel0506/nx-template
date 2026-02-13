import { ProductOfferingPrice } from '@commerce/dtos';

import { PricingEvaluationContext } from '../evaluation-context';
import { ParsedConstraint } from './parsed-constraint';

export interface ConstraintEvaluation {
  evaluate(
    price: ProductOfferingPrice,
    constraints: ParsedConstraint[],
    context: PricingEvaluationContext,
  ): Promise<boolean>;
}
