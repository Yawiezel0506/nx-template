import { Module } from '@nestjs/common';

import { ProductOfferingModule } from '@commerce/connectX-gateway';

import { PopEvaluationService } from './pop-evaluation.service';
import { PriceConstraintModule } from './price-constraint/price-constraint.module';
import { PricingLogicAlgorithmModule } from './price-logic-algorithm/pricing-logic-algorithm.module';

@Module({
  providers: [PopEvaluationService],
  imports: [
    PriceConstraintModule,
    PricingLogicAlgorithmModule,
    ProductOfferingModule,
  ],
  exports: [PopEvaluationService],
})
export class PopEvaluationModule {}
